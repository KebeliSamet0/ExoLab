// PlanetVisualizer: skor -> basit gezegen illüstrasyonu (not: olabildiğince hafif)

class PlanetVisualizer {
    constructor(containerId, habitabilityData) {
        this.container = document.getElementById(containerId);
        this.score = habitabilityData.overall_score;
        this.category = habitabilityData.category;
        this.emoji = habitabilityData.emoji;
        this.breakdown = habitabilityData.breakdown;
        this.svg = null;
        this.animationIds = [];
    }

    // ana giriş
    render() {
        if (!this.container) {
            console.error('Container bulunamadı!');
            return;
        }

    // temizle
        this.container.innerHTML = '';
        
    // svg
        this.createSVG();
        
    // kategori seçimi
        if (this.score < 20) {
            this.renderDeadRock();
        } else if (this.score < 40) {
            // not: temp eşiği
            const temp = this.breakdown.temperature.value;
            if (temp < 273) {
                this.renderFrozen();
            } else {
                this.renderDry();
            }
        } else if (this.score < 60) {
            this.renderMarginal();
        } else if (this.score < 80) {
            this.renderPotential();
        } else {
            this.renderEarthLike();
        }
        
    // ekle
        this.container.appendChild(this.svg);
    }

    // temel svg
    createSVG() {
        const ns = 'http://www.w3.org/2000/svg';
        this.svg = document.createElementNS(ns, 'svg');
        this.svg.setAttribute('width', '320');
        this.svg.setAttribute('height', '320');
        this.svg.setAttribute('viewBox', '0 0 320 320');
        this.svg.classList.add('planet-svg');
        
    // defs
        const defs = document.createElementNS(ns, 'defs');
        this.svg.appendChild(defs);
        
    // glow
        const glowFilter = this.createGlowFilter();
        defs.appendChild(glowFilter);
    }

    // glow filtresi
    createGlowFilter() {
        const ns = 'http://www.w3.org/2000/svg';
        const filter = document.createElementNS(ns, 'filter');
        filter.setAttribute('id', 'glow');
        
        const feGaussianBlur = document.createElementNS(ns, 'feGaussianBlur');
        feGaussianBlur.setAttribute('stdDeviation', '4');
        feGaussianBlur.setAttribute('result', 'coloredBlur');
        
        const feMerge = document.createElementNS(ns, 'feMerge');
        const feMergeNode1 = document.createElementNS(ns, 'feMergeNode');
        feMergeNode1.setAttribute('in', 'coloredBlur');
        const feMergeNode2 = document.createElementNS(ns, 'feMergeNode');
        feMergeNode2.setAttribute('in', 'SourceGraphic');
        
        feMerge.appendChild(feMergeNode1);
        feMerge.appendChild(feMergeNode2);
        filter.appendChild(feGaussianBlur);
        filter.appendChild(feMerge);
        
        return filter;
    }

    // radial gradient
    createRadialGradient(id, colors) {
        const ns = 'http://www.w3.org/2000/svg';
        const gradient = document.createElementNS(ns, 'radialGradient');
        gradient.setAttribute('id', id);
        gradient.setAttribute('cx', '35%');
        gradient.setAttribute('cy', '35%');
        
        colors.forEach((color, index) => {
            const stop = document.createElementNS(ns, 'stop');
            stop.setAttribute('offset', `${(index / (colors.length - 1)) * 100}%`);
            stop.setAttribute('stop-color', color.color);
            stop.setAttribute('stop-opacity', color.opacity || 1);
            gradient.appendChild(stop);
        });
        
        this.svg.querySelector('defs').appendChild(gradient);
        return gradient;
    }

    // küre
    drawPlanetSphere(gradientId, className = '') {
        const ns = 'http://www.w3.org/2000/svg';
        const circle = document.createElementNS(ns, 'circle');
        circle.setAttribute('cx', '160');
        circle.setAttribute('cy', '160');
        circle.setAttribute('r', '120');
        circle.setAttribute('fill', `url(#${gradientId})`);
        if (className) circle.classList.add(className);
        this.svg.appendChild(circle);
        return circle;
    }

    // atmosfer
    addAtmosphere(color, opacity, thickness = 10) {
        const ns = 'http://www.w3.org/2000/svg';
        const atmo = document.createElementNS(ns, 'circle');
        atmo.setAttribute('cx', '160');
        atmo.setAttribute('cy', '160');
        atmo.setAttribute('r', 120 + thickness);
        atmo.setAttribute('fill', 'none');
        atmo.setAttribute('stroke', color);
        atmo.setAttribute('stroke-width', thickness);
        atmo.setAttribute('stroke-opacity', opacity);
        atmo.setAttribute('filter', 'url(#glow)');
        atmo.classList.add('atmosphere');
        this.svg.appendChild(atmo);
    }

    // rotation
    addRotation(element, duration = '60s') {
        const animateTransform = document.createElementNS('http://www.w3.org/2000/svg', 'animateTransform');
        animateTransform.setAttribute('attributeName', 'transform');
        animateTransform.setAttribute('type', 'rotate');
        animateTransform.setAttribute('from', '0 160 160');
        animateTransform.setAttribute('to', '360 160 160');
        animateTransform.setAttribute('dur', duration);
        animateTransform.setAttribute('repeatCount', 'indefinite');
        element.appendChild(animateTransform);
    }

    // --- kategori render ---
    // dead rock
    renderDeadRock() {
    // gri kahve
        this.createRadialGradient('deadRockGrad', [
            { color: '#9e9e9e', opacity: 1 },
            { color: '#6d4c41', opacity: 1 },
            { color: '#3e2723', opacity: 1 }
        ]);
        
        const planet = this.drawPlanetSphere('deadRockGrad', 'planet-dead-rock');
        
    // kraterler
        this.addCraters();
        
    // yavaş
        this.addRotation(planet, '120s');
    }

    // frozen
    renderFrozen() {
    // buz tonları
        this.createRadialGradient('frozenGrad', [
            { color: '#e3f2fd', opacity: 1 },
            { color: '#90caf9', opacity: 1 },
            { color: '#42a5f5', opacity: 1 },
            { color: '#1e88e5', opacity: 1 }
        ]);
        
        const planet = this.drawPlanetSphere('frozenGrad', 'planet-frozen');
        
    // buz kapakları
        this.addIceCaps();
        
    // ince atm
        this.addAtmosphere('#b3e5fc', 0.3, 8);
        
    // orta hız
        this.addRotation(planet, '80s');
    }

    // dry
    renderDry() {
    // sıcak tonlar
        this.createRadialGradient('dryGrad', [
            { color: '#ffccbc', opacity: 1 },
            { color: '#ff8a65', opacity: 1 },
            { color: '#d84315', opacity: 1 },
            { color: '#8b4513', opacity: 1 }
        ]);
        
        const planet = this.drawPlanetSphere('dryGrad', 'planet-dry');
        
    // az bulut
        this.addSparseClouds();
        
    // ince atm
        this.addAtmosphere('#ff9e80', 0.25, 8);
        
    // hızlı
        this.addRotation(planet, '50s');
    }

    // marginal
    renderMarginal() {
    // karışık toprak
        this.createRadialGradient('marginalGrad', [
            { color: '#d7ccc8', opacity: 1 },
            { color: '#8d6e63', opacity: 1 },
            { color: '#6d4c41', opacity: 1 },
            { color: '#4e342e', opacity: 1 }
        ]);
        
        const planet = this.drawPlanetSphere('marginalGrad', 'planet-marginal');
        
    // küçük su
        this.addSmallWaterPatches();
        
    // yamalı bulut
        this.addPatchyClouds();
        
    // orta atm
        this.addAtmosphere('#a1887f', 0.4, 12);
        
    // orta hız
        this.addRotation(planet, '70s');
    }

    // potential
    renderPotential() {
    // mavi yeşil
        this.createRadialGradient('potentialGrad', [
            { color: '#b3e5fc', opacity: 1 },
            { color: '#4fc3f7', opacity: 1 },
            { color: '#0288d1', opacity: 1 },
            { color: '#01579b', opacity: 1 }
        ]);
        
        const planet = this.drawPlanetSphere('potentialGrad', 'planet-potential');
        
    // kıta
        this.addContinents();
        
    // bulut dyn
        this.addDynamicClouds();
        
    // kalın atm
        this.addAtmosphere('#81d4fa', 0.5, 15);
        
    // normal
        this.addRotation(planet, '60s');
    }

    // earth-like
    renderEarthLike() {
    // okyanus
        this.createRadialGradient('earthGrad', [
            { color: '#e3f2fd', opacity: 1 },
            { color: '#64b5f6', opacity: 1 },
            { color: '#1e88e5', opacity: 1 },
            { color: '#0d47a1', opacity: 1 }
        ]);
        
        const planet = this.drawPlanetSphere('earthGrad', 'planet-earth');
        
    // kıtalar
        this.addRealisticContinents();
        
    // full cloud
        this.addFullDynamicClouds();
        
    // parlak atm
        this.addAtmosphere('#42a5f5', 0.6, 18);
        
    // şehir ışığı eşiği
        if (this.score >= 95) {
            this.addCityLights();
        }
        
    // dünya hızı
        this.addRotation(planet, '60s');
    }

    // helper çizimler

    addCraters() {
        const ns = 'http://www.w3.org/2000/svg';
        const craterPositions = [
            { cx: 100, cy: 120, r: 15 },
            { cx: 200, cy: 140, r: 10 },
            { cx: 140, cy: 200, r: 8 },
            { cx: 180, cy: 100, r: 12 },
            { cx: 220, cy: 180, r: 7 }
        ];
        
        craterPositions.forEach(pos => {
            const crater = document.createElementNS(ns, 'circle');
            crater.setAttribute('cx', pos.cx);
            crater.setAttribute('cy', pos.cy);
            crater.setAttribute('r', pos.r);
            crater.setAttribute('fill', '#5d4037');
            crater.setAttribute('opacity', '0.6');
            this.svg.appendChild(crater);
        });
    }

    addIceCaps() {
        const ns = 'http://www.w3.org/2000/svg';
        
    // kuzey
        const northCap = document.createElementNS(ns, 'ellipse');
        northCap.setAttribute('cx', '160');
        northCap.setAttribute('cy', '70');
        northCap.setAttribute('rx', '50');
        northCap.setAttribute('ry', '25');
        northCap.setAttribute('fill', '#ffffff');
        northCap.setAttribute('opacity', '0.9');
        this.svg.appendChild(northCap);
        
    // güney
        const southCap = document.createElementNS(ns, 'ellipse');
        southCap.setAttribute('cx', '160');
        southCap.setAttribute('cy', '250');
        southCap.setAttribute('rx', '45');
        southCap.setAttribute('ry', '20');
        southCap.setAttribute('fill', '#ffffff');
        southCap.setAttribute('opacity', '0.9');
        this.svg.appendChild(southCap);
    }

    addSparseClouds() {
        const ns = 'http://www.w3.org/2000/svg';
        const cloudPositions = [
            { cx: 120, cy: 100, rx: 30, ry: 12 },
            { cx: 200, cy: 180, rx: 25, ry: 10 }
        ];
        
        cloudPositions.forEach(pos => {
            const cloud = document.createElementNS(ns, 'ellipse');
            cloud.setAttribute('cx', pos.cx);
            cloud.setAttribute('cy', pos.cy);
            cloud.setAttribute('rx', pos.rx);
            cloud.setAttribute('ry', pos.ry);
            cloud.setAttribute('fill', '#ffffff');
            cloud.setAttribute('opacity', '0.4');
            this.svg.appendChild(cloud);
        });
    }

    addSmallWaterPatches() {
        const ns = 'http://www.w3.org/2000/svg';
        const waterPatches = [
            { cx: 100, cy: 160, r: 20 },
            { cx: 200, cy: 140, r: 15 }
        ];
        
        waterPatches.forEach(pos => {
            const water = document.createElementNS(ns, 'circle');
            water.setAttribute('cx', pos.cx);
            water.setAttribute('cy', pos.cy);
            water.setAttribute('r', pos.r);
            water.setAttribute('fill', '#0288d1');
            water.setAttribute('opacity', '0.7');
            this.svg.appendChild(water);
        });
    }

    addPatchyClouds() {
        const ns = 'http://www.w3.org/2000/svg';
        const cloudGroup = document.createElementNS(ns, 'g');
        cloudGroup.classList.add('clouds-patchy');
        
        const cloudPositions = [
            { cx: 110, cy: 100, rx: 35, ry: 15 },
            { cx: 190, cy: 150, rx: 40, ry: 18 },
            { cx: 140, cy: 220, rx: 30, ry: 12 }
        ];
        
        cloudPositions.forEach(pos => {
            const cloud = document.createElementNS(ns, 'ellipse');
            cloud.setAttribute('cx', pos.cx);
            cloud.setAttribute('cy', pos.cy);
            cloud.setAttribute('rx', pos.rx);
            cloud.setAttribute('ry', pos.ry);
            cloud.setAttribute('fill', '#ffffff');
            cloud.setAttribute('opacity', '0.5');
            cloudGroup.appendChild(cloud);
        });
        
        this.svg.appendChild(cloudGroup);
        this.addRotation(cloudGroup, '100s');
    }

    addContinents() {
        const ns = 'http://www.w3.org/2000/svg';
        
    // basit kıtalar
        const continent1 = document.createElementNS(ns, 'ellipse');
        continent1.setAttribute('cx', '120');
        continent1.setAttribute('cy', '140');
        continent1.setAttribute('rx', '40');
        continent1.setAttribute('ry', '50');
        continent1.setAttribute('fill', '#66bb6a');
        continent1.setAttribute('opacity', '0.8');
        this.svg.appendChild(continent1);
        
        const continent2 = document.createElementNS(ns, 'ellipse');
        continent2.setAttribute('cx', '200');
        continent2.setAttribute('cy', '180');
        continent2.setAttribute('rx', '35');
        continent2.setAttribute('ry', '40');
        continent2.setAttribute('fill', '#7cb342');
        continent2.setAttribute('opacity', '0.8');
        this.svg.appendChild(continent2);
    }

    addDynamicClouds() {
        const ns = 'http://www.w3.org/2000/svg';
        const cloudGroup = document.createElementNS(ns, 'g');
        cloudGroup.classList.add('clouds-dynamic');
        
        const cloudPositions = [
            { cx: 100, cy: 90, rx: 40, ry: 18 },
            { cx: 180, cy: 130, rx: 50, ry: 22 },
            { cx: 140, cy: 200, rx: 45, ry: 20 },
            { cx: 220, cy: 170, rx: 35, ry: 16 }
        ];
        
        cloudPositions.forEach(pos => {
            const cloud = document.createElementNS(ns, 'ellipse');
            cloud.setAttribute('cx', pos.cx);
            cloud.setAttribute('cy', pos.cy);
            cloud.setAttribute('rx', pos.rx);
            cloud.setAttribute('ry', pos.ry);
            cloud.setAttribute('fill', '#ffffff');
            cloud.setAttribute('opacity', '0.6');
            cloudGroup.appendChild(cloud);
        });
        
        this.svg.appendChild(cloudGroup);
        this.addRotation(cloudGroup, '80s');
    }

    addRealisticContinents() {
        const ns = 'http://www.w3.org/2000/svg';
        
    // detaylı kıtalar
        const continentGroup = document.createElementNS(ns, 'g');
        continentGroup.classList.add('continents');
        
    // k1
        const cont1 = document.createElementNS(ns, 'path');
        cont1.setAttribute('d', 'M 100,120 Q 110,100 130,105 T 150,120 Q 160,140 140,150 T 100,140 Z');
        cont1.setAttribute('fill', '#43a047');
        cont1.setAttribute('opacity', '0.9');
        continentGroup.appendChild(cont1);
        
    // k2
        const cont2 = document.createElementNS(ns, 'ellipse');
        cont2.setAttribute('cx', '200');
        cont2.setAttribute('cy', '170');
        cont2.setAttribute('rx', '40');
        cont2.setAttribute('ry', '45');
        cont2.setAttribute('fill', '#66bb6a');
        cont2.setAttribute('opacity', '0.9');
        continentGroup.appendChild(cont2);
        
    // k3
        const cont3 = document.createElementNS(ns, 'circle');
        cont3.setAttribute('cx', '180');
        cont3.setAttribute('cy', '240');
        cont3.setAttribute('r', '18');
        cont3.setAttribute('fill', '#7cb342');
        cont3.setAttribute('opacity', '0.9');
        continentGroup.appendChild(cont3);
        
        this.svg.appendChild(continentGroup);
    }

    addFullDynamicClouds() {
        const ns = 'http://www.w3.org/2000/svg';
        const cloudGroup = document.createElementNS(ns, 'g');
        cloudGroup.classList.add('clouds-full');
        
    // daha fazla bulut
        const cloudPositions = [
            { cx: 90, cy: 80, rx: 45, ry: 20 },
            { cx: 170, cy: 110, rx: 55, ry: 25 },
            { cx: 220, cy: 150, rx: 40, ry: 18 },
            { cx: 130, cy: 190, rx: 50, ry: 22 },
            { cx: 200, cy: 230, rx: 38, ry: 17 },
            { cx: 110, cy: 240, rx: 42, ry: 19 }
        ];
        
        cloudPositions.forEach(pos => {
            const cloud = document.createElementNS(ns, 'ellipse');
            cloud.setAttribute('cx', pos.cx);
            cloud.setAttribute('cy', pos.cy);
            cloud.setAttribute('rx', pos.rx);
            cloud.setAttribute('ry', pos.ry);
            cloud.setAttribute('fill', '#ffffff');
            cloud.setAttribute('opacity', '0.7');
            cloudGroup.appendChild(cloud);
        });
        
        this.svg.appendChild(cloudGroup);
        this.addRotation(cloudGroup, '70s');
    }

    addCityLights() {
        const ns = 'http://www.w3.org/2000/svg';
        const lightsGroup = document.createElementNS(ns, 'g');
        lightsGroup.classList.add('city-lights');
        
    // ışık noktaları
        const lightPositions = [
            { cx: 200, cy: 140, r: 2 },
            { cx: 210, cy: 155, r: 1.5 },
            { cx: 195, cy: 165, r: 2 },
            { cx: 220, cy: 170, r: 1.5 },
            { cx: 205, cy: 180, r: 2 },
            { cx: 215, cy: 195, r: 1.5 }
        ];
        
        lightPositions.forEach(pos => {
            const light = document.createElementNS(ns, 'circle');
            light.setAttribute('cx', pos.cx);
            light.setAttribute('cy', pos.cy);
            light.setAttribute('r', pos.r);
            light.setAttribute('fill', '#ffeb3b');
            light.setAttribute('filter', 'url(#glow)');
            
            // flicker
            const animate = document.createElementNS(ns, 'animate');
            animate.setAttribute('attributeName', 'opacity');
            animate.setAttribute('values', '0.6;1;0.6');
            animate.setAttribute('dur', `${Math.random() * 2 + 1}s`);
            animate.setAttribute('repeatCount', 'indefinite');
            light.appendChild(animate);
            
            lightsGroup.appendChild(light);
        });
        
        this.svg.appendChild(lightsGroup);
    }

    // destroy
    destroy() {
        this.animationIds.forEach(id => cancelAnimationFrame(id));
        this.animationIds = [];
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
}

// Global scope'a ekle
window.PlanetVisualizer = PlanetVisualizer;
