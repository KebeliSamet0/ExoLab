from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from pydantic import BaseModel
import pandas as pd
import numpy as np
import joblib
import json
from typing import List, Dict, Any
import os

# FastAPI uygulamasını oluştur
app = FastAPI(title="TESS Planet Prediction API", 
              description="NASA TESS uydusu verileri ile eğitilmiş model ile gezegen tahmini",
              version="1.0.0")

# Model ve metadata yükle
try:
    model = joblib.load('cpfp_model.pkl')
    with open('cpfp_feature_cols.json', 'r') as f:
        feature_columns = json.load(f)
    with open('cpfp_metadata.json', 'r') as f:
        metadata = json.load(f)
    print("Model başarıyla yüklendi!")
except Exception as e:
    print(f"Model yüklenirken hata: {e}")
    model = None
    feature_columns = []
    metadata = {}

# Pydantic modelleri
class PlanetData(BaseModel):
    pl_pnum: float
    ra: float
    dec: float
    st_pmra: float
    st_pmdec: float
    pl_tranmid: float
    pl_orbper: float
    pl_trandurh: float
    pl_trandep: float
    pl_rade: float
    pl_insol: float
    pl_eqt: float
    st_tmag: float
    st_dist: float
    st_teff: float
    st_logg: float
    st_rad: float

class PredictionResponse(BaseModel):
    prediction: str
    probability: float
    confidence: str
    is_planet: bool

class BatchPredictionRequest(BaseModel):
    data: List[PlanetData]

class BatchPredictionResponse(BaseModel):
    predictions: List[PredictionResponse]

class CSVDataRequest(BaseModel):
    csv_data: str

class CSVDataResponse(BaseModel):
    predictions: List[PredictionResponse]
    total_count: int
    planet_count: int
    false_positive_count: int
    success_rate: float

# Ana sayfa
@app.get("/", response_class=HTMLResponse)
async def read_root():
    return """
    <!DOCTYPE html>
    <html lang="tr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>TESS Planet Prediction</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                color: #333;
            }
            
            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 20px;
            }
            
            .header {
                text-align: center;
                color: white;
                margin-bottom: 40px;
            }
            
            .header h1 {
                font-size: 3rem;
                margin-bottom: 10px;
                text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            }
            
            .header p {
                font-size: 1.2rem;
                opacity: 0.9;
            }
            
            .card {
                background: white;
                border-radius: 15px;
                padding: 30px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                margin-bottom: 30px;
            }
            
            .form-group {
                margin-bottom: 20px;
            }
            
            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: 600;
                color: #555;
            }
            
            .form-group input {
                width: 100%;
                padding: 12px;
                border: 2px solid #e1e5e9;
                border-radius: 8px;
                font-size: 16px;
                transition: border-color 0.3s;
            }
            
            .form-group input:focus {
                outline: none;
                border-color: #667eea;
            }
            
            .form-row {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
            }
            
            .btn {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 8px;
                font-size: 16px;
                font-weight: 600;
                cursor: pointer;
                transition: transform 0.2s;
                width: 100%;
            }
            
            .btn:hover {
                transform: translateY(-2px);
            }
            
            .result {
                margin-top: 20px;
                padding: 20px;
                border-radius: 8px;
                text-align: center;
                font-size: 18px;
                font-weight: 600;
            }
            
            .result.planet {
                background: #d4edda;
                color: #155724;
                border: 1px solid #c3e6cb;
            }
            
            .result.false-positive {
                background: #f8d7da;
                color: #721c24;
                border: 1px solid #f5c6cb;
            }
            
            .probability {
                font-size: 24px;
                margin: 10px 0;
            }
            
            .confidence {
                font-size: 14px;
                opacity: 0.8;
            }
            
            .info {
                background: #e3f2fd;
                border-left: 4px solid #2196f3;
                padding: 20px;
                margin: 20px 0;
                border-radius: 0 8px 8px 0;
            }
            
            .info h3 {
                color: #1976d2;
                margin-bottom: 10px;
            }
            
            .api-info {
                background: #f5f5f5;
                padding: 20px;
                border-radius: 8px;
                margin-top: 20px;
            }
            
            .api-info h3 {
                color: #333;
                margin-bottom: 15px;
            }
            
            .api-info code {
                background: #e9ecef;
                padding: 2px 6px;
                border-radius: 4px;
                font-family: 'Courier New', monospace;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🌌 TESS Planet Prediction</h1>
                <p>NASA TESS uydusu verileri ile eğitilmiş AI modeli ile gezegen tahmini</p>
            </div>
            
            <div class="card">
                <h2>Gezegen Tahmin Formu</h2>
                <form id="predictionForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="pl_pnum">Gezegen Numarası:</label>
                            <input type="number" id="pl_pnum" name="pl_pnum" step="any" required>
                        </div>
                        <div class="form-group">
                            <label for="ra">Sağ Açıklık (RA):</label>
                            <input type="number" id="ra" name="ra" step="any" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="dec">Dik Açıklık (DEC):</label>
                            <input type="number" id="dec" name="dec" step="any" required>
                        </div>
                        <div class="form-group">
                            <label for="st_pmra">Yıldız PM RA:</label>
                            <input type="number" id="st_pmra" name="st_pmra" step="any" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="st_pmdec">Yıldız PM DEC:</label>
                            <input type="number" id="st_pmdec" name="st_pmdec" step="any" required>
                        </div>
                        <div class="form-group">
                            <label for="pl_tranmid">Geçiş Orta Noktası:</label>
                            <input type="number" id="pl_tranmid" name="pl_tranmid" step="any" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="pl_orbper">Yörünge Periyodu (gün):</label>
                            <input type="number" id="pl_orbper" name="pl_orbper" step="any" required>
                        </div>
                        <div class="form-group">
                            <label for="pl_trandurh">Geçiş Süresi (saat):</label>
                            <input type="number" id="pl_trandurh" name="pl_trandurh" step="any" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="pl_trandep">Geçiş Derinliği:</label>
                            <input type="number" id="pl_trandep" name="pl_trandep" step="any" required>
                        </div>
                        <div class="form-group">
                            <label for="pl_rade">Gezegen Yarıçapı (Dünya):</label>
                            <input type="number" id="pl_rade" name="pl_rade" step="any" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="pl_insol">Güneş Işınımı:</label>
                            <input type="number" id="pl_insol" name="pl_insol" step="any" required>
                        </div>
                        <div class="form-group">
                            <label for="pl_eqt">Denge Sıcaklığı (K):</label>
                            <input type="number" id="pl_eqt" name="pl_eqt" step="any" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="st_tmag">Yıldız T-Magnitude:</label>
                            <input type="number" id="st_tmag" name="st_tmag" step="any" required>
                        </div>
                        <div class="form-group">
                            <label for="st_dist">Yıldız Mesafesi (pc):</label>
                            <input type="number" id="st_dist" name="st_dist" step="any" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="st_teff">Yıldız Etkili Sıcaklığı (K):</label>
                            <input type="number" id="st_teff" name="st_teff" step="any" required>
                        </div>
                        <div class="form-group">
                            <label for="st_logg">Yıldız Log(g):</label>
                            <input type="number" id="st_logg" name="st_logg" step="any" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="st_rad">Yıldız Yarıçapı (Güneş):</label>
                        <input type="number" id="st_rad" name="st_rad" step="any" required>
                    </div>
                    
                    <button type="submit" class="btn">Gezegen Tahmini Yap</button>
                </form>
                
                <div id="result"></div>
            </div>
            
            <div class="info">
                <h3>📊 Model Hakkında</h3>
                <p>Bu model NASA TESS (Transiting Exoplanet Survey Satellite) uydusu verileri ile eğitilmiştir. 
                Model, belirsiz gezegen adaylarının gerçek gezegen olma ihtimallerini tahmin eder.</p>
                <p><strong>CP (Confirmed Planet):</strong> Doğrulanmış gezegen</p>
                <p><strong>FP (False Positive):</strong> Yanlış pozitif (gezegen değil)</p>
            </div>
            
             <div class="card">
                 <h2>📊 CSV Veri Analizi</h2>
                 <p>Virgülle ayrılmış veri formatında toplu analiz yapın:</p>
                 <textarea id="csvData" placeholder="1,192.184917,64.855275,0.937,-10.171,2459594.183463,26.3208756,4.414,800.0,2.71349,26.4328,631.0,8.9361,84.5362,5729.0,4.47,0.98" rows="5" style="width: 100%; padding: 10px; border: 2px solid #e1e5e9; border-radius: 8px; font-family: monospace;"></textarea>
                 <button type="button" id="analyzeCsvBtn" class="btn" style="margin-top: 10px;">CSV Verilerini Analiz Et</button>
                 <div id="csvResult"></div>
             </div>
             
             <div class="api-info">
                 <h3>🔗 API Endpoints</h3>
                 <p><strong>Tek tahmin:</strong> <code>POST /predict</code></p>
                 <p><strong>Toplu tahmin:</strong> <code>POST /predict-batch</code></p>
                 <p><strong>CSV analizi:</strong> <code>POST /analyze-csv</code></p>
                 <p><strong>Model bilgisi:</strong> <code>GET /model-info</code></p>
                 <p><strong>API dokümantasyonu:</strong> <code>GET /docs</code></p>
             </div>
        </div>
        
         <script>
             document.getElementById('predictionForm').addEventListener('submit', async function(e) {
                 e.preventDefault();
                 
                 const formData = new FormData(e.target);
                 const data = {};
                 for (let [key, value] of formData.entries()) {
                     data[key] = parseFloat(value);
                 }
                 
                 try {
                     const response = await fetch('/predict', {
                         method: 'POST',
                         headers: {
                             'Content-Type': 'application/json',
                         },
                         body: JSON.stringify(data)
                     });
                     
                     const result = await response.json();
                     
                     const resultDiv = document.getElementById('result');
                     const isPlanet = result.is_planet;
                     const probability = (result.probability * 100).toFixed(1);
                     
                     resultDiv.innerHTML = `
                         <div class="result ${isPlanet ? 'planet' : 'false-positive'}">
                             <div class="probability">${probability}%</div>
                             <div><strong>${result.prediction}</strong></div>
                             <div class="confidence">${result.confidence}</div>
                         </div>
                     `;
                     
                 } catch (error) {
                     document.getElementById('result').innerHTML = `
                         <div class="result false-positive">
                             Hata: ${error.message}
                         </div>
                     `;
                 }
             });
             
             // CSV analiz butonu
             document.getElementById('analyzeCsvBtn').addEventListener('click', async function() {
                 const csvData = document.getElementById('csvData').value.trim();
                 
                 if (!csvData) {
                     alert('Lütfen CSV verisi girin!');
                     return;
                 }
                 
                 try {
                     const response = await fetch('/analyze-csv', {
                         method: 'POST',
                         headers: {
                             'Content-Type': 'application/json',
                         },
                         body: JSON.stringify({ csv_data: csvData })
                     });
                     
                     const result = await response.json();
                     
                     const resultDiv = document.getElementById('csvResult');
                     
                     // İstatistikler
                     const stats = `
                         <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                             <h4>📊 Analiz Sonuçları</h4>
                             <p><strong>Toplam Veri:</strong> ${result.total_count}</p>
                             <p><strong>Gezegen (CP):</strong> ${result.planet_count}</p>
                             <p><strong>Yanlış Pozitif (FP):</strong> ${result.false_positive_count}</p>
                             <p><strong>Gezegen Oranı:</strong> ${result.success_rate.toFixed(1)}%</p>
                         </div>
                     `;
                     
                     // Detaylı sonuçlar
                     let details = '<div style="max-height: 300px; overflow-y: auto;">';
                     result.predictions.forEach((pred, index) => {
                         const isPlanet = pred.is_planet;
                         const probability = (pred.probability * 100).toFixed(1);
                         details += `
                             <div class="result ${isPlanet ? 'planet' : 'false-positive'}" style="margin-bottom: 10px; padding: 10px;">
                                 <strong>Veri ${index + 1}:</strong> ${pred.prediction} (${probability}%) - ${pred.confidence}
                             </div>
                         `;
                     });
                     details += '</div>';
                     
                     resultDiv.innerHTML = stats + details;
                     
                 } catch (error) {
                     document.getElementById('csvResult').innerHTML = `
                         <div class="result false-positive">
                             Hata: ${error.message}
                         </div>
                     `;
                 }
             });
         </script>
    </body>
    </html>
    """

# Model bilgilerini döndür
@app.get("/model-info")
async def get_model_info():
    return {
        "model_loaded": model is not None,
        "feature_columns": feature_columns,
        "metadata": metadata,
        "total_features": len(feature_columns)
    }

# Tek tahmin endpoint
@app.post("/predict", response_model=PredictionResponse)
async def predict_planet(data: PlanetData):
    if model is None:
        raise HTTPException(status_code=500, detail="Model yüklenemedi")
    
    try:
        # Veriyi DataFrame'e çevir
        df = pd.DataFrame([data.dict()])
        
        # Tahmin yap
        probability = model.predict_proba(df)[0][1]  # CP (gezegen) olasılığı
        prediction_class = model.predict(df)[0]
        
        # Sonuçları hazırla
        is_planet = probability > metadata.get('threshold', 0.5)
        prediction_text = "CP (Confirmed Planet)" if is_planet else "FP (False Positive)"
        
        # Güven seviyesi
        if probability > 0.8:
            confidence = "Çok Yüksek Güven"
        elif probability > 0.6:
            confidence = "Yüksek Güven"
        elif probability > 0.4:
            confidence = "Orta Güven"
        else:
            confidence = "Düşük Güven"
        
        return PredictionResponse(
            prediction=prediction_text,
            probability=probability,
            confidence=confidence,
            is_planet=is_planet
        )
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Tahmin hatası: {str(e)}")

# Toplu tahmin endpoint
@app.post("/predict-batch", response_model=BatchPredictionResponse)
async def predict_planets_batch(request: BatchPredictionRequest):
    if model is None:
        raise HTTPException(status_code=500, detail="Model yüklenemedi")
    
    try:
        # Veriyi DataFrame'e çevir
        data_list = [item.dict() for item in request.data]
        df = pd.DataFrame(data_list)
        
        # Tahmin yap
        probabilities = model.predict_proba(df)[:, 1]  # CP olasılıkları
        predictions = model.predict(df)
        
        # Sonuçları hazırla
        results = []
        for i, (prob, pred) in enumerate(zip(probabilities, predictions)):
            is_planet = prob > metadata.get('threshold', 0.5)
            prediction_text = "CP (Confirmed Planet)" if is_planet else "FP (False Positive)"
            
            # Güven seviyesi
            if prob > 0.8:
                confidence = "Çok Yüksek Güven"
            elif prob > 0.6:
                confidence = "Yüksek Güven"
            elif prob > 0.4:
                confidence = "Orta Güven"
            else:
                confidence = "Düşük Güven"
            
            results.append(PredictionResponse(
                prediction=prediction_text,
                probability=prob,
                confidence=confidence,
                is_planet=is_planet
            ))
        
        return BatchPredictionResponse(predictions=results)
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Toplu tahmin hatası: {str(e)}")

# CSV veri analizi endpoint
@app.post("/analyze-csv", response_model=CSVDataResponse)
async def analyze_csv_data(request: CSVDataRequest):
    if model is None:
        raise HTTPException(status_code=500, detail="Model yüklenemedi")
    
    try:
        # CSV verisini parse et
        lines = request.csv_data.strip().split('\n')
        predictions = []
        planet_count = 0
        false_positive_count = 0
        
        for line in lines:
            if not line.strip():
                continue
                
            # Virgülle ayrılmış veriyi parse et
            parts = line.strip().split(',')
            
            # İlk değer etiket olabilir (CP/FP), onu atla
            if len(parts) == 18:  # Etiket + 17 parametre
                data_parts = parts[1:]  # İlk değeri (etiket) atla
            elif len(parts) == 17:  # Sadece 17 parametre
                data_parts = parts
            else:
                continue  # Geçersiz format
            
            # Veriyi float'a çevir
            try:
                data_values = [float(x) for x in data_parts]
            except ValueError:
                continue  # Geçersiz sayısal değer
            
            # DataFrame oluştur
            df = pd.DataFrame([data_values], columns=feature_columns)
            
            # Tahmin yap
            probability = model.predict_proba(df)[0][1]
            prediction_class = model.predict(df)[0]
            
            # Sonuçları hazırla
            is_planet = probability > metadata.get('threshold', 0.5)
            prediction_text = "CP (Confirmed Planet)" if is_planet else "FP (False Positive)"
            
            if is_planet:
                planet_count += 1
            else:
                false_positive_count += 1
            
            # Güven seviyesi
            if probability > 0.8:
                confidence = "Çok Yüksek Güven"
            elif probability > 0.6:
                confidence = "Yüksek Güven"
            elif probability > 0.4:
                confidence = "Orta Güven"
            else:
                confidence = "Düşük Güven"
            
            predictions.append(PredictionResponse(
                prediction=prediction_text,
                probability=probability,
                confidence=confidence,
                is_planet=is_planet
            ))
        
        total_count = len(predictions)
        success_rate = (planet_count / total_count * 100) if total_count > 0 else 0
        
        return CSVDataResponse(
            predictions=predictions,
            total_count=total_count,
            planet_count=planet_count,
            false_positive_count=false_positive_count,
            success_rate=success_rate
        )
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"CSV analiz hatası: {str(e)}")

# Sağlık kontrolü
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "timestamp": pd.Timestamp.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
