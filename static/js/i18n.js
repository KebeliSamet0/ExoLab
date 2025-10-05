// i18n (TR / EN) — not: anahtarlar sade tutuldu

const translations = {
    tr: {
        // Genel
    appTitle: "ExoLab",
    appSubtitle: "Yapay zeka ile dışgezegen analizi ve keşfi.",
        
        // Navigasyon
        navHome: "Ana Sayfa",
        navPredict: "Manuel Tahmin",
        navSingleLine: "Tek Satır Tahmin",
        navCsv: "CSV Toplu Tahmin",
        navEducation: "Parametreler",
        navStatistics: "Model İstatistikleri",
        
        // Ana Sayfa
        heroTitle: "Güneş Sistemi Dışı Gezegenleri Keşfedin",
        heroDescription: "NASA TESS verilerine dayalı yapay zeka modelimiz ile gezegen adaylarını analiz edin ve keşfedin.",
        
        // Manuel Tahmin
        manualTitle: "Manuel Tahmin",
        manualDescription: "Gezegen adayının verilerini girerek keşif durumunu tahmin edin.",
        predictButton: "🔮 Tahmin Et",
        predictionResult: "Tahmin Sonucu",
        
        // Yaşanabilirlik
        habitabilityTitle: "🌍 Yaşanabilirlik Analizi",
        habitabilityDescription: "Gezegenin yaşam için uygun olma potansiyeli",
        
        // Kategoriler
        categoryDeadRock: "Cansız Kaya",
        categoryFrozen: "Donmuş Dünya",
        categoryDry: "Kurak Dünya",
        categoryMarginal: "Sınırda Yaşanabilir",
        categoryPotential: "Potansiyel Yaşam",
        categoryEarthLike: "Dünya Benzeri",
        
        // Kategori Açıklamaları
        descDeadRock: "Atmosfersiz, kraterli, yaşam için elverişsiz",
        descFrozen: "Buzlu yüzey, ince atmosfer, kutup bölgeleri belirgin",
        descDry: "Sıcak ve kuru, nadir bulutlar, kum fırtınaları",
        descMarginal: "Su olasılığı düşük, ince atmosfer, zor koşullar",
        descPotential: "Okyanuslar, kıtalar, dinamik atmosfer",
        descEarthLike: "Mavi okyanuslar, yeşil kıtalar, ideal koşullar",
        
        // Kriterler
        criteriaTemperature: "Denge Sıcaklığı",
        criteriaRadius: "Gezegen Yarıçapı",
        criteriaStellarDistance: "Yıldız Mesafesi",
        criteriaInsolation: "Güneş Işınımı",
        criteriaOrbitalPeriod: "Yörünge Periyodu",
        criteriaStarTemp: "Yıldız Sıcaklığı",
        criteriaTransitDepth: "Geçiş Derinliği",
        
        // Form Etiketleri
        formPlanetCount: "Gezegen Sayısı (Sistemde)",
        formRA: "Sağ Açıklık (RA)",
        formDec: "Dik Açıklık (Dec)",
        formPMRA: "Yıldız Öz Hareketi (RA)",
        formPMDec: "Yıldız Öz Hareketi (Dec)",
        formTransitMid: "Geçiş Ortası Zamanı",
        formOrbitalPeriod: "Yörünge Periyodu (Gün)",
        formTransitDuration: "Geçiş Süresi (Saat)",
        formTransitDepth: "Geçiş Derinliği (%)",
        formPlanetRadius: "Gezegen Yarıçapı (Dünya)",
        formInsolation: "Gelen Güneş Işınımı",
        formEquilibriumTemp: "Denge Sıcaklığı (K)",
        formTMag: "TESS Büyüklüğü",
        formDistance: "Uzaklık (parsek)",
        formEffectiveTemp: "Etkin Sıcaklık (K)",
        formSurfaceGravity: "Yüzey Kütleçekimi (log g)",
        formStellarRadius: "Yıldız Yarıçapı (Güneş)",
        
        // Ana Sayfa Hero
    heroBadge: "ExoLab | AI Destekli Dışgezegen Keşfi",
        heroButtonStart: "🚀 Hemen Başla",
        heroButtonLearn: "📚 Nasıl Çalışır?",
        
        // İstatistikler - Ana Sayfa
        statsTitle: "📈 Canlı Model Metrikleri",
        statAccuracy: "Model Doğruluğu",
        statFeatures: "Özellik Sayısı",
        statSpeed: "Tahmin Hızı",
        statStatus: "Sistem Durumu",
        
        // Hızlı Başlangıç
        quickStartTitle: "⚡ Hızlı Başlangıç",
        quickCard1Title: "Manuel Tahmin",
        quickCard1Desc: "Her parametreyi tek tek girerek detaylı analiz yapın. İdeal: Tek gezegen için hassas sonuç.",
        quickCard2Title: "Tek Satır Tahmin",
        quickCard2Desc: "Tüm parametreleri virgülle ayırarak hızlıca girin. İdeal: Hızlı test ve deneme.",
        quickCard3Title: "CSV Toplu Tahmin",
        quickCard3Desc: "Yüzlerce gezegen adayını tek seferde analiz edin. İdeal: Büyük veri setleri.",
        quickCard4Title: "Parametreleri Öğren",
        quickCard4Desc: "Model parametrelerinin bilimsel anlamlarını ve önemini keşfedin.",
        quickCard5Title: "Model İstatistikleri",
        quickCard5Desc: "Algoritma detayları, özellik önemi ve kütüphane sürümlerini inceleyin.",
        quickCard6Title: "Hızlı Demo",
        quickCard6Desc: "Örnek veri ile modeli anında test edin (tek tıkla tahmin).",
        
        // Tag'lar
        tagDetailed: "Detaylı",
        tagForm: "Form Tabanlı",
        tagFast: "Hızlı",
        tagSingleInput: "Tek Giriş",
        tagBatch: "Toplu",
        tagScalable: "Ölçeklenebilir",
        tagEducational: "Eğitici",
        tagReference: "Referans",
        tagTechnical: "Teknik",
        tagInDepth: "Derinlemesine",
        tagDemo: "Demo",
        tagExample: "Örnek",
        
        // Özellikler
        featuresTitle: "✨ Özellikler",
        feature1Title: "XGBoost Algoritması",
        feature1Desc: "En gelişmiş gradient boosting yöntemi ile %95+ doğruluk oranı.",
        feature2Title: "Dinamik Eşikler",
        feature2Desc: "CSV tahminlerinde olasılık eşiklerini istediğiniz gibi ayarlayın.",
        feature3Title: "Görselleştirme",
        feature3Desc: "Özellik önemi, sonuç dağılımı ve istatistikleri grafik ile görün.",
        feature4Title: "Hızlı & Güvenilir",
        feature4Desc: "Milisaniyeler içinde tahmin, FastAPI backend ile yüksek performans.",
        
        // Sonuçlar
        resultPlanet: "Gezegen Keşfedildi! ✅",
        resultCandidate: "Gezegen Adayı ⚠️",
        probability: "Olasılık",
        confidence: "Güven",
        confidenceHigh: "Yüksek",
        confidenceMedium: "Orta",
        confidenceLow: "Düşük",
        
        // Nasıl Başlarım
        howToStartTitle: "🎯 Nasıl Başlarım?",
        step1Title: "Tahmin Yöntemi Seçin",
        step1Desc: "Manuel form, tek satır veya CSV yükleme arasından birini seçin.",
        step2Title: "Verileri Girin",
        step2Desc: "17 gezegen ve yıldız parametresini belirtilen formatta girin.",
        step3Title: "Sonuçları Görün",
        step3Desc: "Model tahmini, olasılık ve güven skoru anında hesaplanır.",
        
        // Tek Satır Tahmin
        singleLineTitle: "Tek Satır Tahmin",
        singleLineDesc: "Tüm parametreleri tek satırda virgülle ayırarak girin.",
        parameterOrderTitle: "📋 Parametre Sırası:",
        parameterOrderNote: "Toplam 17 parametre, virgülle ayrılmış olarak girilmelidir.",
        singleLineLabel: "Parametreleri Girin (virgülle ayırarak):",
        singleLineButton: "⚡ Hızlı Tahmin Et",
        singleLineResultTitle: "Tahmin Sonucu",
        
        // CSV
        csvTitle: "CSV Toplu Tahmin",
        csvDescription: "Birden fazla gezegen adayı için CSV dosyası yükleyin.",
        csvFormatTitle: "📄 CSV Dosya Formatı:",
        csvFormatDesc: "CSV dosyanızda şu sütunlar bulunmalıdır (başlık satırı olmalı):",
        csvSelectFile: "CSV Dosyası Seçin",
        csvButton: "📊 Toplu Tahmin Yap",
        csvThresholdsTitle: "🔧 Dinamik Eşikler",
        csvThreshold1: "Orta Eşik (T1)",
        csvThreshold2: "Yüksek Eşik (T2)",
        csvThresholdDesc: "Eşik Açıklaması",
        csvThresholdHigh: "Yüksek Olasılık",
        csvThresholdMedium: "Orta Olasılık",
        csvThresholdLow: "Düşük Olasılık",
        csvThresholdWarning: "⚠️ Yüksek eşik (T2) T1'den büyük olmalı.",
        csvResultsTitle: "Tahmin Sonuçları",
        
        // Parametreler Sayfası
        educationTitle: "Verileri Öğren",
        educationDesc: "Modelin kullandığı parametreleri ve anlamlarını dinamik olarak görüntüleyin.",
        parametersTitle: "Model Parametreleri",
        parametersLoading: "Parametreler yükleniyor...",
        
        // İstatistikler Sayfası
        statisticsTitle: "📊 Model İstatistikleri",
        statisticsDesc: "Makine öğrenimi modelinin detaylı bilgileri, performans metrikleri ve görselleştirmeler.",
        modelOverview: "🤖 Model Genel Bakış",
        modelTypeLoading: "Yükleniyor...",
        modelCreatedLoading: "Model oluşturulma tarihi yükleniyor...",
        statusLabel: "DURUM",
        statusReady: "✓ HAZIR",
        coreInfoTitle: "🎯 Çekirdek Bilgiler",
        featureImportanceTitle: "🎯 Özellik Önem Sıralaması",
        
        // Parametre Açıklamaları
        paramDesc_pl_pnum: "Sistemde tespit edilen toplam gezegen sayısı.",
        paramDesc_ra: "Sağ açıklık (derece).",
        paramDesc_dec: "Dik açıklık (derece).",
        paramDesc_st_pmra: "Yıldızın RA yönündeki öz hareketi (mas/yıl).",
        paramDesc_st_pmdec: "Yıldızın Dec yönündeki öz hareketi (mas/yıl).",
        paramDesc_pl_tranmid: "Geçiş ortası zamanı (Julian Day).",
        paramDesc_pl_orbper: "Yörünge periyodu (gün).",
        paramDesc_pl_trandurh: "Geçiş süresi (saat).",
        paramDesc_pl_trandep: "Geçiş derinliği (parlaklık yüzdesi).",
        paramDesc_pl_rade: "Gezegen yarıçapı (Dünya yarıçapı).",
        paramDesc_pl_insol: "Gelen yıldız ışınımı.",
        paramDesc_pl_eqt: "Gezegen denge sıcaklığı (K).",
        paramDesc_st_tmag: "Yıldız TESS büyüklüğü.",
        paramDesc_st_dist: "Yıldızın uzaklığı (parsek).",
        paramDesc_st_teff: "Yıldız etkin sıcaklığı (K).",
        paramDesc_st_logg: "Yıldız yüzey yerçekimi (log g).",
        paramDesc_st_rad: "Yıldız yarıçapı (Güneş yarıçapı).",
        paramDescDefault: "Açıklama yakında eklenecek.",
        
        // Model İstatistikleri Metinleri
        modelType: "Tip",
        modelCreated: "Oluşturulma",
        modelThreshold: "Optimal Eşik",
        modelClasses: "Sınıf Sayısı",
        modelFeatures: "Özellik Sayısı",
        modelAccuracy: "Doğruluk",
        modelPrecision: "Kesinlik",
        modelRecall: "Duyarlılık",
        modelF1Score: "F1 Skoru",
        modelAUC: "AUC Skoru",
        errorLoadingFeatures: "Hata: Özellik listesi beklenen formatta değil.",
        errorLoadingStats: "Yükleme hatası",
        techStackTitle: "🧪 Teknoloji Yığını",
        techStackDesc: "Model eğitiminde kullanılan kütüphane sürümleri",
        predictionClassesTitle: "🏷️ Tahmin Sınıfları",
        classLabel: "Sınıf",
        
        // Genel
        ideal: "İdeal",
        loading: "Yükleniyor...",
        error: "Hata",
        success: "Başarılı"
    },
    
    en: {
        // General
    appTitle: "ExoLab",
    appSubtitle: "AI-powered exoplanet analysis & discovery.",
        
        // Navigation
        navHome: "Home",
        navPredict: "Manual Prediction",
        navSingleLine: "Single Line Prediction",
        navCsv: "CSV Batch Prediction",
        navEducation: "Parameters",
        navStatistics: "Model Statistics",
        
        // Home
        heroTitle: "Discover Exoplanets",
        heroDescription: "Analyze and discover planet candidates with our AI model based on NASA TESS data.",
        
        // Manual Prediction
        manualTitle: "Manual Prediction",
        manualDescription: "Predict the discovery status by entering planet candidate data.",
        predictButton: "🔮 Predict",
        predictionResult: "Prediction Result",
        
        // Habitability
        habitabilityTitle: "🌍 Habitability Analysis",
        habitabilityDescription: "Planet's potential for supporting life",
        
        // Categories
        categoryDeadRock: "Dead Rock",
        categoryFrozen: "Frozen World",
        categoryDry: "Dry World",
        categoryMarginal: "Marginally Habitable",
        categoryPotential: "Potential Life",
        categoryEarthLike: "Earth-Like",
        
        // Category Descriptions
        descDeadRock: "No atmosphere, cratered, inhospitable to life",
        descFrozen: "Icy surface, thin atmosphere, prominent polar regions",
        descDry: "Hot and dry, sparse clouds, sandstorms",
        descMarginal: "Low water probability, thin atmosphere, harsh conditions",
        descPotential: "Oceans, continents, dynamic atmosphere",
        descEarthLike: "Blue oceans, green continents, ideal conditions",
        
        // Criteria
        criteriaTemperature: "Equilibrium Temperature",
        criteriaRadius: "Planet Radius",
        criteriaStellarDistance: "Stellar Distance",
        criteriaInsolation: "Insolation",
        criteriaOrbitalPeriod: "Orbital Period",
        criteriaStarTemp: "Star Temperature",
        criteriaTransitDepth: "Transit Depth",
        
        // Form Labels
        formPlanetCount: "Number of Planets (In System)",
        formRA: "Right Ascension (RA)",
        formDec: "Declination (Dec)",
        formPMRA: "Proper Motion RA",
        formPMDec: "Proper Motion Dec",
        formTransitMid: "Transit Midpoint Time",
        formOrbitalPeriod: "Orbital Period (Days)",
        formTransitDuration: "Transit Duration (Hours)",
        formTransitDepth: "Transit Depth (%)",
        formPlanetRadius: "Planet Radius (Earth)",
        formInsolation: "Insolation",
        formEquilibriumTemp: "Equilibrium Temperature (K)",
        formTMag: "TESS Magnitude",
        formDistance: "Distance (parsecs)",
        formEffectiveTemp: "Effective Temperature (K)",
        formSurfaceGravity: "Surface Gravity (log g)",
        formStellarRadius: "Stellar Radius (Sun)",
        
        // Hero Homepage
    heroBadge: "ExoLab | AI-Powered Exoplanet Discovery",
        heroButtonStart: "🚀 Get Started",
        heroButtonLearn: "📚 How It Works?",
        
        // Statistics - Homepage
        statsTitle: "📈 Live Model Metrics",
        statAccuracy: "Model Accuracy",
        statFeatures: "Features Count",
        statSpeed: "Prediction Speed",
        statStatus: "System Status",
        
        // Quick Start
        quickStartTitle: "⚡ Quick Start",
        quickCard1Title: "Manual Prediction",
        quickCard1Desc: "Detailed analysis by entering each parameter individually. Ideal: Precise results for single planet.",
        quickCard2Title: "Single Line Prediction",
        quickCard2Desc: "Quickly enter all parameters separated by commas. Ideal: Fast testing and trials.",
        quickCard3Title: "CSV Batch Prediction",
        quickCard3Desc: "Analyze hundreds of planet candidates at once. Ideal: Large datasets.",
        quickCard4Title: "Learn Parameters",
        quickCard4Desc: "Discover the scientific meaning and importance of model parameters.",
        quickCard5Title: "Model Statistics",
        quickCard5Desc: "Explore algorithm details, feature importance and library versions.",
        quickCard6Title: "Quick Demo",
        quickCard6Desc: "Instantly test the model with sample data (one-click prediction).",
        
        // Tags
        tagDetailed: "Detailed",
        tagForm: "Form-Based",
        tagFast: "Fast",
        tagSingleInput: "Single Input",
        tagBatch: "Batch",
        tagScalable: "Scalable",
        tagEducational: "Educational",
        tagReference: "Reference",
        tagTechnical: "Technical",
        tagInDepth: "In-Depth",
        tagDemo: "Demo",
        tagExample: "Example",
        
        // Features
        featuresTitle: "✨ Features",
        feature1Title: "XGBoost Algorithm",
        feature1Desc: "95%+ accuracy with the most advanced gradient boosting method.",
        feature2Title: "Dynamic Thresholds",
        feature2Desc: "Adjust probability thresholds as you wish in CSV predictions.",
        feature3Title: "Visualization",
        feature3Desc: "See feature importance, result distribution and statistics with graphs.",
        feature4Title: "Fast & Reliable",
        feature4Desc: "Prediction in milliseconds, high performance with FastAPI backend.",
        
        // Results
        resultPlanet: "Planet Discovered! ✅",
        resultCandidate: "Planet Candidate ⚠️",
        probability: "Probability",
        confidence: "Confidence",
        confidenceHigh: "High",
        confidenceMedium: "Medium",
        confidenceLow: "Low",
        
        // How to Start
        howToStartTitle: "🎯 How to Get Started?",
        step1Title: "Choose Prediction Method",
        step1Desc: "Select between manual form, single line or CSV upload.",
        step2Title: "Enter Data",
        step2Desc: "Input 17 planet and star parameters in the specified format.",
        step3Title: "View Results",
        step3Desc: "Model prediction, probability and confidence score calculated instantly.",
        
        // Single Line Prediction
        singleLineTitle: "Single Line Prediction",
        singleLineDesc: "Enter all parameters in a single line separated by commas.",
        parameterOrderTitle: "📋 Parameter Order:",
        parameterOrderNote: "Total 17 parameters must be entered separated by commas.",
        singleLineLabel: "Enter Parameters (comma separated):",
        singleLineButton: "⚡ Quick Predict",
        singleLineResultTitle: "Prediction Result",
        
        // CSV
        csvTitle: "CSV Batch Prediction",
        csvDescription: "Upload CSV file for multiple planet candidates.",
        csvFormatTitle: "📄 CSV File Format:",
        csvFormatDesc: "Your CSV file must contain these columns (header row required):",
        csvSelectFile: "Select CSV File",
        csvButton: "📊 Batch Predict",
        csvThresholdsTitle: "🔧 Dynamic Thresholds",
        csvThreshold1: "Medium Threshold (T1)",
        csvThreshold2: "High Threshold (T2)",
        csvThresholdDesc: "Threshold Explanation",
        csvThresholdHigh: "High Probability",
        csvThresholdMedium: "Medium Probability",
        csvThresholdLow: "Low Probability",
        csvThresholdWarning: "⚠️ High threshold (T2) must be greater than T1.",
        csvResultsTitle: "Prediction Results",
        
        // Parameters Page
        educationTitle: "Learn the Data",
        educationDesc: "View parameters used by the model and their meanings dynamically.",
        parametersTitle: "Model Parameters",
        parametersLoading: "Loading parameters...",
        
        // Statistics Page
        statisticsTitle: "📊 Model Statistics",
        statisticsDesc: "Detailed information, performance metrics and visualizations of the machine learning model.",
        modelOverview: "🤖 Model Overview",
        modelTypeLoading: "Loading...",
        modelCreatedLoading: "Loading model creation date...",
        statusLabel: "STATUS",
        statusReady: "✓ READY",
        coreInfoTitle: "🎯 Core Information",
        featureImportanceTitle: "🎯 Feature Importance Ranking",
        
        // Parameter Descriptions
        paramDesc_pl_pnum: "Total number of planets detected in the system.",
        paramDesc_ra: "Right ascension (degrees).",
        paramDesc_dec: "Declination (degrees).",
        paramDesc_st_pmra: "Proper motion of the star in RA direction (mas/yr).",
        paramDesc_st_pmdec: "Proper motion of the star in Dec direction (mas/yr).",
        paramDesc_pl_tranmid: "Transit midpoint time (Julian Day).",
        paramDesc_pl_orbper: "Orbital period (days).",
        paramDesc_pl_trandurh: "Transit duration (hours).",
        paramDesc_pl_trandep: "Transit depth (brightness percentage).",
        paramDesc_pl_rade: "Planet radius (Earth radii).",
        paramDesc_pl_insol: "Incoming stellar insolation.",
        paramDesc_pl_eqt: "Planet equilibrium temperature (K).",
        paramDesc_st_tmag: "Star TESS magnitude.",
        paramDesc_st_dist: "Distance to star (parsecs).",
        paramDesc_st_teff: "Star effective temperature (K).",
        paramDesc_st_logg: "Star surface gravity (log g).",
        paramDesc_st_rad: "Star radius (Solar radii).",
        paramDescDefault: "Description coming soon.",
        
        // Model Statistics Texts
        modelType: "Type",
        modelCreated: "Created",
        modelThreshold: "Optimal Threshold",
        modelClasses: "Number of Classes",
        modelFeatures: "Number of Features",
        modelAccuracy: "Accuracy",
        modelPrecision: "Precision",
        modelRecall: "Recall",
        modelF1Score: "F1 Score",
        modelAUC: "AUC Score",
        errorLoadingFeatures: "Error: Feature list not in expected format.",
        errorLoadingStats: "Loading error",
        techStackTitle: "🧪 Technology Stack",
        techStackDesc: "Library versions used in model training",
        predictionClassesTitle: "🏷️ Prediction Classes",
        classLabel: "Class",
        
        // General
        ideal: "Ideal",
        loading: "Loading...",
        error: "Error",
        success: "Success"
    }
};

// Mevcut dil
let currentLang = localStorage.getItem('language') || 'tr';

// Dil değiştirme fonksiyonu
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    updatePageContent();
    
    // Dil butonlarını güncelle
    document.querySelectorAll('.lang-button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// Çeviri fonksiyonu
function t(key) {
    return translations[currentLang][key] || key;
}

// Sayfa içeriğini güncelle
function updatePageContent() {
    // Sayfa başlığı (title tag)
    const pageTitle = document.getElementById('page-title');
    if (pageTitle) pageTitle.textContent = t('appTitle');
    
    // Başlık
    const appTitle = document.querySelector('header h1');
    if (appTitle) appTitle.textContent = `🌌 ${t('appTitle')}`;
    
    const appSubtitle = document.querySelector('header p');
    if (appSubtitle) appSubtitle.textContent = t('appSubtitle');
    
    // Navigasyon butonları
    document.querySelectorAll('.nav-button').forEach(btn => {
        const page = btn.dataset.page;
        const span = btn.querySelector('span:last-child');
        if (span) {
            switch(page) {
                case 'home': span.textContent = t('navHome'); break;
                case 'predict': span.textContent = t('navPredict'); break;
                case 'single-line': span.textContent = t('navSingleLine'); break;
                case 'csv-upload': span.textContent = t('navCsv'); break;
                case 'education': span.textContent = t('navEducation'); break;
                case 'statistics': span.textContent = t('navStatistics'); break;
            }
        }
    });
    
    // Manuel Tahmin Sayfası
    const manualTitle = document.querySelector('#page-predict .section-header h2');
    if (manualTitle) manualTitle.textContent = t('manualTitle');
    
    const manualDesc = document.querySelector('#page-predict .section-header p');
    if (manualDesc) manualDesc.textContent = t('manualDescription');
    
    // Form etiketleri
    const formLabels = {
        'pl_pnum': 'formPlanetCount',
        'ra': 'formRA',
        'dec': 'formDec',
        'st_pmra': 'formPMRA',
        'st_pmdec': 'formPMDec',
        'pl_tranmid': 'formTransitMid',
        'pl_orbper': 'formOrbitalPeriod',
        'pl_trandurh': 'formTransitDuration',
        'pl_trandep': 'formTransitDepth',
        'pl_rade': 'formPlanetRadius',
        'pl_insol': 'formInsolation',
        'pl_eqt': 'formEquilibriumTemp',
        'st_tmag': 'formTMag',
        'st_dist': 'formDistance',
        'st_teff': 'formEffectiveTemp',
        'st_logg': 'formSurfaceGravity',
        'st_rad': 'formStellarRadius'
    };
    
    Object.entries(formLabels).forEach(([id, key]) => {
        const label = document.querySelector(`label[for="${id}"]`);
        if (label) label.textContent = t(key);
    });
    
    // Tahmin butonu
    const predictBtn = document.querySelector('#prediction-form .submit-button');
    if (predictBtn) predictBtn.textContent = t('predictButton');
    
    // Ana Sayfa Öğeleri
    const heroBadge = document.querySelector('.hero-badge');
    if (heroBadge) heroBadge.textContent = t('heroBadge');
    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.textContent = t('heroTitle');
    
    const heroDescription = document.querySelector('.hero-description');
    if (heroDescription) heroDescription.textContent = t('heroDescription');
    
    const heroStartBtn = document.querySelector('.hero-cta.primary span');
    if (heroStartBtn) heroStartBtn.textContent = t('heroButtonStart');
    
    const heroLearnBtn = document.querySelector('.hero-cta.secondary span');
    if (heroLearnBtn) heroLearnBtn.textContent = t('heroButtonLearn');
    
    // Canlı İstatistikler
    const statsTitle = document.querySelector('.live-stats-section h3');
    if (statsTitle) statsTitle.textContent = t('statsTitle');
    
    const statLabels = document.querySelectorAll('.stat-label');
    if (statLabels[0]) statLabels[0].textContent = t('statAccuracy');
    if (statLabels[1]) statLabels[1].textContent = t('statFeatures');
    if (statLabels[2]) statLabels[2].textContent = t('statSpeed');
    if (statLabels[3]) statLabels[3].textContent = t('statStatus');
    
    // Hızlı Başlangıç
    const quickStartTitle = document.querySelector('.quick-start-section h3');
    if (quickStartTitle) quickStartTitle.textContent = t('quickStartTitle');
    
    const quickCards = document.querySelectorAll('.quick-card');
    if (quickCards[0]) {
        const h4 = quickCards[0].querySelector('h4');
        const p = quickCards[0].querySelector('p');
        if (h4) h4.textContent = t('quickCard1Title');
        if (p) p.textContent = t('quickCard1Desc');
        
        const tags = quickCards[0].querySelectorAll('.tag');
        if (tags[0]) tags[0].textContent = t('tagDetailed');
        if (tags[1]) tags[1].textContent = t('tagForm');
    }
    if (quickCards[1]) {
        const h4 = quickCards[1].querySelector('h4');
        const p = quickCards[1].querySelector('p');
        if (h4) h4.textContent = t('quickCard2Title');
        if (p) p.textContent = t('quickCard2Desc');
        
        const tags = quickCards[1].querySelectorAll('.tag');
        if (tags[0]) tags[0].textContent = t('tagFast');
        if (tags[1]) tags[1].textContent = t('tagSingleInput');
    }
    if (quickCards[2]) {
        const h4 = quickCards[2].querySelector('h4');
        const p = quickCards[2].querySelector('p');
        if (h4) h4.textContent = t('quickCard3Title');
        if (p) p.textContent = t('quickCard3Desc');
        
        const tags = quickCards[2].querySelectorAll('.tag');
        if (tags[0]) tags[0].textContent = t('tagBatch');
        if (tags[1]) tags[1].textContent = t('tagScalable');
    }
    if (quickCards[3]) {
        const h4 = quickCards[3].querySelector('h4');
        const p = quickCards[3].querySelector('p');
        if (h4) h4.textContent = t('quickCard4Title');
        if (p) p.textContent = t('quickCard4Desc');
        
        const tags = quickCards[3].querySelectorAll('.tag');
        if (tags[0]) tags[0].textContent = t('tagEducational');
        if (tags[1]) tags[1].textContent = t('tagReference');
    }
    if (quickCards[4]) {
        const h4 = quickCards[4].querySelector('h4');
        const p = quickCards[4].querySelector('p');
        if (h4) h4.textContent = t('quickCard5Title');
        if (p) p.textContent = t('quickCard5Desc');
        
        const tags = quickCards[4].querySelectorAll('.tag');
        if (tags[0]) tags[0].textContent = t('tagTechnical');
        if (tags[1]) tags[1].textContent = t('tagInDepth');
    }
    if (quickCards[5]) {
        const h4 = quickCards[5].querySelector('h4');
        const p = quickCards[5].querySelector('p');
        if (h4) h4.textContent = t('quickCard6Title');
        if (p) p.textContent = t('quickCard6Desc');
        
        const tags = quickCards[5].querySelectorAll('.tag');
        if (tags[0]) tags[0].textContent = t('tagDemo');
        if (tags[1]) tags[1].textContent = t('tagExample');
    }
    
    // Özellikler Bölümü
    const featuresTitle = document.querySelector('.features-showcase h3');
    if (featuresTitle) featuresTitle.textContent = t('featuresTitle');
    
    const featureItems = document.querySelectorAll('.feature-item');
    if (featureItems[0]) {
        const h4 = featureItems[0].querySelector('h4');
        const p = featureItems[0].querySelector('p');
        if (h4) h4.textContent = t('feature1Title');
        if (p) p.textContent = t('feature1Desc');
    }
    if (featureItems[1]) {
        const h4 = featureItems[1].querySelector('h4');
        const p = featureItems[1].querySelector('p');
        if (h4) h4.textContent = t('feature2Title');
        if (p) p.textContent = t('feature2Desc');
    }
    if (featureItems[2]) {
        const h4 = featureItems[2].querySelector('h4');
        const p = featureItems[2].querySelector('p');
        if (h4) h4.textContent = t('feature3Title');
        if (p) p.textContent = t('feature3Desc');
    }
    if (featureItems[3]) {
        const h4 = featureItems[3].querySelector('h4');
        const p = featureItems[3].querySelector('p');
        if (h4) h4.textContent = t('feature4Title');
        if (p) p.textContent = t('feature4Desc');
    }
    
    // Nasıl Başlarım Bölümü
    const howToStartTitle = document.querySelector('.getting-started-guide h3');
    if (howToStartTitle) howToStartTitle.textContent = t('howToStartTitle');
    
    const stepItems = document.querySelectorAll('.step-item');
    if (stepItems[0]) {
        const h4 = stepItems[0].querySelector('h4');
        const p = stepItems[0].querySelector('p');
        if (h4) h4.textContent = t('step1Title');
        if (p) p.textContent = t('step1Desc');
    }
    if (stepItems[1]) {
        const h4 = stepItems[1].querySelector('h4');
        const p = stepItems[1].querySelector('p');
        if (h4) h4.textContent = t('step2Title');
        if (p) p.textContent = t('step2Desc');
    }
    if (stepItems[2]) {
        const h4 = stepItems[2].querySelector('h4');
        const p = stepItems[2].querySelector('p');
        if (h4) h4.textContent = t('step3Title');
        if (p) p.textContent = t('step3Desc');
    }
    
    // Tek Satır Tahmin Sayfası
    const singleLineTitle = document.querySelector('#page-single-line .section-header h2');
    if (singleLineTitle) singleLineTitle.textContent = t('singleLineTitle');
    
    const singleLineDesc = document.querySelector('#page-single-line .section-header p');
    if (singleLineDesc) singleLineDesc.textContent = t('singleLineDesc');
    
    const paramOrderTitle = document.querySelector('#page-single-line .content-box h3');
    if (paramOrderTitle) paramOrderTitle.textContent = t('parameterOrderTitle');
    
    const paramOrderNote = document.querySelector('#page-single-line .content-box p');
    if (paramOrderNote && paramOrderNote.textContent.includes('Toplam 17')) {
        paramOrderNote.textContent = t('parameterOrderNote');
    }
    
    const singleLineLabel = document.querySelector('label[for="single-line-input"]');
    if (singleLineLabel) singleLineLabel.textContent = t('singleLineLabel');
    
    const singleLineBtn = document.querySelector('#single-line-form .submit-button');
    if (singleLineBtn) singleLineBtn.textContent = t('singleLineButton');
    
    const singleLineResultTitle = document.querySelector('#single-line-result h3');
    if (singleLineResultTitle && singleLineResultTitle.textContent.includes('Tahmin')) {
        singleLineResultTitle.textContent = t('singleLineResultTitle');
    }
    
    // CSV Toplu Tahmin Sayfası
    const csvTitle = document.querySelector('#page-csv-upload .section-header h2');
    if (csvTitle) csvTitle.textContent = t('csvTitle');
    
    const csvDesc = document.querySelector('#page-csv-upload .section-header p');
    if (csvDesc) csvDesc.textContent = t('csvDescription');
    
    const csvFormatTitle = document.querySelector('#page-csv-upload .content-box h3');
    if (csvFormatTitle) csvFormatTitle.textContent = t('csvFormatTitle');
    
    const csvFormatDesc = document.querySelector('#page-csv-upload .content-box p');
    if (csvFormatDesc && csvFormatDesc.textContent.includes('CSV dosyanızda')) {
        csvFormatDesc.textContent = t('csvFormatDesc');
    }
    
    const csvSelectLabel = document.querySelector('.upload-label span:last-child');
    if (csvSelectLabel) csvSelectLabel.textContent = t('csvSelectFile');
    
    const csvBtn = document.querySelector('#csv-upload-form .submit-button');
    if (csvBtn) csvBtn.textContent = t('csvButton');
    
    const csvThresholdTitle = document.querySelector('#csv-threshold-controls h3');
    if (csvThresholdTitle) csvThresholdTitle.textContent = t('csvThresholdsTitle');
    
    const csvThresholdLabels = document.querySelectorAll('#csv-threshold-controls label');
    if (csvThresholdLabels[0] && csvThresholdLabels[0].textContent.includes('Orta')) {
        csvThresholdLabels[0].textContent = t('csvThreshold1');
    }
    if (csvThresholdLabels[1] && csvThresholdLabels[1].textContent.includes('Yüksek')) {
        csvThresholdLabels[1].textContent = t('csvThreshold2');
    }
    if (csvThresholdLabels[2] && csvThresholdLabels[2].textContent.includes('Açıklama')) {
        csvThresholdLabels[2].textContent = t('csvThresholdDesc');
    }
    
    const csvResultsTitle = document.querySelector('#csv-results h3');
    if (csvResultsTitle) csvResultsTitle.textContent = t('csvResultsTitle');
    
    // CSV Eşik Metinleri
    const csvThresholdHigh = document.getElementById('csv-threshold-high-text');
    if (csvThresholdHigh) csvThresholdHigh.textContent = t('csvThresholdHigh');
    
    const csvThresholdMedium = document.getElementById('csv-threshold-medium-text');
    if (csvThresholdMedium) csvThresholdMedium.textContent = t('csvThresholdMedium');
    
    const csvThresholdLow = document.getElementById('csv-threshold-low-text');
    if (csvThresholdLow) csvThresholdLow.textContent = t('csvThresholdLow');
    
    const csvThresholdWarning = document.getElementById('threshold-warning');
    if (csvThresholdWarning && csvThresholdWarning.textContent.includes('büyük olmalı')) {
        csvThresholdWarning.textContent = t('csvThresholdWarning');
    }
    
    // Parametreler Sayfası
    const educationTitle = document.querySelector('#page-education .section-header h2');
    if (educationTitle) educationTitle.textContent = t('educationTitle');
    
    const educationDesc = document.querySelector('#page-education .section-header p');
    if (educationDesc) educationDesc.textContent = t('educationDesc');
    
    const parametersTitle = document.querySelector('#page-education .content-box h3');
    if (parametersTitle) parametersTitle.textContent = t('parametersTitle');
    
    const parametersLoading = document.querySelector('#dynamic-parameter-list p');
    if (parametersLoading && parametersLoading.textContent.includes('yükleniyor')) {
        parametersLoading.textContent = t('parametersLoading');
    }
    
    // İstatistikler Sayfası
    const statsPageTitle = document.querySelector('#page-statistics .section-header h2');
    if (statsPageTitle) statsPageTitle.textContent = t('statisticsTitle');
    
    const statsPageDesc = document.querySelector('#page-statistics .section-header p');
    if (statsPageDesc) statsPageDesc.textContent = t('statisticsDesc');
    
    const modelOverviewTitle = document.querySelector('#model-summary-hero h3');
    if (modelOverviewTitle) modelOverviewTitle.textContent = t('modelOverview');
    
    const modelTypeDisplay = document.getElementById('model-type-display');
    if (modelTypeDisplay && modelTypeDisplay.textContent === 'Yükleniyor...') {
        modelTypeDisplay.textContent = t('modelTypeLoading');
    }
    
    const modelCreatedDisplay = document.getElementById('model-created-display');
    if (modelCreatedDisplay && modelCreatedDisplay.textContent.includes('yükleniyor')) {
        modelCreatedDisplay.textContent = t('modelCreatedLoading');
    }
    
    const statusLabel = document.querySelector('#model-health-badge > div:first-child');
    if (statusLabel && statusLabel.textContent === 'DURUM') {
        statusLabel.textContent = t('statusLabel');
    }
    
    const statusReady = document.querySelector('#model-health-badge > div:last-child');
    if (statusReady && statusReady.textContent.includes('HAZIR')) {
        statusReady.textContent = t('statusReady');
    }
    
    const coreInfoTitle = document.querySelector('#model-core-info h3');
    if (coreInfoTitle) coreInfoTitle.textContent = t('coreInfoTitle');
    
    const featureImportanceTitle = document.querySelector('#model-feature-importance h3');
    if (featureImportanceTitle) featureImportanceTitle.textContent = t('featureImportanceTitle');
    
    const techStackTitle = document.querySelector('#model-library-versions h3');
    if (techStackTitle) techStackTitle.textContent = t('techStackTitle');
    
    const techStackDesc = document.querySelector('#model-library-versions p');
    if (techStackDesc && techStackDesc.textContent.includes('kütüphane')) {
        techStackDesc.textContent = t('techStackDesc');
    }
    
    const predictionClassesTitle = document.querySelector('#model-class-info h3');
    if (predictionClassesTitle) predictionClassesTitle.textContent = t('predictionClassesTitle');
    
    // Yaşanabilirlik başlığı
    document.querySelectorAll('.habitability-container h3').forEach(h3 => {
        if (h3.textContent.includes('Yaşanabilirlik') || h3.textContent.includes('Habitability')) {
            h3.textContent = t('habitabilityTitle');
        }
    });
    
    // Yaşanabilirlik bölümünü yenile
    refreshHabitability();
    
    // Parametreleri yeniden yükle (eğer o sayfadaysak)
    if (window.reloadFeatures && document.getElementById('page-education')?.classList.contains('active')) {
        window.reloadFeatures();
    }
    
    // Model istatistiklerini yeniden yükle (eğer o sayfadaysak)
    if (window.reloadStatistics && document.getElementById('page-statistics')?.classList.contains('active')) {
        window.reloadStatistics();
    }
    
    console.log(`🌐 Dil değiştirildi: ${currentLang === 'tr' ? 'Türkçe' : 'English'}`);
}

// Dil butonları için event listener
function initLanguageSwitcher() {
    document.querySelectorAll('.lang-button').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            setLanguage(lang);
        });
    });
    
    // Aktif dili ayarla
    setLanguage(currentLang);
}

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    initLanguageSwitcher();
    updatePageContent();
});

// Yaşanabilirlik bölümünü yenile
function refreshHabitability() {
    // Eğer yaşanabilirlik verisi varsa, yeniden render et
    if (window.lastHabitabilityData) {
        const sections = ['habitability-section', 'habitability-section-single'];
        sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section && section.style.display !== 'none') {
                // calculateHabitability fonksiyonunu çağır
                if (window.calculateHabitability) {
                    window.calculateHabitability(window.lastHabitabilityData, sectionId);
                }
            }
        });
    }
}

// Global erişim için
window.t = t;
window.setLanguage = setLanguage;
window.currentLang = () => currentLang;
window.refreshHabitability = refreshHabitability;
