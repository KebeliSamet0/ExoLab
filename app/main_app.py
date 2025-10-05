from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel
import pandas as pd
import numpy as np
import joblib
import json
from typing import List, Dict, Any
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent

app = FastAPI(title="ExoLab API")

# model + metadata yükle
try:
    model = joblib.load(str(BASE / 'cpfp_model.pkl'))
    with open(str(BASE / 'cpfp_feature_cols.json'), 'r') as f:
        feature_columns = json.load(f)
    with open(str(BASE / 'cpfp_metadata.json'), 'r') as f:
        metadata = json.load(f)
    # özellik önem çıkarımı
    feature_importance_list = []
    try:
        raw_importances = None
        candidate_model = model
    # pipeline'da feature_importances_ ara
        if hasattr(model, 'named_steps'):
            for step_name, step in reversed(list(model.named_steps.items())):
                if hasattr(step, 'feature_importances_'):
                    raw_importances = getattr(step, 'feature_importances_')
                    candidate_model = step
                    break
        elif hasattr(model, 'feature_importances_'):
            raw_importances = getattr(model, 'feature_importances_')
    # booster fallback
        if raw_importances is None and hasattr(model, 'get_booster'):
            try:
                booster = model.get_booster()
                score_dict = booster.get_score(importance_type='gain')
                # XGBoost feature isimleri f0,f1,... şeklinde olabilir
                raw_importances = [0.0] * len(feature_columns)
                for k, v in score_dict.items():
                    if k.startswith('f') and k[1:].isdigit():
                        idx = int(k[1:])
                        if 0 <= idx < len(raw_importances):
                            raw_importances[idx] = v
            except Exception:
                pass
        if raw_importances is not None and len(raw_importances) == len(feature_columns):
            total = float(sum(raw_importances)) or 1.0
            for feat, imp in zip(feature_columns, raw_importances):
                feature_importance_list.append({
                    'feature': feat,
                    'importance': float(imp),
                    'percent': round((float(imp) / total) * 100, 2)
                })
            # sırala desc
            feature_importance_list.sort(key=lambda x: x['importance'], reverse=True)
            metadata['feature_importance'] = feature_importance_list
    except Exception as fe_imp_err:
        print(f"⚠️ Özellik önemi hesaplanamadı: {fe_imp_err}")
    print("✅ Model başarıyla yüklendi!")
except Exception as e:
    print(f"❌ Model yüklenirken hata: {e}")
    model = None
    feature_columns = []
    metadata = {}

# statik mount
static_dir = BASE / "static"
if static_dir.exists():
    app.mount("/static", StaticFiles(directory=str(static_dir)), name="static")

# modeller
class PredictionRequest(BaseModel):
    data: dict

class PredictionResponse(BaseModel):
    prediction: str
    probability: float
    confidence: str

class HabitabilityResponse(BaseModel):
    overall_score: float
    category: str
    emoji: str
    description: str
    breakdown: Dict[str, Any]

@app.get("/")
def index():
    index_file = BASE / "index.html"
    if index_file.exists():
        return FileResponse(str(index_file))
    return JSONResponse({"message": "index.html not found"})

@app.get("/api/health")
def health():
    return {
        "status": "ok",
        "project": "ExoLab",
        "model_loaded": model is not None,
        "features_count": len(feature_columns)
    }

@app.get("/api/features")
def features():
    return feature_columns

@app.get("/api/statistics")
def statistics():
    return metadata

@app.post("/api/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):
    if model is None:
        raise HTTPException(status_code=500, detail="Model yüklü değil")
    
    try:
        # df
        df = pd.DataFrame([request.data])

        # eksik kolon 0
        for col in feature_columns:
            if col not in df.columns:
                df[col] = 0.0

        # kolon sırala
        df = df[feature_columns]

        # tahmin
        prediction_proba = model.predict_proba(df)[0]
        prediction_class = model.predict(df)[0]

        # sonuç hazırla
        prob = float(prediction_proba[1])  # olasılık
        is_planet = int(prediction_class) == 1

        if prob > 0.8:
            confidence = "High"
        elif prob > 0.5:
            confidence = "Medium"
        else:
            confidence = "Low"

        result = "Planet Discovered! ✅" if is_planet else "Planet Candidate ⚠️"

        return PredictionResponse(
            prediction=result,
            probability=prob,
            confidence=confidence
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Tahmin hatası: {str(e)}")

@app.post("/api/predict/batch")
def predict_batch(data_list: List[dict]):
    if model is None:
        raise HTTPException(status_code=500, detail="Model yüklü değil")
    
    try:
        results = []
        for data in data_list:
            df = pd.DataFrame([data])
            for col in feature_columns: 
                if col not in df.columns:
                    df[col] = 0.0
            df = df[feature_columns]
            
            prediction_proba = model.predict_proba(df)[0]
            prediction_class = model.predict(df)[0]
            
            prob = float(prediction_proba[1])
            is_planet = int(prediction_class) == 1
            
            if prob > 0.8:
                confidence = "High"
            elif prob > 0.5:
                confidence = "Medium"
            else:
                confidence = "Low"
            
            result = "Planet Discovered! ✅" if is_planet else "Planet Candidate ⚠️"
            
            results.append({
                "prediction": result,
                "probability": prob,
                "confidence": confidence
            })
        
        return results
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Toplu tahmin hatası: {str(e)}")


def calculate_habitability_score(planet_data: dict) -> Dict[str, Any]:
    """
    Gezegen verilerine göre yaşanabilirlik skoru hesaplar.
    7 kriter üzerinden 0-100 arası skor döndürür.
    """
    
    def normalize_score(ideal_min, ideal_max, current):
        """Değeri ideal aralığa göre 0-100 arası normalize eder"""
        if current < ideal_min:
            # İdealin altında
            distance = ideal_min - current
            penalty = min(distance / ideal_min * 100, 100)
            return max(0, 100 - penalty)
        elif current > ideal_max:
            # İdealin üstünde
            distance = current - ideal_max
            penalty = min(distance / ideal_max * 100, 100)
            return max(0, 100 - penalty)
        else:
            # İdeal aralıkta
            return 100
    
    breakdown = {}
    
    # 1. Sıcaklık (pl_eqt) - İdeal: 273-323K (0-50°C)
    temp = planet_data.get('pl_eqt', 0)
    temp_score = normalize_score(273, 323, temp)
    breakdown['temperature'] = {
        'score': round(temp_score, 1),
        'value': temp,
        'unit': 'K',
        'ideal': '273-323K',
        'label': 'Denge Sıcaklığı',
        'icon': '🌡️'
    }
    
    # 2. Gezegen Yarıçapı (pl_rade) - İdeal: 0.5-2.0 Dünya yarıçapı
    radius = planet_data.get('pl_rade', 0)
    radius_score = normalize_score(0.5, 2.0, radius)
    breakdown['radius'] = {
        'score': round(radius_score, 1),
        'value': radius,
        'unit': 'R⊕',
        'ideal': '0.5-2.0 R⊕',
        'label': 'Gezegen Yarıçapı',
        'icon': '🪐'
    }
    
    # 3. Yıldız Mesafesi (st_dist) - İdeal: <150 parsek (gözlemlenebilirlik)
    distance = planet_data.get('st_dist', 0)
    if distance == 0:
        distance_score = 0
    elif distance < 50:
        distance_score = 100
    elif distance < 150:
        distance_score = 100 - ((distance - 50) / 100 * 50)
    else:
        distance_score = max(0, 50 - ((distance - 150) / 150 * 50))
    breakdown['stellar_distance'] = {
        'score': round(distance_score, 1),
        'value': distance,
        'unit': 'pc',
        'ideal': '<150 pc',
        'label': 'Yıldız Mesafesi',
        'icon': '⭐'
    }
    
    # 4. Güneş Işınımı (pl_insol) - İdeal: 0.5-2.0 (Dünya = 1.0)
    insolation = planet_data.get('pl_insol', 0)
    insol_score = normalize_score(0.5, 2.0, insolation)
    breakdown['insolation'] = {
        'score': round(insol_score, 1),
        'value': insolation,
        'unit': 'S⊕',
        'ideal': '0.5-2.0 S⊕',
        'label': 'Güneş Işınımı',
        'icon': '☀️'
    }
    
    # 5. Yörünge Periyodu (pl_orbper) - İdeal: 10-500 gün
    orbital_period = planet_data.get('pl_orbper', 0)
    period_score = normalize_score(10, 500, orbital_period)
    breakdown['orbital_period'] = {
        'score': round(period_score, 1),
        'value': orbital_period,
        'unit': 'gün',
        'ideal': '10-500 gün',
        'label': 'Yörünge Periyodu',
        'icon': '🔄'
    }
    
    # 6. Yıldız Sıcaklığı (st_teff) - İdeal: 4000-7000K (G-K tipi yıldızlar)
    star_temp = planet_data.get('st_teff', 0)
    star_temp_score = normalize_score(4000, 7000, star_temp)
    breakdown['star_temperature'] = {
        'score': round(star_temp_score, 1),
        'value': star_temp,
        'unit': 'K',
        'ideal': '4000-7000K',
        'label': 'Yıldız Sıcaklığı',
        'icon': '🌟'
    }
    
    # 7. Geçiş Derinliği (pl_trandep) - İdeal: <2000 ppm (küçük geçiş = daha iyi sinyal)
    transit_depth = planet_data.get('pl_trandep', 0)
    if transit_depth == 0:
        transit_score = 50
    elif transit_depth < 500:
        transit_score = 100
    elif transit_depth < 2000:
        transit_score = 100 - ((transit_depth - 500) / 1500 * 40)
    else:
        transit_score = max(0, 60 - ((transit_depth - 2000) / 2000 * 60))
    breakdown['transit_depth'] = {
        'score': round(transit_score, 1),
        'value': transit_depth,
        'unit': 'ppm',
        'ideal': '<2000 ppm',
        'label': 'Geçiş Derinliği',
        'icon': '📉'
    }
    
    # Ağırlıklı genel skor hesapla
    weights = {
        'temperature': 0.25,      # En önemli
        'radius': 0.20,
        'insolation': 0.20,
        'star_temperature': 0.15,
        'orbital_period': 0.10,
        'stellar_distance': 0.05,
        'transit_depth': 0.05
    }
    
    overall_score = (
        breakdown['temperature']['score'] * weights['temperature'] +
        breakdown['radius']['score'] * weights['radius'] +
        breakdown['insolation']['score'] * weights['insolation'] +
        breakdown['star_temperature']['score'] * weights['star_temperature'] +
        breakdown['orbital_period']['score'] * weights['orbital_period'] +
        breakdown['stellar_distance']['score'] * weights['stellar_distance'] +
        breakdown['transit_depth']['score'] * weights['transit_depth']
    )
    
    # Kategori belirleme (İngilizce anahtar, frontend çevirecek)
    if overall_score < 20:
        category = "Dead Rock"
        emoji = "🪨"
        description = "No atmosphere, cratered, inhospitable to life"
    elif overall_score < 40:
        # Sıcaklığa göre donmuş veya kurak
        if temp < 273:
            category = "Frozen World"
            emoji = "❄️"
            description = "Icy surface, thin atmosphere, prominent polar regions"
        else:
            category = "Dry World"
            emoji = "🏜️"
            description = "Hot and dry, sparse clouds, sandstorms"
    elif overall_score < 60:
        category = "Marginally Habitable"
        emoji = "🌑"
        description = "Low water probability, thin atmosphere, harsh conditions"
    elif overall_score < 80:
        category = "Potential Life"
        emoji = "🌍"
        description = "Oceans, continents, dynamic atmosphere"
    else:
        category = "Earth-Like"
        emoji = "🌏"
        description = "Blue oceans, green continents, ideal conditions"
    
    return {
        'overall_score': round(overall_score, 1),
        'category': category,
        'emoji': emoji,
        'description': description,
        'breakdown': breakdown
    }


@app.post("/api/habitability", response_model=HabitabilityResponse)
def calculate_habitability(request: PredictionRequest):
    """
    Gezegen verisine göre yaşanabilirlik skoru hesaplar.
    Sadece gezegen olarak tahmin edilen nesneler için kullanılmalıdır.
    """
    try:
        result = calculate_habitability_score(request.data)
        return HabitabilityResponse(**result)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Yaşanabilirlik hesaplama hatası: {str(e)}")
