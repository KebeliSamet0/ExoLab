# 🌌 ExoLab (Exoplanet Lab)

ExoLab, NASA TESS (Transiting Exoplanet Survey Satellite) verileri ile eğitilmiş makine öğrenmesi modeli kullanarak gezegen adaylarının olasılık ve yaşanabilirlik potansiyelini analiz eden FastAPI tabanlı bir platformdur.

## 🚀 Özellikler (Highlights)

- **AI Destekli Tahmin**: XGBoost tabanlı çekirdek model
- **Yaşanabilirlik Skoru**: Çok kriterli puanlama (Isı, yarıçap, yıldız parametreleri vb.)
- **Çoklu Tahmin Modları**: Manuel form, tek satır, CSV toplu
- **Modern Arayüz**: Çok dilli (TR/EN) ve etkileşimli görselleştirme
- **RESTful API**: Hafif, genişletilebilir FastAPI servisi
- **Detaylı Raporlama**: Olasılık, güven seviyesi, açıklayıcı alt kırılım

## 📊 Model Bilgileri

- **Model Türü**: XGBoost Classifier
- **Eğitim Verisi**: NASA TESS uydusu verileri
- **Sınıflandırma**:
  - **CP (Confirmed Planet)**: Doğrulanmış gezegen
  - **FP (False Positive)**: Yanlış pozitif (gezegen değil)
- **Threshold**: 0.546 (model eşik değeri)
- **Özellik Sayısı**: 17 farklı astronomik parametre

## 🛠️ Kurulum

### Gereksinimler

```bash
pip install -r cpfp_requirements.txt
```

### Gerekli Dosyalar

Projenin çalışması için aşağıdaki dosyaların mevcut olması gerekir:

- `cpfp_model.pkl` - Eğitilmiş model dosyası
- `cpfp_feature_cols.json` - Model özellik sütunları
- `cpfp_metadata.json` - Model metadata bilgileri

### Çalıştırma

```bash
python main.py
```

Veya:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

## 🌐 Kullanım

### Web Arayüzü

Tarayıcınızda `http://localhost:8000` adresine gidin. Modern ve kullanıcı dostu arayüz ile:

- Gezegen parametrelerini girin
- Anlık tahmin sonuçları alın
- Güven seviyesi ve olasılık skorlarını görün

### API Endpoints

#### 1. Ana Sayfa

```
GET /
```

Web arayüzüne yönlendirir.

#### 2. Model Bilgileri

```
GET /model-info
```

Model hakkında detaylı bilgi döndürür.

#### 3. Tek Tahmin

```
POST /predict
```

Tek bir gezegen adayı için tahmin yapar.

**Request Body:**

```json
{
  "pl_pnum": 1.0,
  "ra": 285.0,
  "dec": 45.0,
  "st_pmra": 0.1,
  "st_pmdec": 0.2,
  "pl_tranmid": 2458000.0,
  "pl_orbper": 10.5,
  "pl_trandurh": 2.5,
  "pl_trandep": 0.01,
  "pl_rade": 1.2,
  "pl_insol": 1.0,
  "pl_eqt": 300.0,
  "st_tmag": 12.5,
  "st_dist": 100.0,
  "st_teff": 5500.0,
  "st_logg": 4.5,
  "st_rad": 1.0
}
```

**Response:**

```json
{
  "prediction": "CP (Confirmed Planet)",
  "probability": 0.85,
  "confidence": "Çok Yüksek Güven",
  "is_planet": true
}
```

#### 4. Toplu Tahmin

```
POST /predict-batch
```

Birden fazla gezegen adayı için toplu tahmin yapar.

#### 5. Sağlık Kontrolü

```
GET /health
```

API'nin çalışma durumunu kontrol eder.

### API Dokümantasyonu

FastAPI otomatik dokümantasyonu için:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## 📈 Model Özellikleri

Model aşağıdaki 17 astronomik parametreyi kullanır:

1. **pl_pnum**: Gezegen numarası
2. **ra**: Sağ açıklık (Right Ascension)
3. **dec**: Dik açıklık (Declination)
4. **st_pmra**: Yıldız proper motion RA
5. **st_pmdec**: Yıldız proper motion DEC
6. **pl_tranmid**: Geçiş orta noktası
7. **pl_orbper**: Yörünge periyodu (gün)
8. **pl_trandurh**: Geçiş süresi (saat)
9. **pl_trandep**: Geçiş derinliği
10. **pl_rade**: Gezegen yarıçapı (Dünya birimi)
11. **pl_insol**: Güneş ışınımı
12. **pl_eqt**: Denge sıcaklığı (Kelvin)
13. **st_tmag**: Yıldız T-magnitude
14. **st_dist**: Yıldız mesafesi (parsec)
15. **st_teff**: Yıldız etkili sıcaklığı (Kelvin)
16. **st_logg**: Yıldız log(g)
17. **st_rad**: Yıldız yarıçapı (Güneş birimi)

## 🎯 Güven Seviyeleri

- **Çok Yüksek Güven**: >80% olasılık
- **Yüksek Güven**: 60-80% olasılık
- **Orta Güven**: 40-60% olasılık
- **Düşük Güven**: <40% olasılık

## 🔧 Geliştirme

### Proje Yapısı

```
backenddd/
├── main.py                 # FastAPI uygulaması
├── cpfp_model.pkl         # Eğitilmiş model
├── cpfp_feature_cols.json # Özellik sütunları
├── cpfp_metadata.json     # Model metadata
├── cpfp_requirements.txt  # Python gereksinimleri
└── README.md              # Bu dosya
```

### Model Yeniden Eğitimi

Model dosyaları (`cpfp_model.pkl`, `cpfp_feature_cols.json`, `cpfp_metadata.json`) mevcut projede bulunmaktadır. Yeni bir model eğitmek için:

1. TESS veri setini hazırlayın
2. Özellik mühendisliği yapın
3. XGBoost modelini eğitin
4. Model dosyalarını güncelleyin

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit yapın (`git commit -m 'Add some AmazingFeature'`)
4. Push yapın (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📞 İletişim

Sorularınız için issue oluşturabilir veya iletişime geçebilirsiniz.

---

## 🔗 GitHub Yayın (Public Repo)

Bu projeyi GitHub'da herkese açık bir depo olarak yayınlamak için hızlı adımlar:

1. Git başlat:

```bash
git init
git add .
git commit -m "Initial public release: ExoLab"
```

2. GitHub'da yeni bir boş (README / .gitignore / LICENSE OLMAYAN) repo oluştur. Örn:
   `https://github.com/<kullanici>/exolab`
3. Remote ekle ve push et:

```bash
git remote add origin git@github.com:<kullanici>/exolab.git
git branch -M main
git push -u origin main
```

4. (Opsiyonel) Versiyon etiketi:

```bash
git tag -a v0.1.0 -m "First tagged release"
git push origin v0.1.0
```

Güvenlik Notu: Model ağırlıkları (`*.pkl`) açık paylaşılacaksa lisans uyumu ve veri kaynağı referansını README'de net belirt.

**Not**: Bu uygulama NASA TESS uydusu verileri ile eğitilmiş bir model kullanmaktadır. Tahminler bilimsel araştırma amaçlıdır ve profesyonel astronomik analizlerin yerini almaz.
