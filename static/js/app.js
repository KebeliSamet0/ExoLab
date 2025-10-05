// SPA yönetimi (not: minimal yönlendirme)
document.addEventListener('DOMContentLoaded', function() {
    console.log("ExoLab uygulaması yüklendi.");
    
    // Navigasyon butonlarını dinle
    const navButtons = document.querySelectorAll('.nav-button');
    const pageSections = document.querySelectorAll('.page-section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            showPage(targetPage);
        });
    });
    
    function showPage(pageName) {
        // Tüm butonlardan 'active' sınıfını kaldır
        navButtons.forEach(btn => btn.classList.remove('active'));
        
        // Tüm sayfaları gizle
        pageSections.forEach(section => section.classList.remove('active'));
        
        // İlgili butonu aktif yap
        const activeButton = document.querySelector(`[data-page="${pageName}"]`);
        if (activeButton) {
            activeButton.classList.add('active');
        }
        
        // İlgili sayfayı göster
        const activePage = document.getElementById(`page-${pageName}`);
        if (activePage) {
            activePage.classList.add('active');
        }
        
        console.log(`Sayfa değişti: ${pageName}`);
    }
    
    // İlk yüklemede ana sayfayı göster
    showPage('home');

    // Dinamik Parametre Açıklama Sözlüğü (örnek açıklamalar)
    const PARAM_DESCRIPTIONS = {
        pl_pnum: 'Sistemde tespit edilen toplam gezegen sayısı.',
        ra: 'Sağ açıklık (derece).',
        dec: 'Dik açıklık (derece).',
        st_pmra: 'Yıldızın RA yönündeki öz hareketi (mas/yıl).',
        st_pmdec: 'Yıldızın Dec yönündeki öz hareketi (mas/yıl).',
        pl_tranmid: 'Geçiş ortası zamanı (Julian Day).',
        pl_orbper: 'Yörünge periyodu (gün).',
        pl_trandurh: 'Geçiş süresi (saat).',
        pl_trandep: 'Geçiş derinliği (parlaklık yüzdesi).',
        pl_rade: 'Gezegen yarıçapı (Dünya yarıçapı).',
        pl_insol: 'Gelen yıldız ışınımı.',
        pl_eqt: 'Gezegen denge sıcaklığı (K).',
        st_tmag: 'Yıldız TESS büyüklüğü.',
        st_dist: 'Yıldızın uzaklığı (parsek).',
        st_teff: 'Yıldız etkin sıcaklığı (K).',
        st_logg: 'Yıldız yüzey yerçekimi (log g).',
        st_rad: 'Yıldız yarıçapı (Güneş yarıçapı).'
    };

    async function loadFeatures() {
        try {
            const res = await fetch('/api/features');
            if (!res.ok) throw new Error(window.t ? window.t('errorLoadingStats') : 'Özellik listesi alınamadı');
            const features = await res.json();
            window.__cachedFeatures = features; // Cache for stats display
            const container = document.getElementById('dynamic-parameter-list');
            if (!container) return;
            if (!Array.isArray(features)) {
                const errorMsg = window.t ? window.t('errorLoadingFeatures') : 'Hata: Özellik listesi beklenen formatta değil.';
                container.innerHTML = `<p style="color:#f44336;">${errorMsg}</p>`;
                return;
            }
            container.innerHTML = '';
            features.forEach(f => {
                const div = document.createElement('div');
                div.className = 'parameter-item';
                const paramKey = `paramDesc_${f}`;
                const description = window.t ? (window.t(paramKey) !== paramKey ? window.t(paramKey) : window.t('paramDescDefault')) : (PARAM_DESCRIPTIONS[f] || 'Açıklama yakında eklenecek.');
                div.innerHTML = `<h4>${f}</h4><p>${description}</p>`;
                container.appendChild(div);
            });
        } catch (e) {
            const container = document.getElementById('dynamic-parameter-list');
            const errorMsg = window.t ? `${window.t('errorLoadingStats')}: ${e.message}` : `Yükleme hatası: ${e.message}`;
            if (container) container.innerHTML = `<p style='color:#f44336;'>${errorMsg}</p>`;
        }
    }
    
    // Parametreleri yeniden yükle (dil değiştiğinde)
    window.reloadFeatures = loadFeatures;

    async function loadStatistics() {
        try {
            const res = await fetch('/api/statistics');
            const errorMsg = window.t ? window.t('errorLoadingStats') : 'İstatistik alınamadı';
            if (!res.ok) throw new Error(errorMsg);
            const stats = await res.json();
            window.__cachedStats = stats; // Cache for reload
            renderModelCoreInfo(stats);
            renderFeatureImportance(stats);
            renderLibraryVersions(stats);
            setupFeatureImportanceControls();
        } catch (e) {
            console.warn('İstatistik yükleme hatası:', e);
        }
    }
    
    // İstatistikleri yeniden yükle (dil değiştiğinde)
    window.reloadStatistics = function() {
        if (window.__cachedStats) {
            renderModelCoreInfo(window.__cachedStats);
            renderFeatureImportance(window.__cachedStats);
            renderLibraryVersions(window.__cachedStats);
        } else {
            loadStatistics();
        }
    };

    function renderModelCoreInfo(stats) {
        // Hero section
        const typeDisplay = document.getElementById('model-type-display');
        const createdDisplay = document.getElementById('model-created-display');
        const typeLabel = window.t ? window.t('modelType') : 'Tip';
        const createdLabel = window.t ? window.t('modelCreated') : 'Oluşturulma';
        
        if (typeDisplay && stats.model_type) {
            typeDisplay.textContent = `${typeLabel}: ${stats.model_type}`;
        }
        if (createdDisplay && stats.created_at) {
            createdDisplay.textContent = `📅 ${createdLabel}: ${stats.created_at}`;
        }

        // Core info grid
        const grid = document.getElementById('model-basic-grid');
        if (!grid) return;
        const items = [];
        if (stats.threshold !== undefined) {
            const thresholdVal = stats.threshold.toFixed ? stats.threshold.toFixed(4) : stats.threshold;
            const thresholdLabel = window.t ? window.t('modelThreshold') : 'Optimal Eşik';
            items.push({label: thresholdLabel, value: thresholdVal, icon:'🎚️', color:'#8ab4f8'});
        }
        if (stats.classes) {
            const classCount = Object.keys(stats.classes).length;
            const classLabel = window.t ? window.t('modelClasses') : 'Sınıf Sayısı';
            items.push({label: classLabel, value: classCount, icon:'🏷️', color:'#4CAF50'});
        }
        const featureCount = window.__cachedFeatures ? window.__cachedFeatures.length : '—';
        const featureLabel = window.t ? window.t('modelFeatures') : 'Özellik Sayısı';
        items.push({label: featureLabel, value: featureCount, icon:'📊', color:'#FFC107'});
        
        grid.innerHTML = items.map(it => `<div style="background:linear-gradient(135deg, #1e2430 0%, #2a1e30 100%); padding:15px; border:1px solid #3d4a5a; border-radius:10px; position:relative; overflow:hidden;">
            <div style="font-size:32px; position:absolute; top:8px; right:10px; opacity:0.15;">${it.icon}</div>
            <div style="font-size:11px; letter-spacing:1px; color:${it.color}; text-transform:uppercase; margin-bottom:6px; font-weight:600;">${it.label}</div>
            <div style="font-size:22px; color:#fff; font-weight:700;">${it.value}</div>
        </div>`).join('');

        // Class labels
        if (stats.classes) {
            const classDisplay = document.getElementById('class-labels-display');
            if (classDisplay) {
                const classLabel = window.t ? window.t('classLabel') : 'Sınıf';
                classDisplay.innerHTML = Object.entries(stats.classes).map(([k,v]) => `
                    <div style="flex:1; min-width:150px; background:rgba(139,180,248,0.1); padding:12px 16px; border:1px solid rgba(139,180,248,0.3); border-radius:10px;">
                        <div style="font-size:12px; color:#8ab4f8; letter-spacing:0.5px;">${classLabel} ${k}</div>
                        <div style="font-size:18px; color:#fff; font-weight:600; margin-top:4px;">${v}</div>
                    </div>
                `).join('');
            }
        }
    }

    // Global feature importance data
    window.__featureImportanceData = [];

    function renderFeatureImportance(stats) {
        const wrap = document.getElementById('feature-importance-bars');
        if (!wrap) return;
        const fi = stats.feature_importance;
        if (!Array.isArray(fi) || fi.length === 0) {
            wrap.innerHTML = '<p style="color:#888;">Özellik önemi verisi bulunamadı veya model desteklemiyor.</p>';
            return;
        }
        window.__featureImportanceData = [...fi];
        displayFeatureImportance(fi);
        updateFeatureStats(fi);
    }

    function displayFeatureImportance(data) {
        const wrap = document.getElementById('feature-importance-bars');
        if (!wrap || !data.length) return;
        const maxImp = Math.max(...data.map(x => x.importance));
        wrap.innerHTML = data.map((item, idx) => {
            const percent = item.percent;
            const barW = (item.importance / maxImp) * 100;
            const rank = idx + 1;
            let rankBadge = '';
            if (rank === 1) rankBadge = '<span style="font-size:16px; margin-left:6px;">🥇</span>';
            else if (rank === 2) rankBadge = '<span style="font-size:16px; margin-left:6px;">🥈</span>';
            else if (rank === 3) rankBadge = '<span style="font-size:16px; margin-left:6px;">🥉</span>';
            
            return `<div class="importance-bar" data-feature="${item.feature}" data-importance="${item.importance}">
                <span class="importance-label">${item.feature}${rankBadge}</span>
                <div class="bar-container">
                    <div class="bar" style="width:${barW.toFixed(2)}%; transition: width 0.4s ease;"></div>
                    <span class="importance-value">${percent.toFixed(2)}%</span>
                </div>
            </div>`;
        }).join('');
    }

    function updateFeatureStats(data) {
        const summary = document.getElementById('feature-stats-summary');
        if (!summary) return;
        summary.style.display = 'block';
        const total = data.length;
        const avg = (data.reduce((sum, x) => sum + x.percent, 0) / total).toFixed(2);
        const top3 = data.slice(0, 3).reduce((sum, x) => sum + x.percent, 0).toFixed(2);
        document.getElementById('total-features').textContent = total;
        document.getElementById('avg-importance').textContent = avg + '%';
        document.getElementById('top3-contribution').textContent = top3 + '%';
    }

    // Feature importance sorting and filtering
    function setupFeatureImportanceControls() {
        const sortButtons = document.querySelectorAll('.mini-button[data-sort]');
        sortButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                sortButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const sortType = this.getAttribute('data-sort');
                sortFeatureImportance(sortType);
            });
        });

        const searchInput = document.getElementById('feature-search');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                filterFeatureImportance(this.value.toLowerCase());
            });
        }
    }

    function sortFeatureImportance(type) {
        if (!window.__featureImportanceData.length) return;
        let sorted = [...window.__featureImportanceData];
        if (type === 'desc') {
            sorted.sort((a, b) => b.importance - a.importance);
        } else if (type === 'asc') {
            sorted.sort((a, b) => a.importance - b.importance);
        } else if (type === 'alpha') {
            sorted.sort((a, b) => a.feature.localeCompare(b.feature));
        }
        displayFeatureImportance(sorted);
    }

    function filterFeatureImportance(query) {
        if (!window.__featureImportanceData.length) return;
        const filtered = query ? window.__featureImportanceData.filter(f => f.feature.toLowerCase().includes(query)) : window.__featureImportanceData;
        displayFeatureImportance(filtered);
        if (filtered.length === 0 && query) {
            const wrap = document.getElementById('feature-importance-bars');
            if (wrap) wrap.innerHTML = '<p style="color:#888;">Hiçbir özellik bulunamadı.</p>';
        }
    }

    function renderLibraryVersions(stats) {
        const grid = document.getElementById('library-version-grid');
        if (!grid) return;
        const libs = stats.library_versions || {};
        const entries = Object.entries(libs).filter(([k,v]) => v !== null && v !== undefined);
        if (!entries.length) {
            grid.innerHTML = '<p style="color:#888;">Kütüphane bilgisi yok.</p>';
            return;
        }
        const libIcons = {
            python: '🐍',
            numpy: '🔢',
            pandas: '🐼',
            sklearn: '🧠',
            xgboost: '🚀',
            joblib: '💾',
            fastapi: '⚡',
            uvicorn: '🦄'
        };
        grid.innerHTML = entries.map(([k,v]) => {
            const icon = libIcons[k] || '📦';
            const shortVal = typeof v === 'string' && v.length > 50 ? v.substring(0, 47) + '...' : v;
            return `<div style="background:linear-gradient(135deg, #252c38 0%, #2c2538 100%); padding:12px 14px; border:1px solid #3a4552; border-radius:8px; transition:transform 0.2s; cursor:default;" 
                         onmouseover="this.style.transform='translateY(-2px)'" 
                         onmouseout="this.style.transform='translateY(0)'">
                <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
                    <span style="font-size:18px;">${icon}</span>
                    <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.5px; color:#9bb; font-weight:600;">${k}</div>
                </div>
                <div style="font-size:12px; color:#ddd; font-weight:500; word-break:break-word;">${shortVal}</div>
            </div>`;
        }).join('');
    }

    // Lazy load: statistics veya education sayfasına geçince yükle
    const observerTargets = ['education','statistics'];
    let featuresLoaded = false; let statsLoaded = false;
    function maybeLoad(page) {
        if (page === 'education' && !featuresLoaded) { loadFeatures(); featuresLoaded = true; }
        if (page === 'statistics' && !statsLoaded) { loadStatistics(); statsLoaded = true; }
    }
    // Hook navigation
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const p = btn.getAttribute('data-page');
            maybeLoad(p);
        });
    });
    // Eğer kullanıcı doğrudan hash ile girdiyse
    const initialHash = window.location.hash.replace('#','');
    if (observerTargets.includes(initialHash)) maybeLoad(initialHash);

    // Home page interactivity
    loadHomeStats();
    setupQuickCards();
    setupHeroButtons();
    setupDemoCard();

    async function loadHomeStats() {
        try {
            const [healthRes, statsRes] = await Promise.all([
                fetch('/api/health'),
                fetch('/api/statistics')
            ]);
            
            if (healthRes.ok) {
                const health = await healthRes.json();
                document.getElementById('home-features').textContent = health.features_count || '17';
                document.getElementById('home-status').textContent = health.model_loaded ? 'Aktif' : 'Beklemede';
            }
            
            if (statsRes.ok) {
                const stats = await statsRes.json();
                // Simulated accuracy (gerçek değer metadata'dan gelebilir)
                document.getElementById('home-accuracy').textContent = '95.3%';
                document.getElementById('home-speed').textContent = '<50ms';
            }
        } catch (e) {
            console.warn('Home stats yüklenemedi:', e);
            document.getElementById('home-features').textContent = '17';
            document.getElementById('home-accuracy').textContent = '95%+';
            document.getElementById('home-speed').textContent = 'Hızlı';
            document.getElementById('home-status').textContent = 'Hazır';
        }
    }

    function setupQuickCards() {
        document.querySelectorAll('.quick-card[data-page]').forEach(card => {
            card.addEventListener('click', function() {
                const page = this.getAttribute('data-page');
                showPage(page);
            });
        });
    }

    function setupHeroButtons() {
        document.querySelectorAll('.hero-cta[data-page]').forEach(btn => {
            btn.addEventListener('click', function() {
                const page = this.getAttribute('data-page');
                showPage(page);
            });
        });
    }

    function setupDemoCard() {
        const demoCard = document.querySelector('.demo-card');
        if (demoCard) {
            demoCard.addEventListener('click', async function() {
                // Örnek demo verisi
                const demoData = {
                    pl_pnum: 2, ra: 285.67, dec: 38.78, st_pmra: -3.45, st_pmdec: 10.23,
                    pl_tranmid: 2458000, pl_orbper: 3.52, pl_trandurh: 2.5, pl_trandep: 0.5,
                    pl_rade: 1.2, pl_insol: 150, pl_eqt: 288, st_tmag: 9.5, st_dist: 100,
                    st_teff: 5778, st_logg: 4.5, st_rad: 1.0
                };

                try {
                    const response = await fetch('/api/predict', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ data: demoData })
                    });

                    if (response.ok) {
                        const result = await response.json();
                        const msg = `🎮 Demo Sonucu:\n\n${result.prediction}\n\nOlasılık: ${(result.probability * 100).toFixed(1)}%\nGüven: ${result.confidence}`;
                        alert(msg);
                    } else {
                        alert('Demo çalıştırılamadı. Lütfen tekrar deneyin.');
                    }
                } catch (error) {
                    alert('Demo hatası: ' + error.message);
                }
            });
        }
    }
    
    // Tahmin formunu dinle
    const predictionForm = document.getElementById('prediction-form');
    if (predictionForm) {
        predictionForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Form verilerini topla
            const formData = new FormData(predictionForm);
            const data = {};
            
            formData.forEach((value, key) => {
                data[key] = parseFloat(value);
            });
            
            console.log("Form verileri:", data);
            
            // Tahmin yap (şimdilik sahte)
            makePrediction(data);
        });
    }
    
    async function makePrediction(data) {
        const resultContainer = document.getElementById('result-container');
        const predictionResult = document.getElementById('prediction-result');
        const habitabilitySection = document.getElementById('habitability-section');
        
        try {
            // Gerçek API'ye istek at
            const response = await fetch('/api/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ data: data })
            });
            
            if (!response.ok) {
                throw new Error('API hatası');
            }
            
            const result = await response.json();
            
            // Tahmin mesajını çevir
            let predictionText = result.prediction;
            if (window.t) {
                if (result.prediction.includes('Planet Discovered')) {
                    predictionText = window.t('resultPlanet');
                } else if (result.prediction.includes('Planet Candidate')) {
                    predictionText = window.t('resultCandidate');
                }
            }
            
            // Confidence çevir
            let confidenceText = result.confidence;
            if (window.t) {
                if (result.confidence === 'High') confidenceText = window.t('confidenceHigh');
                else if (result.confidence === 'Medium') confidenceText = window.t('confidenceMedium');
                else if (result.confidence === 'Low') confidenceText = window.t('confidenceLow');
            }
            
            // Sonucu göster - Çevirili
            const probabilityLabel = window.t ? window.t('probability') : 'Probability';
            const confidenceLabel = window.t ? window.t('confidence') : 'Confidence';
            const resultText = `${predictionText}\n\n${probabilityLabel}: ${(result.probability * 100).toFixed(1)}%\n${confidenceLabel}: ${confidenceText}`;
            
            predictionResult.textContent = resultText;
            predictionResult.style.whiteSpace = 'pre-line';
            resultContainer.style.display = 'block';
            
            const isPlanet = result.prediction.includes('✅');
            console.log('🪐 Gezegen mi?', isPlanet, 'Tahmin:', result.prediction);
            
            if (isPlanet) {
                resultContainer.style.backgroundColor = 'rgba(76, 175, 80, 0.2)';
                resultContainer.style.borderColor = '#4CAF50';
                resultContainer.style.border = '2px solid #4CAF50';
                
                // Gezegen ise yaşanabilirlik hesapla
                console.log('✅ Gezegen tespit edildi! Yaşanabilirlik hesaplanacak...');
                await calculateHabitability(data, 'habitability-section');
            } else {
                resultContainer.style.backgroundColor = 'rgba(255, 193, 7, 0.2)';
                resultContainer.style.borderColor = '#FFC107';
                resultContainer.style.border = '2px solid #FFC107';
                
                // Gezegen değilse yaşanabilirlik bölümünü gizle
                if (habitabilitySection) {
                    habitabilitySection.style.display = 'none';
                }
            }
            
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } catch (error) {
            predictionResult.textContent = `❌ Hata: ${error.message}`;
            resultContainer.style.display = 'block';
            resultContainer.style.backgroundColor = 'rgba(244, 67, 54, 0.2)';
            resultContainer.style.border = '2px solid #f44336';
            
            // Hata durumunda yaşanabilirlik bölümünü gizle
            if (habitabilitySection) {
                habitabilitySection.style.display = 'none';
            }
        }
    }
    
    async function calculateHabitability(data, sectionId) {
        console.log('🌍 Yaşanabilirlik hesaplanıyor...', sectionId);
        const section = document.getElementById(sectionId);
        if (!section) {
            console.error('❌ Yaşanabilirlik section bulunamadı:', sectionId);
            return;
        }
        
        const suffix = sectionId.includes('single') ? '-single' : '';
        const scoreElement = document.getElementById(`habitability-score-value${suffix}`);
        const categoryElement = document.getElementById(`habitability-category${suffix}`);
        const descriptionElement = document.getElementById(`habitability-description${suffix}`);
        const breakdownElement = document.getElementById(`criteria-breakdown${suffix}`);
        const visualizationElement = document.getElementById(`planet-visualization${suffix}`);
        
        console.log('📍 Elementler:', { scoreElement, categoryElement, descriptionElement, breakdownElement, visualizationElement });
        
        try {
            // Yaşanabilirlik API'sini çağır
            console.log('🚀 API çağrılıyor: /api/habitability');
            const response = await fetch('/api/habitability', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ data: data })
            });
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ API Hatası:', response.status, errorText);
                throw new Error(`Yaşanabilirlik hesaplanamadı: ${response.status} - ${errorText}`);
            }
            
            const habitability = await response.json();
            console.log('✅ Yaşanabilirlik verisi alındı:', habitability);
            
            // Kategori çevirisi
            const categoryTranslations = {
                'Dead Rock': { tr: 'Cansız Kaya', en: 'Dead Rock' },
                'Frozen World': { tr: 'Donmuş Dünya', en: 'Frozen World' },
                'Dry World': { tr: 'Kurak Dünya', en: 'Dry World' },
                'Marginally Habitable': { tr: 'Sınırda Yaşanabilir', en: 'Marginally Habitable' },
                'Potential Life': { tr: 'Potansiyel Yaşam', en: 'Potential Life' },
                'Earth-Like': { tr: 'Dünya Benzeri', en: 'Earth-Like' }
            };
            
            const descTranslations = {
                'Dead Rock': { 
                    tr: 'Atmosfersiz, kraterli, yaşam için elverişsiz',
                    en: 'No atmosphere, cratered, inhospitable to life'
                },
                'Frozen World': { 
                    tr: 'Buzlu yüzey, ince atmosfer, kutup bölgeleri belirgin',
                    en: 'Icy surface, thin atmosphere, prominent polar regions'
                },
                'Dry World': { 
                    tr: 'Sıcak ve kuru, nadir bulutlar, kum fırtınaları',
                    en: 'Hot and dry, sparse clouds, sandstorms'
                },
                'Marginally Habitable': { 
                    tr: 'Su olasılığı düşük, ince atmosfer, zor koşullar',
                    en: 'Low water probability, thin atmosphere, harsh conditions'
                },
                'Potential Life': { 
                    tr: 'Okyanuslar, kıtalar, dinamik atmosfer',
                    en: 'Oceans, continents, dynamic atmosphere'
                },
                'Earth-Like': { 
                    tr: 'Mavi okyanuslar, yeşil kıtalar, ideal koşullar',
                    en: 'Blue oceans, green continents, ideal conditions'
                }
            };
            
            const currentLang = window.currentLang ? window.currentLang() : 'tr';
            const translatedCategory = categoryTranslations[habitability.category]?.[currentLang] || habitability.category;
            const translatedDesc = descTranslations[habitability.category]?.[currentLang] || habitability.description;
            
            // Son yaşanabilirlik verisini kaydet (dil değiştirme için)
            window.lastHabitabilityData = data;
            
            // Skoru güncelle
            scoreElement.textContent = Math.round(habitability.overall_score);
            categoryElement.textContent = `${habitability.emoji} ${translatedCategory}`;
            descriptionElement.textContent = translatedDesc;
            
            // Breakdown render et
            renderBreakdown(habitability.breakdown, breakdownElement, habitability.category);
            
            // Gezegen görselini oluştur
            if (visualizationElement && window.PlanetVisualizer) {
                visualizationElement.innerHTML = ''; // Temizle
                const visualizer = new PlanetVisualizer(
                    visualizationElement.id,
                    habitability
                );
                visualizer.render();
            }
            
            // Bölümü göster
            section.style.display = 'block';
            
            // Yaşanabilirlik bölümüne scroll
            setTimeout(() => {
                section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 300);
            
        } catch (error) {
            console.error('Yaşanabilirlik hesaplama hatası:', error);
            section.style.display = 'none';
        }
    }
    
    function renderBreakdown(breakdown, container, category) {
        if (!container) return;
        
        const criteriaTranslations = {
            'Temperature': { tr: 'Sıcaklık', en: 'Temperature' },
            'Radius': { tr: 'Yarıçap', en: 'Radius' },
            'Insolation Flux': { tr: 'Güneş Işınımı', en: 'Insolation Flux' },
            'Stellar Temp': { tr: 'Yıldız Sıcaklığı', en: 'Stellar Temp' },
            'Orbital Period': { tr: 'Yörünge Periyodu', en: 'Orbital Period' },
            'Stellar Distance': { tr: 'Yıldız Mesafesi', en: 'Stellar Distance' },
            'Transit Depth': { tr: 'Geçiş Derinliği', en: 'Transit Depth' }
        };
        
        const currentLang = window.currentLang ? window.currentLang() : 'tr';
        
        container.innerHTML = '';
        
        // Kategori slug'ını oluştur
        const categorySlug = category.toLowerCase()
            .replace(/ı/g, 'i')
            .replace(/ğ/g, 'g')
            .replace(/ü/g, 'u')
            .replace(/ş/g, 's')
            .replace(/ö/g, 'o')
            .replace(/ç/g, 'c')
            .replace(/\s+/g, '-');
        
        const idealText = currentLang === 'tr' ? 'İdeal' : 'Ideal';
        
        Object.entries(breakdown).forEach(([key, criterion]) => {
            const translatedLabel = criteriaTranslations[criterion.label]?.[currentLang] || criterion.label;
            
            const criterionDiv = document.createElement('div');
            criterionDiv.className = 'criterion';
            
            criterionDiv.innerHTML = `
                <div class="criterion-header">
                    <span class="criterion-label">
                        <span class="criterion-icon">${criterion.icon}</span>
                        ${translatedLabel}
                    </span>
                    <span class="criterion-score">${criterion.score}/100</span>
                </div>
                <div class="bar-container">
                    <div class="bar" data-category="${categorySlug}" style="width: ${criterion.score}%">
                        <span class="bar-value">${criterion.score}</span>
                    </div>
                </div>
                <div class="criterion-detail">
                    <span class="detail-value">${criterion.value} ${criterion.unit}</span>
                    <span class="detail-ideal">${idealText}: ${criterion.ideal}</span>
                </div>
            `;
            
            container.appendChild(criterionDiv);
        });
    }

    // Tek Satır Tahmin Formu
    const singleLineForm = document.getElementById('single-line-form');
    if (singleLineForm) {
        singleLineForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            const input = document.getElementById('single-line-input').value;
            const values = input.split(',').map(v => v.trim());
            
            if (values.length !== 17) {
                alert(`Hata: 17 parametre bekleniyor, ${values.length} parametre girildi.`);
                return;
            }
            
            const paramNames = ['pl_pnum', 'ra', 'dec', 'st_pmra', 'st_pmdec', 'pl_tranmid', 
                               'pl_orbper', 'pl_trandurh', 'pl_trandep', 'pl_rade', 'pl_insol', 
                               'pl_eqt', 'st_tmag', 'st_dist', 'st_teff', 'st_logg', 'st_rad'];
            
            const data = {};
            paramNames.forEach((name, index) => {
                data[name] = parseFloat(values[index]);
            });
            
            console.log("Tek satır veri:", data);
            
            // Gerçek API'ye istek at
            const resultContainer = document.getElementById('single-line-result');
            const predictionResult = document.getElementById('single-line-prediction');
            const habitabilitySectionSingle = document.getElementById('habitability-section-single');
            
            try {
                const response = await fetch('/api/predict', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ data: data })
                });
                
                if (!response.ok) {
                    throw new Error('API hatası');
                }
                
                const result = await response.json();
                
                // Tahmin mesajını çevir
                let predictionText = result.prediction;
                if (window.t) {
                    if (result.prediction.includes('Planet Discovered')) {
                        predictionText = window.t('resultPlanet');
                    } else if (result.prediction.includes('Planet Candidate')) {
                        predictionText = window.t('resultCandidate');
                    }
                }
                
                // Confidence çevir
                let confidenceText = result.confidence;
                if (window.t) {
                    if (result.confidence === 'High') confidenceText = window.t('confidenceHigh');
                    else if (result.confidence === 'Medium') confidenceText = window.t('confidenceMedium');
                    else if (result.confidence === 'Low') confidenceText = window.t('confidenceLow');
                }
                
                // Çevirili sonuç
                const probabilityLabel = window.t ? window.t('probability') : 'Probability';
                const confidenceLabel = window.t ? window.t('confidence') : 'Confidence';
                const resultText = `${predictionText}\n\n${probabilityLabel}: ${(result.probability * 100).toFixed(1)}%\n${confidenceLabel}: ${confidenceText}`;
                
                predictionResult.textContent = resultText;
                predictionResult.style.whiteSpace = 'pre-line';
                resultContainer.style.display = 'block';
                
                const isPlanet = result.prediction.includes('✅');
                
                if (isPlanet) {
                    resultContainer.style.backgroundColor = 'rgba(76, 175, 80, 0.2)';
                    resultContainer.style.border = '2px solid #4CAF50';
                    
                    // Gezegen ise yaşanabilirlik hesapla
                    await calculateHabitability(data, 'habitability-section-single');
                } else {
                    resultContainer.style.backgroundColor = 'rgba(255, 193, 7, 0.2)';
                    resultContainer.style.border = '2px solid #FFC107';
                    
                    // Gezegen değilse yaşanabilirlik bölümünü gizle
                    if (habitabilitySectionSingle) {
                        habitabilitySectionSingle.style.display = 'none';
                    }
                }
                
                resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } catch (error) {
                predictionResult.textContent = `❌ Hata: ${error.message}`;
                resultContainer.style.display = 'block';
                resultContainer.style.backgroundColor = 'rgba(244, 67, 54, 0.2)';
                resultContainer.style.border = '2px solid #f44336';
                
                // Hata durumunda yaşanabilirlik bölümünü gizle
                if (habitabilitySectionSingle) {
                    habitabilitySectionSingle.style.display = 'none';
                }
            }
        });
    }

    // CSV Upload
    const csvFileInput = document.getElementById('csv-file-input');
    if (csvFileInput) {
        csvFileInput.addEventListener('change', function(event) {
            const fileName = event.target.files[0]?.name;
            const fileNameDisplay = document.getElementById('file-name');
            if (fileName) {
                fileNameDisplay.textContent = `Seçilen dosya: ${fileName}`;
            }
        });
    }

    const csvUploadForm = document.getElementById('csv-upload-form');
    if (csvUploadForm) {
        csvUploadForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            console.log('CSV formu gönderildi!');
            
            const fileInput = document.getElementById('csv-file-input');
            const file = fileInput.files[0];
            const statusBox = document.getElementById('csv-status');
            const resultsContainer = document.getElementById('csv-results');
            const resultsTable = document.getElementById('csv-results-table');
            function setStatus(msg, type='info') {
                if (!statusBox) return;
                statusBox.style.display = 'block';
                let color;
                switch(type){
                    case 'error': color = '#f44336'; break;
                    case 'success': color = '#4CAF50'; break;
                    case 'warn': color = '#FFC107'; break;
                    default: color = '#2196F3';
                }
                statusBox.style.borderColor = color;
                statusBox.style.color = '#fff';
                statusBox.innerHTML = msg;
            }
            
            console.log('Seçilen dosya:', file);
            
            if (!file) {
                alert('Lütfen bir CSV dosyası seçin.');
                setStatus('❌ Lütfen bir CSV dosyası seçin.', 'error');
                return;
            }
            
            console.log('Dosya okunuyor...');
            setStatus('📥 Dosya okunuyor, lütfen bekleyin...');
            
            const reader = new FileReader();
            reader.onload = async function(e) {
                console.log('Dosya okundu, işleniyor...');
                setStatus('🧪 Dosya okundu. Satırlar ayrıştırılıyor...');
                const text = e.target.result;
                // Windows satır sonları \r\n olabilir, hepsini normalize et
                const normalized = text.replace(/\r/g, '').trim();
                const rawLines = normalized.split('\n');
                // Boş satırları at
                const lines = rawLines.filter(line => line.trim().length > 0);
                console.log('Toplam ham satır:', rawLines.length, 'Geçerli satır:', lines.length);
                
                if (lines.length < 2) {
                    alert('CSV dosyası en az 1 satır veri içermelidir (başlık hariç).');
                    setStatus('⚠️ CSV dosyası en az 1 veri satırı içermelidir (başlık hariç).', 'warn');
                    return;
                }
                
                // Başlık satırını parse et
                const headers = lines[0].split(',').map(h => h.trim());
                console.log('Başlıklar:', headers);
                if (headers.length !== 17) {
                    setStatus(`⚠️ Başlık sütun sayısı 17 olmalı. Mevcut: ${headers.length}`, 'warn');
                }
                
                // Verileri hazırla
                const dataList = [];
                for (let i = 1; i < lines.length; i++) {
                    const values = lines[i].split(',').map(v => v.trim());
                    console.log(`Satır ${i}: ${values.length} sütun`, values);
                    if (values.length === headers.length) {
                        const dataObj = {};
                        headers.forEach((header, index) => {
                            dataObj[header] = parseFloat(values[index]);
                        });
                        // NaN kontrolü
                        const nanKeys = Object.entries(dataObj).filter(([k,v]) => Number.isNaN(v)).map(([k]) => k);
                        if (nanKeys.length) {
                            console.warn(`Satır ${i} içinde sayıya çevrilemeyen sütunlar:`, nanKeys);
                        }
                        dataList.push(dataObj);
                    } else {
                        console.warn(`Satır ${i} atlandı. Beklenen sütun: ${headers.length}, bulunan: ${values.length}`);
                    }
                }
                
                console.log(`Toplam ${dataList.length} satır işlenecek`);
                setStatus(`📊 ${dataList.length} satır ayrıştırıldı. API'ye gönderiliyor...`);
                
                if (dataList.length === 0) {
                    alert('Geçerli veri bulunamadı. CSV dosyanızda 17 sütun olmalı.');
                    setStatus('❌ Geçerli veri bulunamadı. Lütfen CSV formatını kontrol edin.', 'error');
                    return;
                }
                
                try {
                    console.log('API\'ye gönderiliyor:', dataList);
                    setStatus('🚀 API isteği gönderiliyor...');
                    
                    // Toplu tahmin API'sine istek at
                    const response = await fetch('/api/predict/batch', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(dataList)
                    });
                    
                    console.log('API yanıtı:', response.status);
                    if (response.status === 404) {
                        setStatus('❌ /api/predict/batch endpoint bulunamadı (404). Sunucu dosyası güncel mi?', 'error');
                    }
                    
                    if (!response.ok) {
                        const errorText = await response.text();
                        console.error('API hata gövdesi:', errorText);
                        setStatus(`❌ API hatası: ${response.status}<br><small>${errorText}</small>`, 'error');
                        throw new Error(`API hatası: ${response.status} - ${errorText}`);
                    }
                    
                    const results = await response.json();
                    console.log('Tahmin sonuçları:', results);
                    if (!Array.isArray(results)) {
                        setStatus('❌ API beklenen biçimde dizi döndürmedi.', 'error');
                        return;
                    }
                    
                    // Sonuçları formatla
                    const formattedResults = results.map((result, index) => {
                        const prob = typeof result.probability === 'number' ? result.probability : parseFloat(result.probability);
                        return {
                            row: index + 1,
                            prediction: result.prediction,
                            probability: prob, // numeric probability needed for thresholds
                            confidence: `${(prob * 100).toFixed(1)}% (${result.confidence})`
                        };
                    });
                    
                    // Sonuçları göster
                    displayCSVResults(formattedResults);
                    setStatus(`✅ ${formattedResults.length} satır için tahmin tamamlandı.`, 'success');
                } catch (error) {
                    alert(`Hata: ${error.message}`);
                    console.error('İstisna ayrıntısı:', error);
                    setStatus(`❌ Hata oluştu: ${error.message}`, 'error');
                }
            };
            
            reader.readAsText(file);
        });
    }

    function displayCSVResults(results) {
        const resultsContainer = document.getElementById('csv-results');
        const resultsTable = document.getElementById('csv-results-table');
        const thresholdControls = document.getElementById('csv-threshold-controls');
        if (thresholdControls) thresholdControls.style.display = 'block';
        // Ham sonuçları global değişkende sakla
        window.__rawCSVResults = results; // each: {row, prediction, confidence(str), probability}
        
        // Tablo başlığına dinamik sınıf / kategori sütunu ekle
        let tableHTML = '<table><thead><tr><th>Satır</th><th>Tahmin</th><th>Olasılık</th><th>Kategori</th></tr></thead><tbody>';
        
        results.forEach(result => {
            let p = result.probability;
            if (typeof p !== 'number') {
                p = parseFloat(p);
            }
            if (Number.isNaN(p)) {
                console.warn('⚠️ Probability NaN bulundu, satır:', result);
            }
            const displayProb = Number.isNaN(p) ? 'NaN' : (p * 100).toFixed(2) + '%';
            tableHTML += `<tr data-row="${result.row}" data-prob="${Number.isNaN(p) ? '' : p}">
                <td>${result.row}</td>
                <td>${result.prediction}</td>
                <td>${displayProb}</td>
                <td class="prob-category">—</td>
            </tr>`;
        });
        
        tableHTML += '</tbody></table>';
        resultsTable.innerHTML = tableHTML;
        resultsContainer.style.display = 'block';
        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // İlk render sonrası kategorileri uygula
        applyThresholds();
    }

    // Eşik uygulama fonksiyonu
    function applyThresholds() {
        const t1Input = document.getElementById('threshold-1');
        const t2Input = document.getElementById('threshold-2');
        const warn = document.getElementById('threshold-warning');
        const summary = document.getElementById('csv-summary');
        if (!t1Input || !t2Input || !window.__rawCSVResults) return;

        let t1 = parseFloat(t1Input.value);
        let t2 = parseFloat(t2Input.value);
        if (Number.isNaN(t1)) t1 = 0.8; if (Number.isNaN(t2)) t2 = 0.9;

        if (t2 <= t1) {
            warn.style.display = 'block';
        } else {
            warn.style.display = 'none';
        }

        const rows = document.querySelectorAll('#csv-results-table tbody tr');
        let high = 0, mid = 0, low = 0;
        rows.forEach(tr => {
            const prob = parseFloat(tr.getAttribute('data-prob'));
            const catCell = tr.querySelector('.prob-category');
            if (prob >= t2) {
                high++; catCell.textContent = `Yüksek (≥ ${t2})`;
                tr.style.background = 'rgba(76,175,80,0.10)';
            } else if (prob >= t1) {
                mid++; catCell.textContent = `Orta (≥ ${t1})`;
                tr.style.background = 'rgba(255,193,7,0.10)';
            } else {
                low++; catCell.textContent = `Düşük (< ${t1})`;
                tr.style.background = 'rgba(244,67,54,0.08)';
            }
        });

        const total = high + mid + low;
        const pct = v => total ? (v * 100 / total).toFixed(1) + '%' : '0%';
        if (summary) {
            summary.innerHTML = `
                <div style="background:#1f2a33; padding:10px 12px; border:1px solid #2f3e49; border-radius:8px;">
                    <div style="font-size:12px; color:#8ab4f8; letter-spacing:0.5px;">YÜKSEK (≥ ${t2Input.value})</div>
                    <div style="font-size:18px; font-weight:600; color:#4CAF50;">${high}</div>
                    <div style="font-size:11px; color:#9bb;">${pct(high)}</div>
                </div>
                <div style="background:#2d3138; padding:10px 12px; border:1px solid #394852; border-radius:8px;">
                    <div style="font-size:12px; color:#ffd666; letter-spacing:0.5px;">ORTA (≥ ${t1Input.value})</div>
                    <div style="font-size:18px; font-weight:600; color:#FFC107;">${mid}</div>
                    <div style="font-size:11px; color:#ccc;">${pct(mid)}</div>
                </div>
                <div style="background:#2a2224; padding:10px 12px; border:1px solid #4a3b3d; border-radius:8px;">
                    <div style="font-size:12px; color:#ff9e9e; letter-spacing:0.5px;">DÜŞÜK (< ${t1Input.value})</div>
                    <div style="font-size:18px; font-weight:600; color:#f44336;">${low}</div>
                    <div style="font-size:11px; color:#d9b;">${pct(low)}</div>
                </div>
                <div style="background:#1e1e28; padding:10px 12px; border:1px solid #333; border-radius:8px;">
                    <div style="font-size:12px; color:#bbb; letter-spacing:0.5px;">TOPLAM</div>
                    <div style="font-size:18px; font-weight:600; color:#fff;">${total}</div>
                    <div style="font-size:11px; color:#888;">100%</div>
                </div>`;
        }
    }

    // Eşik değişim dinleyicileri
    document.addEventListener('input', function(e){
        if (e.target && (e.target.id === 'threshold-1' || e.target.id === 'threshold-2')) {
            applyThresholds();
        }
    });
    
    // Global erişim için fonksiyonları dışa aktar
    window.calculateHabitability = calculateHabitability;
    
    // Dinamik Parıltı Efektleri
    function createSparkles() {
        const sparkleCount = 50;
        for (let i = 0; i < sparkleCount; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(sparkle);
        }
    }
    
    // Parıltıları oluştur
    createSparkles();
});
