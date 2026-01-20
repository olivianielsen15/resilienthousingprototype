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
    // Material texture mappings
    const materialTextures = {
        'earth': 'url(#texture-earth)',
        'bamboo': 'url(#texture-bamboo)',
        'timber': 'url(#texture-timber)',
        'stone': 'url(#texture-stone)',
        'concrete': 'url(#texture-concrete)',
        'recycled': 'url(#texture-recycled)'
    };

    const materialSideColors = {
        'earth': '#C49A6C',
        'bamboo': '#8FB366',
        'timber': '#C9A86C',
        'stone': '#8A8A8A',
        'concrete': '#A5A5A5',
        'recycled': '#6B8294'
    };

    const roofPatterns = {
        'earth': 'url(#roof-thatch)',
        'bamboo': 'url(#roof-thatch)',
        'timber': 'url(#roof-tiles)',
        'stone': 'url(#roof-tiles)',
        'concrete': 'url(#roof-metal)',
        'recycled': 'url(#roof-metal)'
    };

    const roofSideColors = {
        'earth': '#B89545',
        'bamboo': '#A88535',
        'timber': '#7D5E53',
        'stone': '#6D5E53',
        'concrete': '#546E7A',
        'recycled': '#455A64'
    };

    // Update sky based on climate
    const svgSky = document.getElementById('svg-sky');
    if (svgSky) {
        const climate = currentDesign.climate || 'default';
        svgSky.setAttribute('fill', `url(#sky-${climate === 'temperate' ? 'default' : climate})`);
    }

    // Update ground based on climate
    const svgGround = document.getElementById('svg-ground');
    if (svgGround) {
        const climate = currentDesign.climate || 'default';
        svgGround.setAttribute('fill', `url(#ground-${climate === 'temperate' ? 'default' : climate})`);
    }

    // Update clouds visibility (hide in arid, reduce in monsoon)
    const svgClouds = document.getElementById('svg-clouds');
    if (svgClouds) {
        if (currentDesign.climate === 'arid') {
            svgClouds.setAttribute('opacity', '0.3');
        } else if (currentDesign.climate === 'monsoon') {
            svgClouds.setAttribute('opacity', '1');
        } else {
            svgClouds.setAttribute('opacity', '0.8');
        }
    }

    // Update sun visibility
    const svgSun = document.getElementById('svg-sun');
    if (svgSun) {
        if (currentDesign.climate === 'monsoon') {
            svgSun.setAttribute('opacity', '0.4');
        } else if (currentDesign.climate === 'arid' || currentDesign.climate === 'mediterranean') {
            svgSun.setAttribute('opacity', '1');
        } else {
            svgSun.setAttribute('opacity', '0.9');
        }
    }

    // Update house size
    const houseGroup = document.getElementById('house-group');
    if (houseGroup) {
        const sizeTransforms = {
            'small': 'translate(150, 115) scale(0.85)',
            'medium': 'translate(125, 100) scale(1)',
            'large': 'translate(100, 85) scale(1.15)'
        };
        houseGroup.setAttribute('transform', sizeTransforms[currentDesign.size] || sizeTransforms.medium);
    }

    // Update wall material
    const svgWalls = document.getElementById('svg-walls');
    if (svgWalls) {
        svgWalls.setAttribute('fill', materialTextures[currentDesign.material] || materialTextures.earth);
    }

    // Update side wall color
    const svgSideWall = document.getElementById('svg-side-wall');
    if (svgSideWall) {
        svgSideWall.setAttribute('fill', materialSideColors[currentDesign.material] || materialSideColors.earth);
    }

    // Update roof material
    const svgRoof = document.getElementById('svg-roof');
    if (svgRoof) {
        svgRoof.setAttribute('fill', roofPatterns[currentDesign.material] || roofPatterns.timber);
    }

    // Update roof side color
    const svgRoofSide = document.getElementById('svg-roof-side');
    if (svgRoofSide) {
        svgRoofSide.setAttribute('fill', roofSideColors[currentDesign.material] || roofSideColors.timber);
    }

    // Update landscape colors based on climate
    const svgLandscape = document.getElementById('svg-landscape');
    if (svgLandscape) {
        const paths = svgLandscape.querySelectorAll('path');
        const landscapeColors = {
            'tropical': ['#2E7D32', '#388E3C'],
            'arid': ['#C4956A', '#D4A574'],
            'temperate': ['#6B8E4E', '#7DA356'],
            'continental': ['#7A9A4D', '#8FB366'],
            'mediterranean': ['#8D9A4D', '#9CB071'],
            'monsoon': ['#2D6A4F', '#3D9970'],
            'default': ['#6B8E4E', '#7DA356']
        };
        const colors = landscapeColors[currentDesign.climate] || landscapeColors.default;
        if (paths[0]) paths[0].setAttribute('fill', colors[0]);
        if (paths[1]) paths[1].setAttribute('fill', colors[1]);
    }

    // Update trees based on climate
    const svgTreesBg = document.getElementById('svg-trees-bg');
    if (svgTreesBg) {
        if (currentDesign.climate === 'arid') {
            svgTreesBg.setAttribute('opacity', '0.3');
        } else if (currentDesign.climate === 'tropical' || currentDesign.climate === 'monsoon') {
            svgTreesBg.setAttribute('opacity', '1');
        } else {
            svgTreesBg.setAttribute('opacity', '0.8');
        }
    }

    // Update foreground plants based on climate
    const svgPlantsFg = document.getElementById('svg-plants-fg');
    if (svgPlantsFg) {
        if (currentDesign.climate === 'arid') {
            svgPlantsFg.setAttribute('opacity', '0.2');
        } else {
            svgPlantsFg.setAttribute('opacity', '1');
        }
    }

    // Update features
    updateSVGFeatures();
}

function updateSVGFeatures() {
    const svgFeatures = document.getElementById('svg-features');
    if (!svgFeatures) return;

    // Clear existing features
    svgFeatures.innerHTML = '';

    // Add solar panels
    if (currentDesign.features.includes('solar')) {
        const solarPanel = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        solarPanel.innerHTML = `
            <rect x="160" y="-10" width="50" height="35" fill="#1565C0" stroke="#0D47A1" stroke-width="2" rx="2"/>
            <line x1="170" y1="-10" x2="170" y2="25" stroke="#0D47A1" stroke-width="1"/>
            <line x1="185" y1="-10" x2="185" y2="25" stroke="#0D47A1" stroke-width="1"/>
            <line x1="200" y1="-10" x2="200" y2="25" stroke="#0D47A1" stroke-width="1"/>
            <line x1="160" y1="5" x2="210" y2="5" stroke="#0D47A1" stroke-width="1"/>
            <rect x="160" y="-10" width="50" height="35" fill="url(#solar-shine)" opacity="0.3"/>
        `;
        svgFeatures.appendChild(solarPanel);
    }

    // Add green roof
    if (currentDesign.features.includes('green-roof')) {
        const greenRoof = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        greenRoof.innerHTML = `
            <ellipse cx="60" cy="30" rx="25" ry="10" fill="#4CAF50"/>
            <ellipse cx="90" cy="25" rx="20" ry="8" fill="#66BB6A"/>
            <ellipse cx="45" cy="35" rx="15" ry="6" fill="#81C784"/>
            <ellipse cx="75" cy="20" rx="18" ry="7" fill="#388E3C"/>
        `;
        svgFeatures.appendChild(greenRoof);
    }

    // Add veranda/porch extension
    if (currentDesign.features.includes('veranda')) {
        const veranda = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        veranda.innerHTML = `
            <rect x="-15" y="110" width="280" height="25" fill="#8D6E63" opacity="0.8"/>
            <rect x="-10" y="105" width="5" height="30" fill="#6D4C41"/>
            <rect x="255" y="105" width="5" height="30" fill="#6D4C41"/>
            <rect x="60" y="105" width="5" height="30" fill="#6D4C41"/>
            <rect x="185" y="105" width="5" height="30" fill="#6D4C41"/>
            <polygon points="-20,105 125,80 270,105" fill="#7D5E53" opacity="0.9"/>
        `;
        svgFeatures.appendChild(veranda);
    }

    // Add rainwater collection
    if (currentDesign.features.includes('rainwater')) {
        const rainwater = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        rainwater.innerHTML = `
            <rect x="270" y="90" width="25" height="45" fill="#42A5F5" stroke="#1976D2" stroke-width="2" rx="3"/>
            <rect x="272" y="92" width="21" height="10" fill="#64B5F6"/>
            <line x1="260" y1="55" x2="270" y2="90" stroke="#5D4037" stroke-width="3"/>
            <ellipse cx="282" cy="92" rx="10" ry="3" fill="#1976D2" opacity="0.5"/>
        `;
        svgFeatures.appendChild(rainwater);
    }

    // Add courtyard indicator
    if (currentDesign.features.includes('courtyard')) {
        const courtyard = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        courtyard.innerHTML = `
            <rect x="85" y="140" width="80" height="5" fill="#81C784"/>
            <circle cx="105" cy="142" r="8" fill="#4CAF50"/>
            <circle cx="145" cy="142" r="8" fill="#4CAF50"/>
            <circle cx="125" cy="145" r="6" fill="#66BB6A"/>
        `;
        svgFeatures.appendChild(courtyard);
    }

    // Add thermal mass indicator (thicker walls visual)
    if (currentDesign.features.includes('thermal-mass')) {
        const thermalMass = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        thermalMass.innerHTML = `
            <rect x="5" y="55" width="8" height="80" fill="#8D6E63" opacity="0.7"/>
            <rect x="237" y="55" width="8" height="80" fill="#8D6E63" opacity="0.7"/>
        `;
        svgFeatures.appendChild(thermalMass);
    }

    // Add natural ventilation (window louvers)
    if (currentDesign.features.includes('natural-ventilation')) {
        const ventilation = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        ventilation.innerHTML = `
            <line x1="33" y1="78" x2="72" y2="78" stroke="#5D4037" stroke-width="1.5"/>
            <line x1="33" y1="83" x2="72" y2="83" stroke="#5D4037" stroke-width="1.5"/>
            <line x1="33" y1="88" x2="72" y2="88" stroke="#5D4037" stroke-width="1.5"/>
            <line x1="178" y1="78" x2="217" y2="78" stroke="#5D4037" stroke-width="1.5"/>
            <line x1="178" y1="83" x2="217" y2="83" stroke="#5D4037" stroke-width="1.5"/>
            <line x1="178" y1="88" x2="217" y2="88" stroke="#5D4037" stroke-width="1.5"/>
        `;
        svgFeatures.appendChild(ventilation);
    }

    // Add composting system indicator
    if (currentDesign.features.includes('composting')) {
        const composting = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        composting.innerHTML = `
            <rect x="-25" y="115" width="20" height="20" fill="#795548" stroke="#5D4037" stroke-width="2" rx="2"/>
            <ellipse cx="-15" cy="115" rx="8" ry="3" fill="#6D4C41"/>
            <circle cx="-15" cy="125" r="5" fill="#8BC34A"/>
        `;
        svgFeatures.appendChild(composting);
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
