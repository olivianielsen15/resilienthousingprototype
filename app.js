// Global Home Designer - Interactive Application
// Affordable housing design tool for different regions, climates, and cultures

// ============================================================
// DATA: Region, Climate, and Culture Information
// ============================================================

const regionData = {
    'africa': {
        name: 'Africa',
        recommendedClimates: ['tropical', 'arid', 'mediterranean'],
        recommendedMaterials: ['earth', 'bamboo', 'stone'],
        costMultiplier: 0.6,
        description: 'Diverse continent with rich building traditions'
    },
    'asia': {
        name: 'Asia',
        recommendedClimates: ['tropical', 'monsoon', 'continental', 'temperate'],
        recommendedMaterials: ['bamboo', 'timber', 'earth'],
        costMultiplier: 0.7,
        description: 'Ancient building wisdom meets modern needs'
    },
    'europe': {
        name: 'Europe',
        recommendedClimates: ['temperate', 'continental', 'mediterranean'],
        recommendedMaterials: ['stone', 'timber', 'concrete'],
        costMultiplier: 1.2,
        description: 'Traditional craftsmanship and modern efficiency'
    },
    'north-america': {
        name: 'North America',
        recommendedClimates: ['temperate', 'continental', 'arid'],
        recommendedMaterials: ['timber', 'concrete', 'recycled'],
        costMultiplier: 1.0,
        description: 'Innovation in sustainable building'
    },
    'south-america': {
        name: 'South America',
        recommendedClimates: ['tropical', 'temperate', 'arid'],
        recommendedMaterials: ['earth', 'bamboo', 'timber'],
        costMultiplier: 0.65,
        description: 'Rich indigenous building heritage'
    },
    'oceania': {
        name: 'Oceania',
        recommendedClimates: ['tropical', 'temperate', 'arid'],
        recommendedMaterials: ['timber', 'bamboo', 'recycled'],
        costMultiplier: 1.1,
        description: 'Island-adapted sustainable solutions'
    },
    'middle-east': {
        name: 'Middle East',
        recommendedClimates: ['arid', 'mediterranean'],
        recommendedMaterials: ['earth', 'stone', 'concrete'],
        costMultiplier: 0.8,
        description: 'Ancient desert wisdom for modern living'
    },
    'southeast-asia': {
        name: 'Southeast Asia',
        recommendedClimates: ['tropical', 'monsoon'],
        recommendedMaterials: ['bamboo', 'timber', 'earth'],
        costMultiplier: 0.55,
        description: 'Elevated homes adapted to tropical life'
    }
};

const climateData = {
    'tropical': {
        name: 'Tropical',
        tips: [
            'Elevate floors to allow air circulation and flood protection',
            'Use wide overhanging roofs for rain and sun protection',
            'Maximize cross-ventilation with strategic window placement',
            'Use light-colored roofing to reflect heat',
            'Include covered outdoor living spaces'
        ],
        recommendedFeatures: ['natural-ventilation', 'veranda', 'rainwater', 'green-roof'],
        baseCostMultiplier: 0.9
    },
    'arid': {
        name: 'Arid/Desert',
        tips: [
            'Use thick walls with high thermal mass to regulate temperature',
            'Small windows on west-facing walls, larger on north',
            'Light exterior colors to reflect solar radiation',
            'Include inner courtyards for natural cooling',
            'Use earth or adobe construction for natural insulation'
        ],
        recommendedFeatures: ['thermal-mass', 'courtyard', 'solar', 'rainwater'],
        baseCostMultiplier: 0.85
    },
    'temperate': {
        name: 'Temperate',
        tips: [
            'Balance between heating and cooling needs',
            'Good insulation is key for energy efficiency',
            'South-facing windows maximize winter solar gain',
            'Deciduous trees provide summer shade, winter sun',
            'Consider seasonal changes in design'
        ],
        recommendedFeatures: ['solar', 'thermal-mass', 'green-roof', 'natural-ventilation'],
        baseCostMultiplier: 1.0
    },
    'continental': {
        name: 'Continental',
        tips: [
            'Prioritize insulation for extreme temperature swings',
            'Compact building shape minimizes heat loss',
            'Triple-glazed windows for harsh winters',
            'Include mud room or airlock entry',
            'Steep roofs prevent snow accumulation'
        ],
        recommendedFeatures: ['thermal-mass', 'solar', 'green-roof'],
        baseCostMultiplier: 1.15
    },
    'mediterranean': {
        name: 'Mediterranean',
        tips: [
            'White-washed walls reflect intense summer sun',
            'Thick stone or earth walls for thermal mass',
            'Shaded outdoor living spaces are essential',
            'Use pergolas with climbing plants for natural cooling',
            'Tile flooring stays cool in summer'
        ],
        recommendedFeatures: ['courtyard', 'veranda', 'natural-ventilation', 'solar'],
        baseCostMultiplier: 0.95
    },
    'monsoon': {
        name: 'Monsoon',
        tips: [
            'Steep roof pitch for rapid water drainage',
            'Elevate building above flood levels',
            'Water-resistant materials for lower portions',
            'Large covered verandas for rainy season living',
            'Rainwater harvesting maximizes seasonal abundance'
        ],
        recommendedFeatures: ['rainwater', 'veranda', 'natural-ventilation', 'green-roof'],
        baseCostMultiplier: 0.9
    }
};

const cultureData = {
    'modern-minimal': {
        name: 'Modern Minimal',
        description: 'Clean lines, open spaces, functional design',
        costMultiplier: 1.1
    },
    'traditional': {
        name: 'Traditional',
        description: 'Time-tested local building methods and aesthetics',
        costMultiplier: 0.9
    },
    'eco-fusion': {
        name: 'Eco-Fusion',
        description: 'Blending modern sustainability with traditional wisdom',
        costMultiplier: 1.0
    },
    'indigenous': {
        name: 'Indigenous',
        description: 'Honoring ancestral building knowledge and materials',
        costMultiplier: 0.8
    },
    'colonial': {
        name: 'Colonial',
        description: 'Adapted historical styles with modern updates',
        costMultiplier: 1.05
    },
    'contemporary': {
        name: 'Contemporary',
        description: 'Current architectural trends and innovations',
        costMultiplier: 1.15
    }
};

const sizeData = {
    'small': {
        name: 'Small',
        area: '40-60 m²',
        baseCost: 3000,
        multiplier: 1.0
    },
    'medium': {
        name: 'Medium',
        area: '60-100 m²',
        baseCost: 5000,
        multiplier: 1.5
    },
    'large': {
        name: 'Large',
        area: '100-150 m²',
        baseCost: 8000,
        multiplier: 2.2
    }
};

const materialData = {
    'earth': {
        name: 'Earth/Adobe',
        costMultiplier: 0.7,
        description: 'Sustainable, excellent thermal mass'
    },
    'bamboo': {
        name: 'Bamboo',
        costMultiplier: 0.6,
        description: 'Fast-growing, flexible, strong'
    },
    'timber': {
        name: 'Timber',
        costMultiplier: 0.9,
        description: 'Traditional, renewable, warm'
    },
    'recycled': {
        name: 'Recycled Materials',
        costMultiplier: 0.5,
        description: 'Eco-friendly, unique character'
    },
    'concrete': {
        name: 'Concrete Block',
        costMultiplier: 1.0,
        description: 'Durable, widely available'
    },
    'stone': {
        name: 'Local Stone',
        costMultiplier: 1.1,
        description: 'Timeless, excellent insulation'
    }
};

const featureData = {
    'solar': { name: 'Solar Panels', cost: 800 },
    'rainwater': { name: 'Rainwater Harvest', cost: 400 },
    'natural-ventilation': { name: 'Natural Ventilation', cost: 200 },
    'green-roof': { name: 'Green Roof', cost: 600 },
    'thermal-mass': { name: 'Thermal Mass', cost: 300 },
    'composting': { name: 'Composting Toilet', cost: 350 },
    'veranda': { name: 'Covered Veranda', cost: 500 },
    'courtyard': { name: 'Inner Courtyard', cost: 700 }
};

// Gallery inspiration data
const galleryItems = [
    {
        title: 'Earthbag Dome - Kenya',
        description: 'Affordable and earthquake-resistant dome construction using sandbags filled with local earth.',
        tags: ['Africa', 'Arid', 'Earth'],
        gradient: 'linear-gradient(135deg, #D7CCC8 0%, #A1887F 100%)'
    },
    {
        title: 'Bamboo Elevated Home - Philippines',
        description: 'Traditional bahay kubo inspired design elevated for flood protection and ventilation.',
        tags: ['Southeast Asia', 'Tropical', 'Bamboo'],
        gradient: 'linear-gradient(135deg, #A5D6A7 0%, #66BB6A 100%)'
    },
    {
        title: 'Adobe Courtyard House - Morocco',
        description: 'Classic riad-style home with central courtyard for natural cooling in desert climate.',
        tags: ['Middle East', 'Arid', 'Earth'],
        gradient: 'linear-gradient(135deg, #FFCC80 0%, #FF8F00 100%)'
    },
    {
        title: 'Recycled Container Home - Chile',
        description: 'Modern shipping container conversion with excellent insulation and solar integration.',
        tags: ['South America', 'Temperate', 'Recycled'],
        gradient: 'linear-gradient(135deg, #90CAF9 0%, #1976D2 100%)'
    },
    {
        title: 'Timber Frame Cabin - Canada',
        description: 'Energy-efficient timber frame construction designed for harsh continental winters.',
        tags: ['North America', 'Continental', 'Timber'],
        gradient: 'linear-gradient(135deg, #8D6E63 0%, #5D4037 100%)'
    },
    {
        title: 'Stone Cottage - Portugal',
        description: 'Restored traditional stone construction with modern amenities and solar panels.',
        tags: ['Europe', 'Mediterranean', 'Stone'],
        gradient: 'linear-gradient(135deg, #BDBDBD 0%, #757575 100%)'
    },
    {
        title: 'Floating Bamboo House - Vietnam',
        description: 'Ingenious floating design for monsoon flood zones using sustainable bamboo.',
        tags: ['Southeast Asia', 'Monsoon', 'Bamboo'],
        gradient: 'linear-gradient(135deg, #4DB6AC 0%, #00897B 100%)'
    },
    {
        title: 'Rammed Earth Villa - Australia',
        description: 'Contemporary rammed earth construction with passive solar design for outback living.',
        tags: ['Oceania', 'Arid', 'Earth'],
        gradient: 'linear-gradient(135deg, #FFAB91 0%, #FF5722 100%)'
    }
];

// ============================================================
// STATE: Current Design Configuration
// ============================================================

let currentDesign = {
    region: null,
    climate: null,
    culture: null,
    size: 'small',
    material: 'earth',
    features: []
};

// ============================================================
// INITIALIZATION
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    initializeGallery();
    updatePreview();
    updateCostEstimate();
});

function initializeEventListeners() {
    // Region buttons
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.addEventListener('click', () => selectRegion(btn.dataset.region));
    });

    // Climate buttons
    document.querySelectorAll('.climate-btn').forEach(btn => {
        btn.addEventListener('click', () => selectClimate(btn.dataset.climate));
    });

    // Culture buttons
    document.querySelectorAll('.culture-btn').forEach(btn => {
        btn.addEventListener('click', () => selectCulture(btn.dataset.culture));
    });

    // Size options
    document.querySelectorAll('input[name="size"]').forEach(input => {
        input.addEventListener('change', () => selectSize(input.value));
    });

    // Material options
    document.querySelectorAll('input[name="material"]').forEach(input => {
        input.addEventListener('change', () => selectMaterial(input.value));
    });

    // Feature checkboxes
    document.querySelectorAll('input[name="feature"]').forEach(input => {
        input.addEventListener('change', () => toggleFeature(input.value, input.checked));
    });

    // Action buttons
    document.getElementById('randomize').addEventListener('click', randomizeDesign);
    document.getElementById('save-design').addEventListener('click', saveDesign);
    document.getElementById('share-design').addEventListener('click', shareDesign);
    document.getElementById('download-pdf').addEventListener('click', downloadPDF);
}

function initializeGallery() {
    const galleryGrid = document.getElementById('gallery-grid');

    galleryItems.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <div class="gallery-image" style="background: ${item.gradient}"></div>
            <div class="gallery-info">
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="gallery-tags">
                    ${item.tags.map(tag => `<span class="gallery-tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        galleryItem.addEventListener('click', () => loadGalleryDesign(item));
        galleryGrid.appendChild(galleryItem);
    });
}

// ============================================================
// SELECTION HANDLERS
// ============================================================

function selectRegion(region) {
    currentDesign.region = region;

    // Update UI
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.region === region);
    });

    // Update summary
    document.getElementById('summary-region').textContent = regionData[region].name;

    // Highlight recommended climates
    const recommended = regionData[region].recommendedClimates;
    document.querySelectorAll('.climate-btn').forEach(btn => {
        if (recommended.includes(btn.dataset.climate)) {
            btn.style.boxShadow = '0 0 0 2px var(--secondary)';
        } else {
            btn.style.boxShadow = 'none';
        }
    });

    updatePreview();
    updateCostEstimate();
}

function selectClimate(climate) {
    currentDesign.climate = climate;

    // Update UI
    document.querySelectorAll('.climate-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.climate === climate);
    });

    // Update summary
    document.getElementById('summary-climate').textContent = climateData[climate].name;

    // Update climate tips
    updateClimateTips(climate);

    // Highlight recommended features
    const recommended = climateData[climate].recommendedFeatures;
    document.querySelectorAll('.feature-checkbox').forEach(checkbox => {
        const input = checkbox.querySelector('input');
        const card = checkbox.querySelector('.feature-card');
        if (recommended.includes(input.value)) {
            card.style.boxShadow = '0 0 0 2px var(--secondary)';
        } else {
            card.style.boxShadow = 'none';
        }
    });

    updatePreview();
    updateCostEstimate();
}

function selectCulture(culture) {
    currentDesign.culture = culture;

    // Update UI
    document.querySelectorAll('.culture-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.culture === culture);
    });

    // Update summary
    document.getElementById('summary-culture').textContent = cultureData[culture].name;

    updatePreview();
    updateCostEstimate();
}

function selectSize(size) {
    currentDesign.size = size;

    // Update summary
    document.getElementById('summary-size').textContent = sizeData[size].name + ' (' + sizeData[size].area + ')';

    updatePreview();
    updateCostEstimate();
}

function selectMaterial(material) {
    currentDesign.material = material;

    // Update summary
    document.getElementById('summary-material').textContent = materialData[material].name;

    updatePreview();
    updateCostEstimate();
}

function toggleFeature(feature, enabled) {
    if (enabled) {
        if (!currentDesign.features.includes(feature)) {
            currentDesign.features.push(feature);
        }
    } else {
        currentDesign.features = currentDesign.features.filter(f => f !== feature);
    }

    // Update summary
    if (currentDesign.features.length === 0) {
        document.getElementById('summary-features').textContent = 'None selected';
    } else {
        const featureNames = currentDesign.features.map(f => featureData[f].name);
        document.getElementById('summary-features').textContent = featureNames.join(', ');
    }

    updatePreview();
    updateCostEstimate();
}

// ============================================================
// UPDATE FUNCTIONS
// ============================================================

function updateClimateTips(climate) {
    const tipsList = document.getElementById('tips-list');
    const tips = climateData[climate].tips;

    tipsList.innerHTML = tips.map(tip => `<li>${tip}</li>`).join('');
}

function updatePreview() {
    // Update sky based on climate
    const photoSky = document.getElementById('photo-sky');
    if (photoSky) {
        photoSky.className = 'photo-sky';
        if (currentDesign.climate) {
            photoSky.classList.add(currentDesign.climate);
        }
    }

    // Update ground based on climate
    const photoGround = document.getElementById('photo-ground');
    if (photoGround) {
        photoGround.className = 'photo-ground';
        if (currentDesign.climate) {
            photoGround.classList.add(currentDesign.climate);
        }
    }

    // Update house size
    const photoHouse = document.getElementById('photo-house');
    if (photoHouse) {
        photoHouse.className = 'photo-house';
        photoHouse.classList.add(currentDesign.size);
    }

    // Update wall material
    const buildingWalls = document.getElementById('building-walls');
    if (buildingWalls) {
        buildingWalls.className = 'building-walls';
        buildingWalls.classList.add(currentDesign.material);
    }

    // Update roof material
    const buildingRoof = document.getElementById('building-roof');
    if (buildingRoof) {
        buildingRoof.className = 'building-roof';
        buildingRoof.classList.add(currentDesign.material);
    }

    // Update vegetation based on climate
    const photoVegetation = document.getElementById('photo-vegetation');
    if (photoVegetation) {
        photoVegetation.className = 'photo-vegetation';
        if (currentDesign.climate) {
            photoVegetation.classList.add(currentDesign.climate);
        }
        if (currentDesign.climate === 'arid') {
            photoVegetation.style.opacity = '0.4';
        } else if (currentDesign.climate === 'tropical' || currentDesign.climate === 'monsoon') {
            photoVegetation.style.opacity = '1';
        } else {
            photoVegetation.style.opacity = '0.85';
        }
    }

    // Update photo filter based on climate
    const photoFilter = document.getElementById('photo-filter');
    if (photoFilter) {
        photoFilter.className = 'photo-filter';
        if (currentDesign.climate) {
            photoFilter.classList.add(currentDesign.climate);
        }
    }

    // Update features
    updateHouseFeatures();
}

function updateHouseFeatures() {
    const featuresContainer = document.getElementById('building-features');
    if (!featuresContainer) return;

    // Clear existing features
    featuresContainer.innerHTML = '';

    // Add solar panels
    if (currentDesign.features.includes('solar')) {
        const solar = document.createElement('div');
        solar.className = 'feature-solar';
        solar.style.cssText = `
            position: absolute;
            top: -50px;
            right: 15px;
            width: 55px;
            height: 32px;
            background: linear-gradient(135deg, #1565C0 0%, #1976D2 50%, #2196F3 100%);
            border: 2px solid #0D47A1;
            border-radius: 2px;
            transform: skewY(-15deg);
            box-shadow: 0 3px 8px rgba(0,0,0,0.3);
        `;
        const grid = document.createElement('div');
        grid.style.cssText = `
            position: absolute;
            inset: 3px;
            background:
                repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(13,71,161,0.5) 10px, rgba(13,71,161,0.5) 11px),
                repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(13,71,161,0.5) 8px, rgba(13,71,161,0.5) 9px);
        `;
        const shine = document.createElement('div');
        shine.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 50%;
            height: 50%;
            background: linear-gradient(135deg, rgba(255,255,255,0.35) 0%, transparent 100%);
        `;
        solar.appendChild(grid);
        solar.appendChild(shine);
        featuresContainer.appendChild(solar);
    }

    // Add green roof
    if (currentDesign.features.includes('green-roof')) {
        const greenRoof = document.createElement('div');
        greenRoof.style.cssText = `
            position: absolute;
            top: -52px;
            left: 25px;
            right: 25px;
            height: 18px;
            background: linear-gradient(90deg, #4CAF50 0%, #66BB6A 30%, #81C784 50%, #66BB6A 70%, #4CAF50 100%);
            border-radius: 12px 12px 0 0;
            box-shadow: inset 0 -4px 8px rgba(0,0,0,0.2);
        `;
        const bush1 = document.createElement('div');
        bush1.style.cssText = `
            position: absolute;
            top: -6px;
            left: 15%;
            width: 18%;
            height: 14px;
            background: radial-gradient(ellipse, #81C784 0%, #4CAF50 100%);
            border-radius: 50%;
        `;
        const bush2 = document.createElement('div');
        bush2.style.cssText = `
            position: absolute;
            top: -9px;
            right: 20%;
            width: 22%;
            height: 17px;
            background: radial-gradient(ellipse, #A5D6A7 0%, #66BB6A 100%);
            border-radius: 50%;
        `;
        greenRoof.appendChild(bush1);
        greenRoof.appendChild(bush2);
        featuresContainer.appendChild(greenRoof);
    }

    // Add veranda
    if (currentDesign.features.includes('veranda')) {
        const veranda = document.createElement('div');
        veranda.style.cssText = `
            position: absolute;
            bottom: 14px;
            left: -25px;
            right: -25px;
            height: 35px;
            background: linear-gradient(180deg, rgba(141,110,99,0.95) 0%, rgba(109,76,65,0.95) 100%);
            border-radius: 0 0 5px 5px;
            box-shadow: 0 3px 6px rgba(0,0,0,0.2);
        `;
        const verandaRoof = document.createElement('div');
        verandaRoof.style.cssText = `
            position: absolute;
            top: -22px;
            left: 0;
            right: 0;
            height: 22px;
            background: linear-gradient(180deg, #8D6E63 0%, #795548 100%);
            clip-path: polygon(0% 100%, 50% 0%, 100% 100%);
        `;
        veranda.appendChild(verandaRoof);
        featuresContainer.appendChild(veranda);
    }

    // Add rainwater collection
    if (currentDesign.features.includes('rainwater')) {
        const rainwater = document.createElement('div');
        rainwater.style.cssText = `
            position: absolute;
            bottom: 18px;
            right: -35px;
            width: 22px;
            height: 38px;
            background: linear-gradient(180deg, #42A5F5 0%, #1E88E5 50%, #1565C0 100%);
            border-radius: 3px 3px 10px 10px;
            border: 2px solid #0D47A1;
            box-shadow: 3px 3px 8px rgba(0,0,0,0.25);
        `;
        const waterLevel = document.createElement('div');
        waterLevel.style.cssText = `
            position: absolute;
            top: 5px;
            left: 4px;
            right: 4px;
            height: 10px;
            background: linear-gradient(180deg, #64B5F6 0%, #42A5F5 100%);
            border-radius: 2px;
        `;
        const pipe = document.createElement('div');
        pipe.style.cssText = `
            position: absolute;
            top: -15px;
            left: 50%;
            transform: translateX(-50%);
            width: 6px;
            height: 18px;
            background: linear-gradient(90deg, #757575 0%, #9E9E9E 50%, #757575 100%);
            border-radius: 2px;
        `;
        rainwater.appendChild(waterLevel);
        rainwater.appendChild(pipe);
        featuresContainer.appendChild(rainwater);
    }

    // Add courtyard indicator (shown as garden area)
    if (currentDesign.features.includes('courtyard')) {
        const courtyard = document.createElement('div');
        courtyard.style.cssText = `
            position: absolute;
            bottom: -8px;
            left: 50%;
            transform: translateX(-50%);
            width: 70px;
            height: 14px;
            background: radial-gradient(ellipse, #66BB6A 0%, #4CAF50 60%, #388E3C 100%);
            border-radius: 50%;
            box-shadow: inset 0 -3px 6px rgba(0,0,0,0.2);
        `;
        const flower1 = document.createElement('div');
        flower1.style.cssText = `
            position: absolute;
            top: -4px;
            left: 20%;
            width: 8px;
            height: 8px;
            background: radial-gradient(circle, #FF8A80 0%, #F44336 100%);
            border-radius: 50%;
        `;
        const flower2 = document.createElement('div');
        flower2.style.cssText = `
            position: absolute;
            top: -3px;
            right: 25%;
            width: 7px;
            height: 7px;
            background: radial-gradient(circle, #FFE082 0%, #FFC107 100%);
            border-radius: 50%;
        `;
        courtyard.appendChild(flower1);
        courtyard.appendChild(flower2);
        featuresContainer.appendChild(courtyard);
    }

    // Add thermal mass indicator
    if (currentDesign.features.includes('thermal-mass')) {
        const thermalLeft = document.createElement('div');
        thermalLeft.style.cssText = `
            position: absolute;
            bottom: 14px;
            left: -10px;
            width: 12px;
            height: 78px;
            background: linear-gradient(90deg, #8D6E63 0%, #A1887F 100%);
            border-radius: 3px 0 0 3px;
            box-shadow: -3px 0 6px rgba(0,0,0,0.2);
        `;
        const thermalRight = document.createElement('div');
        thermalRight.style.cssText = `
            position: absolute;
            bottom: 14px;
            right: -10px;
            width: 12px;
            height: 78px;
            background: linear-gradient(90deg, #A1887F 0%, #8D6E63 100%);
            border-radius: 0 3px 3px 0;
            box-shadow: 3px 0 6px rgba(0,0,0,0.2);
        `;
        featuresContainer.appendChild(thermalLeft);
        featuresContainer.appendChild(thermalRight);
    }

    // Add natural ventilation (vents near roof)
    if (currentDesign.features.includes('natural-ventilation')) {
        const ventLeft = document.createElement('div');
        ventLeft.style.cssText = `
            position: absolute;
            bottom: 75px;
            left: 8px;
            width: 25px;
            height: 10px;
            background: repeating-linear-gradient(
                90deg,
                #5D4037 0px,
                #5D4037 3px,
                #37474F 3px,
                #37474F 5px
            );
            border-radius: 2px;
            box-shadow: inset 0 1px 2px rgba(0,0,0,0.3);
        `;
        const ventRight = document.createElement('div');
        ventRight.style.cssText = `
            position: absolute;
            bottom: 75px;
            right: 8px;
            width: 25px;
            height: 10px;
            background: repeating-linear-gradient(
                90deg,
                #5D4037 0px,
                #5D4037 3px,
                #37474F 3px,
                #37474F 5px
            );
            border-radius: 2px;
            box-shadow: inset 0 1px 2px rgba(0,0,0,0.3);
        `;
        featuresContainer.appendChild(ventLeft);
        featuresContainer.appendChild(ventRight);
    }

    // Add composting indicator
    if (currentDesign.features.includes('composting')) {
        const composting = document.createElement('div');
        composting.style.cssText = `
            position: absolute;
            bottom: 18px;
            left: -40px;
            width: 20px;
            height: 25px;
            background: linear-gradient(180deg, #6D4C41 0%, #5D4037 100%);
            border-radius: 4px;
            box-shadow: 3px 3px 6px rgba(0,0,0,0.25);
        `;
        const lid = document.createElement('div');
        lid.style.cssText = `
            position: absolute;
            top: -4px;
            left: -3px;
            right: -3px;
            height: 7px;
            background: linear-gradient(180deg, #8D6E63 0%, #6D4C41 100%);
            border-radius: 3px;
        `;
        const handle = document.createElement('div');
        handle.style.cssText = `
            position: absolute;
            top: -7px;
            left: 50%;
            transform: translateX(-50%);
            width: 8px;
            height: 4px;
            background: #5D4037;
            border-radius: 2px;
        `;
        composting.appendChild(lid);
        composting.appendChild(handle);
        featuresContainer.appendChild(composting);
    }
}

function updateCostEstimate() {
    // Base cost from size
    let baseCost = sizeData[currentDesign.size].baseCost;

    // Apply material multiplier
    baseCost *= materialData[currentDesign.material].costMultiplier;

    // Apply region multiplier if selected
    if (currentDesign.region) {
        baseCost *= regionData[currentDesign.region].costMultiplier;
    }

    // Apply climate multiplier if selected
    if (currentDesign.climate) {
        baseCost *= climateData[currentDesign.climate].baseCostMultiplier;
    }

    // Apply culture multiplier if selected
    if (currentDesign.culture) {
        baseCost *= cultureData[currentDesign.culture].costMultiplier;
    }

    // Calculate features cost
    let featuresCost = 0;
    currentDesign.features.forEach(feature => {
        featuresCost += featureData[feature].cost;
    });

    // Apply region multiplier to features
    if (currentDesign.region) {
        featuresCost *= regionData[currentDesign.region].costMultiplier;
    }

    // Calculate total
    const totalLow = Math.round(baseCost + featuresCost);
    const totalHigh = Math.round((baseCost + featuresCost) * 1.5);

    // Update display
    document.getElementById('cost-low').textContent = '$' + totalLow.toLocaleString();
    document.getElementById('cost-high').textContent = '$' + totalHigh.toLocaleString();

    // Update breakdown
    document.getElementById('cost-base').textContent = '$' + Math.round(baseCost * 0.6).toLocaleString();
    document.getElementById('cost-materials').textContent = '$' + Math.round(baseCost * 0.4).toLocaleString();
    document.getElementById('cost-features').textContent = '$' + Math.round(featuresCost).toLocaleString();
}

// ============================================================
// ACTION FUNCTIONS
// ============================================================

function randomizeDesign() {
    // Random region
    const regions = Object.keys(regionData);
    const randomRegion = regions[Math.floor(Math.random() * regions.length)];
    selectRegion(randomRegion);
    document.querySelector(`[data-region="${randomRegion}"]`).click();

    // Random climate from region recommendations
    const recommendedClimates = regionData[randomRegion].recommendedClimates;
    const randomClimate = recommendedClimates[Math.floor(Math.random() * recommendedClimates.length)];
    selectClimate(randomClimate);
    document.querySelector(`[data-climate="${randomClimate}"]`).click();

    // Random culture
    const cultures = Object.keys(cultureData);
    const randomCulture = cultures[Math.floor(Math.random() * cultures.length)];
    selectCulture(randomCulture);
    document.querySelector(`[data-culture="${randomCulture}"]`).click();

    // Random size
    const sizes = Object.keys(sizeData);
    const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
    document.querySelector(`input[name="size"][value="${randomSize}"]`).click();

    // Random material from region recommendations
    const recommendedMaterials = regionData[randomRegion].recommendedMaterials;
    const randomMaterial = recommendedMaterials[Math.floor(Math.random() * recommendedMaterials.length)];
    document.querySelector(`input[name="material"][value="${randomMaterial}"]`).click();

    // Random features (2-4 features)
    const allFeatures = Object.keys(featureData);
    const numFeatures = 2 + Math.floor(Math.random() * 3);
    const shuffled = allFeatures.sort(() => 0.5 - Math.random());
    const selectedFeatures = shuffled.slice(0, numFeatures);

    // Clear all features first
    document.querySelectorAll('input[name="feature"]').forEach(input => {
        input.checked = false;
    });
    currentDesign.features = [];

    // Select random features
    selectedFeatures.forEach(feature => {
        const input = document.querySelector(`input[name="feature"][value="${feature}"]`);
        if (input) {
            input.checked = true;
            toggleFeature(feature, true);
        }
    });

    showToast('Random design generated!');
}

function saveDesign() {
    const designJSON = JSON.stringify(currentDesign, null, 2);
    const blob = new Blob([designJSON], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-home-design.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Design saved to file!');
}

function shareDesign() {
    // Create shareable URL with design parameters
    const params = new URLSearchParams();
    if (currentDesign.region) params.set('r', currentDesign.region);
    if (currentDesign.climate) params.set('c', currentDesign.climate);
    if (currentDesign.culture) params.set('cu', currentDesign.culture);
    params.set('s', currentDesign.size);
    params.set('m', currentDesign.material);
    if (currentDesign.features.length > 0) {
        params.set('f', currentDesign.features.join(','));
    }

    const shareURL = window.location.origin + window.location.pathname + '?' + params.toString();

    // Copy to clipboard
    navigator.clipboard.writeText(shareURL).then(() => {
        showToast('Share link copied to clipboard!');
    }).catch(() => {
        showToast('Could not copy link');
    });
}

function downloadPDF() {
    // Generate a printable summary
    const summary = `
GLOBAL HOME DESIGNER - Your Custom Home Design
===============================================

CONFIGURATION:
- Region: ${currentDesign.region ? regionData[currentDesign.region].name : 'Not selected'}
- Climate: ${currentDesign.climate ? climateData[currentDesign.climate].name : 'Not selected'}
- Cultural Style: ${currentDesign.culture ? cultureData[currentDesign.culture].name : 'Not selected'}
- Size: ${sizeData[currentDesign.size].name} (${sizeData[currentDesign.size].area})
- Primary Material: ${materialData[currentDesign.material].name}
- Features: ${currentDesign.features.length > 0 ? currentDesign.features.map(f => featureData[f].name).join(', ') : 'None'}

COST ESTIMATE:
${document.getElementById('cost-low').textContent} - ${document.getElementById('cost-high').textContent}

${currentDesign.climate ? `
CLIMATE TIPS FOR ${climateData[currentDesign.climate].name.toUpperCase()}:
${climateData[currentDesign.climate].tips.map((tip, i) => `${i + 1}. ${tip}`).join('\n')}
` : ''}

---
Generated by GlobalHomeDesigner
Making affordable housing accessible worldwide
    `.trim();

    const blob = new Blob([summary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'home-design-summary.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Design summary downloaded!');
}

function loadGalleryDesign(item) {
    // Map gallery item to design configuration
    const tagToRegion = {
        'Africa': 'africa',
        'Southeast Asia': 'southeast-asia',
        'Middle East': 'middle-east',
        'South America': 'south-america',
        'North America': 'north-america',
        'Europe': 'europe',
        'Oceania': 'oceania',
        'Asia': 'asia'
    };

    const tagToClimate = {
        'Tropical': 'tropical',
        'Arid': 'arid',
        'Temperate': 'temperate',
        'Continental': 'continental',
        'Mediterranean': 'mediterranean',
        'Monsoon': 'monsoon'
    };

    const tagToMaterial = {
        'Earth': 'earth',
        'Bamboo': 'bamboo',
        'Timber': 'timber',
        'Recycled': 'recycled',
        'Concrete': 'concrete',
        'Stone': 'stone'
    };

    // Find matching tags
    item.tags.forEach(tag => {
        if (tagToRegion[tag]) {
            const region = tagToRegion[tag];
            document.querySelector(`[data-region="${region}"]`).click();
        }
        if (tagToClimate[tag]) {
            const climate = tagToClimate[tag];
            document.querySelector(`[data-climate="${climate}"]`).click();
        }
        if (tagToMaterial[tag]) {
            const material = tagToMaterial[tag];
            document.querySelector(`input[name="material"][value="${material}"]`).click();
        }
    });

    // Scroll to designer
    document.getElementById('designer').scrollIntoView({ behavior: 'smooth' });

    showToast(`Loaded: ${item.title}`);
}

// Load design from URL parameters
function loadDesignFromURL() {
    const params = new URLSearchParams(window.location.search);

    if (params.has('r')) {
        const region = params.get('r');
        if (regionData[region]) {
            document.querySelector(`[data-region="${region}"]`).click();
        }
    }

    if (params.has('c')) {
        const climate = params.get('c');
        if (climateData[climate]) {
            document.querySelector(`[data-climate="${climate}"]`).click();
        }
    }

    if (params.has('cu')) {
        const culture = params.get('cu');
        if (cultureData[culture]) {
            document.querySelector(`[data-culture="${culture}"]`).click();
        }
    }

    if (params.has('s')) {
        const size = params.get('s');
        const sizeInput = document.querySelector(`input[name="size"][value="${size}"]`);
        if (sizeInput) sizeInput.click();
    }

    if (params.has('m')) {
        const material = params.get('m');
        const materialInput = document.querySelector(`input[name="material"][value="${material}"]`);
        if (materialInput) materialInput.click();
    }

    if (params.has('f')) {
        const features = params.get('f').split(',');
        features.forEach(feature => {
            const input = document.querySelector(`input[name="feature"][value="${feature}"]`);
            if (input) {
                input.checked = true;
                toggleFeature(feature, true);
            }
        });
    }
}

// Initialize URL loading
document.addEventListener('DOMContentLoaded', loadDesignFromURL);

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create new toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Show toast
    setTimeout(() => toast.classList.add('show'), 10);

    // Hide and remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
