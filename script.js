/**
 * Nayra Opticals - Master Application Logic
 * High-performance vanilla JavaScript powering interactive optical features
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Master Catalog Data ---
  const products = [
    {
      id: 'nayra-01',
      name: 'Aurelius Heritage',
      brand: 'Nayra Atelier',
      category: 'eyeglasses',
      shape: 'Square',
      gender: 'Unisex',
      price: 189,
      badge: 'Bestseller',
      badgeClass: 'gold',
      rating: 4.9,
      reviewsCount: 142,
      dimensions: '52-19-145 mm',
      weight: '16g',
      material: 'Hand-polished Bio-Acetate',
      faceMatch: ['Round', 'Oval'],
      styleVibe: ['bold', 'retro'],
      description: 'A timeless silhouette featuring custom keyhole bridge architecture, 5-barrel German OBE hinges, and beveled temple stems.',
      colors: [
        { name: 'Matte Obsidian', code: '#1a1f2c', stroke: '#1a1f2c', fill: 'rgba(224, 242, 254, 0.4)' },
        { name: 'Havana Tortoise', code: '#5c3317', stroke: '#5c3317', fill: 'rgba(224, 242, 254, 0.4)' },
        { name: 'Champagne Crystal', code: '#e2d3b5', stroke: '#cbb692', fill: 'rgba(224, 242, 254, 0.4)' }
      ]
    },
    {
      id: 'nayra-02',
      name: 'Kallisto Ultra-Light',
      brand: 'Nayra Titanium',
      category: 'titanium',
      shape: 'Round',
      gender: 'Unisex',
      price: 245,
      badge: 'Beta-Titanium',
      badgeClass: 'teal',
      rating: 5.0,
      reviewsCount: 98,
      dimensions: '49-21-140 mm',
      weight: '9.8g',
      material: 'Japanese Aerospace Titanium',
      faceMatch: ['Square', 'Diamond', 'Heart'],
      styleVibe: ['minimal', 'executive'],
      description: 'Featherlight round wire frame crafted in Fukui, Japan. Features flexible hypoallergenic silicone air-cushion nose pads.',
      colors: [
        { name: 'Brushed Gold', code: '#c99a5e', stroke: '#c99a5e', fill: 'rgba(240, 249, 255, 0.4)' },
        { name: 'Satin Pewter', code: '#64748b', stroke: '#475569', fill: 'rgba(240, 249, 255, 0.4)' },
        { name: 'Midnight Navy', code: '#0f172a', stroke: '#0f172a', fill: 'rgba(240, 249, 255, 0.4)' }
      ]
    },
    {
      id: 'nayra-03',
      name: 'Solstice Polarized',
      brand: 'Nayra Sun',
      category: 'sunglasses',
      shape: 'Aviator',
      gender: 'Men',
      price: 215,
      badge: 'Polarized 100% UV',
      badgeClass: 'gold',
      rating: 4.8,
      reviewsCount: 86,
      dimensions: '58-15-145 mm',
      weight: '19g',
      material: 'Stainless Steel & Acetate brow',
      faceMatch: ['Oval', 'Square', 'Heart'],
      styleVibe: ['bold', 'retro'],
      description: 'A contemporary reimagining of the iconic teardrop aviator with double-bridge bar and Carl Zeiss polarized sun lenses.',
      colors: [
        { name: 'Vintage Gold & Green', code: '#926127', stroke: '#b5853f', fill: 'rgba(20, 83, 45, 0.82)' },
        { name: 'Gunmetal & Smoke', code: '#334155', stroke: '#1e293b', fill: 'rgba(15, 23, 42, 0.85)' },
        { name: 'Rose Gold & Amber', code: '#be807b', stroke: '#d48d88', fill: 'rgba(120, 53, 15, 0.78)' }
      ]
    },
    {
      id: 'nayra-04',
      name: 'Lumina BlueGuard',
      brand: 'Nayra ScreenCare',
      category: 'blue-light',
      shape: 'Cat-Eye',
      gender: 'Women',
      price: 175,
      badge: 'Screen Defense',
      badgeClass: 'teal',
      rating: 4.9,
      reviewsCount: 165,
      dimensions: '51-17-140 mm',
      weight: '14g',
      material: 'Cellulose Bio-Acetate',
      faceMatch: ['Round', 'Diamond', 'Oval'],
      styleVibe: ['bold', 'retro'],
      description: 'Uplifting feminine cat-eye silhouette optimized for digital screen workers. Blocks 450nm high-energy harmful violet blue light.',
      colors: [
        { name: 'Rose Quartz Clear', code: '#e0b4b4', stroke: '#c48f8f', fill: 'rgba(224, 242, 254, 0.45)' },
        { name: 'Classic Black', code: '#090d16', stroke: '#090d16', fill: 'rgba(224, 242, 254, 0.45)' },
        { name: 'Honey Amber', code: '#d97706', stroke: '#b45309', fill: 'rgba(224, 242, 254, 0.45)' }
      ]
    },
    {
      id: 'nayra-05',
      name: 'Vanguard Hexagonal',
      brand: 'Nayra Atelier',
      category: 'eyeglasses',
      shape: 'Geometric',
      gender: 'Unisex',
      price: 198,
      badge: 'New Arrival',
      badgeClass: 'gold',
      rating: 4.8,
      reviewsCount: 54,
      dimensions: '50-20-142 mm',
      weight: '12g',
      material: 'Precision Monel Metal',
      faceMatch: ['Oval', 'Round'],
      styleVibe: ['minimal', 'bold'],
      description: 'Geometric faceted rim architecture that catches the light with subtle sophistication. Delicate filigree engraving on temples.',
      colors: [
        { name: 'Champagne Gold', code: '#d4af37', stroke: '#c99a5e', fill: 'rgba(224, 242, 254, 0.4)' },
        { name: 'Matte Black Wire', code: '#18181b', stroke: '#27272a', fill: 'rgba(224, 242, 254, 0.4)' },
        { name: 'Silver Rhodium', code: '#cbd5e1', stroke: '#94a3b8', fill: 'rgba(224, 242, 254, 0.4)' }
      ]
    },
    {
      id: 'nayra-06',
      name: 'Metropolis Browline',
      brand: 'Nayra Atelier',
      category: 'eyeglasses',
      shape: 'Square',
      gender: 'Men',
      price: 210,
      badge: 'Club Classic',
      badgeClass: '',
      rating: 4.9,
      reviewsCount: 112,
      dimensions: '53-18-145 mm',
      weight: '18g',
      material: 'Acetate Upper & Metal Rims',
      faceMatch: ['Round', 'Oval', 'Heart'],
      styleVibe: ['executive', 'retro'],
      description: 'The defining mid-century executive frame. Hand-polished acetate brow caps anchored to gold-plated stainless steel eye wires.',
      colors: [
        { name: 'Dark Walnut & Gold', code: '#3e2723', stroke: '#2e1c19', fill: 'rgba(224, 242, 254, 0.4)' },
        { name: 'Matte Ebony & Silver', code: '#1f2937', stroke: '#111827', fill: 'rgba(224, 242, 254, 0.4)' }
      ]
    },
    {
      id: 'nayra-07',
      name: 'Celeste Rimless Pure',
      brand: 'Nayra Titanium',
      category: 'titanium',
      shape: 'Round',
      gender: 'Women',
      price: 265,
      badge: 'Ultra-Minimal',
      badgeClass: 'teal',
      rating: 5.0,
      reviewsCount: 78,
      dimensions: '51-18-138 mm',
      weight: '6.4g',
      material: 'Screwless Pure Beta-Titanium',
      faceMatch: ['Heart', 'Square', 'Diamond'],
      styleVibe: ['minimal', 'executive'],
      description: 'Virtually weightless rimless chassis anchored directly to high-index anti-glare lenses. Zero visual distraction.',
      colors: [
        { name: 'Platinum Ice', code: '#e2e8f0', stroke: '#94a3b8', fill: 'rgba(240, 249, 255, 0.5)' },
        { name: 'Warm Rose Gold', code: '#e8b4b8', stroke: '#cb858a', fill: 'rgba(240, 249, 255, 0.5)' }
      ]
    },
    {
      id: 'nayra-08',
      name: 'Mirage Oversized Sun',
      brand: 'Nayra Sun',
      category: 'sunglasses',
      shape: 'Square',
      gender: 'Women',
      price: 225,
      badge: 'Designer Edition',
      badgeClass: 'gold',
      rating: 4.9,
      reviewsCount: 91,
      dimensions: '56-17-142 mm',
      weight: '22g',
      material: 'Sculpted 8mm Italian Bio-Acetate',
      faceMatch: ['Round', 'Oval'],
      styleVibe: ['bold', 'retro'],
      description: 'Dramatic architectural square sunglasses featuring high-gradient UV400 sun protection lenses and beveled facets.',
      colors: [
        { name: 'Caramel Horn', code: '#78350f', stroke: '#92400e', fill: 'rgba(69, 26, 3, 0.85)' },
        { name: 'Onyx Noir', code: '#020617', stroke: '#0f172a', fill: 'rgba(15, 23, 42, 0.9)' }
      ]
    }
  ];

  // --- UI State Management ---
  let activeSelectedColor = {}; // productId -> colorIndex
  let wishlist = new Set();

  // --- DOM Elements ---
  const productsGrid = document.getElementById('productsGrid');
  const noResultsState = document.getElementById('noResultsState');
  const categoryTabs = document.getElementById('categoryTabs');
  const shapeFilter = document.getElementById('shapeFilter');
  const genderFilter = document.getElementById('genderFilter');
  const sortFilter = document.getElementById('sortFilter');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');

  // Search Elements
  const searchToggle = document.getElementById('searchToggle');
  const headerSearchBar = document.getElementById('headerSearchBar');
  const searchClose = document.getElementById('searchClose');
  const liveSearchInput = document.getElementById('liveSearchInput');
  const searchResultsTray = document.getElementById('searchResultsTray');

  // Mobile Menu & Bottom Bar Elements
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  const navBackdrop = document.getElementById('navBackdrop');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileSearchBtn = document.getElementById('mobileSearchBtn');

  // Modals
  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const productModalClose = document.getElementById('productModalClose');
  const productModalBody = document.getElementById('productModalBody');

  const bookingConfirmationModal = document.getElementById('bookingConfirmationModal');
  const confModalClose = document.getElementById('confModalClose');
  const confDetailsCard = document.getElementById('confDetailsCard');
  const appointmentForm = document.getElementById('appointmentForm');

  const rxGuideModal = document.getElementById('rxGuideModal');
  const rxGuideModalBtn = document.getElementById('rxGuideModalBtn');
  const rxGuideClose = document.getElementById('rxGuideClose');

  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');

  // Lens Studio Elements
  const lensPackageNav = document.getElementById('lensPackageNav');
  const simLensOverlay = document.getElementById('simLensOverlay');
  const lensPinLabel = document.getElementById('lensPinLabel');
  const lensInfoTitle = document.getElementById('lensInfoTitle');
  const lensInfoText = document.getElementById('lensInfoText');
  const lensSpecsList = document.getElementById('lensSpecsList');
  const lensAddonCost = document.getElementById('lensAddonCost');

  // Style Advisor Elements
  const quizStep1 = document.getElementById('quizStep1');
  const quizStep2 = document.getElementById('quizStep2');
  const quizStep3 = document.getElementById('quizStep3');
  const quizBackTo1 = document.getElementById('quizBackTo1');
  const restartQuizBtn = document.getElementById('restartQuizBtn');
  const recommendedFramesContainer = document.getElementById('recommendedFramesContainer');
  const recommendationTitle = document.getElementById('recommendationTitle');
  const recommendationDesc = document.getElementById('recommendationDesc');

  let advisorState = { faceShape: null, aesthetic: null };

  // ==========================================================================
  // SVG Frame Render Generator Helper
  // ==========================================================================
  function generateFrameSvg(shape, strokeColor, lensFill, width = 230, height = 110) {
    let rimsPath = '';
    let bridgePath = '';
    let templeArms = '';

    if (shape === 'Round') {
      rimsPath = `
        <ellipse cx="62" cy="55" rx="36" ry="36" fill="${lensFill}" stroke="${strokeColor}" stroke-width="5" />
        <ellipse cx="168" cy="55" rx="36" ry="36" fill="${lensFill}" stroke="${strokeColor}" stroke-width="5" />
        <path d="M 40 40 Q 60 55 90 40" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
        <path d="M 146 40 Q 166 55 196 40" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
      `;
      bridgePath = `<path d="M 98 52 Q 115 42 132 52" stroke="${strokeColor}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      templeArms = `
        <path d="M 26 55 L 6 52" stroke="${strokeColor}" stroke-width="4" stroke-linecap="round" />
        <path d="M 204 55 L 224 52" stroke="${strokeColor}" stroke-width="4" stroke-linecap="round" />
      `;
    } else if (shape === 'Square') {
      rimsPath = `
        <rect x="25" y="28" width="76" height="54" rx="12" fill="${lensFill}" stroke="${strokeColor}" stroke-width="5.5" />
        <rect x="129" y="28" width="76" height="54" rx="12" fill="${lensFill}" stroke="${strokeColor}" stroke-width="5.5" />
        <path d="M 38 40 Q 60 48 90 38" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
        <path d="M 142 40 Q 164 48 194 38" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
      `;
      bridgePath = `<path d="M 101 46 C 110 38 120 38 129 46" stroke="${strokeColor}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      templeArms = `
        <path d="M 25 40 L 5 44" stroke="${strokeColor}" stroke-width="4" stroke-linecap="round" />
        <path d="M 205 40 L 225 44" stroke="${strokeColor}" stroke-width="4" stroke-linecap="round" />
      `;
    } else if (shape === 'Aviator') {
      rimsPath = `
        <path d="M 26 35 C 26 30 96 30 96 45 C 96 68 76 82 56 80 C 36 78 26 62 26 35 Z" fill="${lensFill}" stroke="${strokeColor}" stroke-width="4.5" />
        <path d="M 134 45 C 134 30 204 30 204 35 C 204 62 194 78 174 80 C 154 82 134 68 134 45 Z" fill="${lensFill}" stroke="${strokeColor}" stroke-width="4.5" />
        <path d="M 38 40 Q 60 52 86 42" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
        <path d="M 144 40 Q 166 52 192 42" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
      `;
      bridgePath = `
        <line x1="90" y1="36" x2="140" y2="36" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round"/>
        <path d="M 94 48 Q 115 42 136 48" stroke="${strokeColor}" stroke-width="3" fill="none" stroke-linecap="round"/>
      `;
      templeArms = `
        <path d="M 26 40 L 6 42" stroke="${strokeColor}" stroke-width="3.5" stroke-linecap="round" />
        <path d="M 204 40 L 224 42" stroke="${strokeColor}" stroke-width="3.5" stroke-linecap="round" />
      `;
    } else if (shape === 'Cat-Eye') {
      rimsPath = `
        <path d="M 22 28 C 45 26 95 36 95 55 C 95 76 65 82 45 78 C 25 72 20 48 22 28 Z" fill="${lensFill}" stroke="${strokeColor}" stroke-width="5.5" />
        <path d="M 208 28 C 185 26 135 36 135 55 C 135 76 165 82 185 78 C 205 72 210 48 208 28 Z" fill="${lensFill}" stroke="${strokeColor}" stroke-width="5.5" />
        <path d="M 35 38 Q 65 52 85 45" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
        <path d="M 145 45 Q 165 52 195 38" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
      `;
      bridgePath = `<path d="M 95 52 Q 115 44 135 52" stroke="${strokeColor}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      templeArms = `
        <path d="M 22 28 L 5 36" stroke="${strokeColor}" stroke-width="4.5" stroke-linecap="round" />
        <path d="M 208 28 L 225 36" stroke="${strokeColor}" stroke-width="4.5" stroke-linecap="round" />
      `;
    } else { // Geometric Hexagonal
      rimsPath = `
        <polygon points="60,26 92,38 92,72 60,84 28,72 28,38" fill="${lensFill}" stroke="${strokeColor}" stroke-width="4.5" />
        <polygon points="170,26 202,38 202,72 170,84 138,72 138,38" fill="${lensFill}" stroke="${strokeColor}" stroke-width="4.5" />
        <path d="M 40 42 Q 60 52 84 45" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
        <path d="M 148 45 Q 170 52 192 42" stroke="#ffffff" stroke-width="2" opacity="0.4" fill="none" stroke-linecap="round"/>
      `;
      bridgePath = `<path d="M 92 52 Q 115 45 138 52" stroke="${strokeColor}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      templeArms = `
        <path d="M 28 42 L 8 46" stroke="${strokeColor}" stroke-width="3.5" stroke-linecap="round" />
        <path d="M 202 42 L 222 46" stroke="${strokeColor}" stroke-width="3.5" stroke-linecap="round" />
      `;
    }

    return `
      <svg viewBox="0 0 230 110" class="frame-illustration" xmlns="http://www.w3.org/2000/svg">
        ${templeArms}
        ${rimsPath}
        ${bridgePath}
      </svg>
    `;
  }

  // ==========================================================================
  // Catalog Rendering & Filtering
  // ==========================================================================
  function renderProducts() {
    const activeCategory = categoryTabs.querySelector('.cat-pill.active')?.dataset.category || 'all';
    const shapeVal = shapeFilter.value;
    const genderVal = genderFilter.value;
    const sortVal = sortFilter.value;

    let filtered = products.filter(p => {
      // Category filter
      if (activeCategory !== 'all') {
        if (activeCategory === 'titanium') {
          if (p.category !== 'titanium') return false;
        } else if (p.category !== activeCategory) {
          return false;
        }
      }

      // Shape filter
      if (shapeVal !== 'all' && p.shape !== shapeVal) {
        return false;
      }

      // Gender filter
      if (genderVal !== 'all' && p.gender !== genderVal && p.gender !== 'Unisex') {
        return false;
      }

      return true;
    });

    // Sorting
    if (sortVal === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
      productsGrid.innerHTML = '';
      noResultsState.classList.remove('hidden');
      return;
    }

    noResultsState.classList.add('hidden');

    productsGrid.innerHTML = filtered.map(item => {
      const selectedColorIndex = activeSelectedColor[item.id] || 0;
      const currentColor = item.colors[selectedColorIndex] || item.colors[0];
      const isWishlisted = wishlist.has(item.id);

      return `
        <article class="product-card" data-id="${item.id}">
          ${item.badge ? `<span class="product-badge ${item.badgeClass}">${item.badge}</span>` : ''}
          <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" data-wishlist-id="${item.id}" aria-label="Save to Wishlist">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>

          <div class="product-image-box" id="frameBox-${item.id}">
            ${generateFrameSvg(item.shape, currentColor.stroke, currentColor.fill)}
          </div>

          <div class="product-card-body">
            <span class="product-brand">${item.brand}</span>
            <h3 class="product-name">${item.name}</h3>
            
            <div class="product-meta-specs">
              <span>${item.shape}</span>
              <span class="meta-dot">&bull;</span>
              <span>${item.dimensions}</span>
              <span class="meta-dot">&bull;</span>
              <span>★ ${item.rating} (${item.reviewsCount})</span>
            </div>

            <!-- Color Swatches -->
            <div class="product-swatches">
              ${item.colors.map((c, idx) => `
                <button 
                  class="swatch-btn ${idx === selectedColorIndex ? 'active' : ''}" 
                  style="background-color: ${c.code};" 
                  title="${c.name}"
                  data-swatch-id="${item.id}"
                  data-color-index="${idx}">
                </button>
              `).join('')}
              <small style="font-size: 0.72rem; color: #64748b; margin-left: 4px;">${currentColor.name}</small>
            </div>

            <div class="product-pricing-row">
              <div class="product-price">
                $${item.price}
                <small>includes lenses</small>
              </div>
            </div>

          <div class="card-actions-row">
              <button class="btn btn-outline btn-sm quick-view-btn" data-modal-id="${item.id}">Quick View</button>
              <button class="btn btn-primary btn-sm book-tryon-btn" data-frame-id="${item.id}">Book Try-On</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // --- Category Tabs Switcher ---
  categoryTabs.addEventListener('click', (e) => {
    const pill = e.target.closest('.cat-pill');
    if (!pill) return;
    categoryTabs.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
    pill.classList.add('active');
    renderProducts();
  });

  shapeFilter.addEventListener('change', renderProducts);
  genderFilter.addEventListener('change', renderProducts);
  sortFilter.addEventListener('change', renderProducts);

  resetFiltersBtn.addEventListener('click', () => {
    categoryTabs.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
    categoryTabs.querySelector('[data-category="all"]').classList.add('active');
    shapeFilter.value = 'all';
    genderFilter.value = 'all';
    sortFilter.value = 'featured';
    renderProducts();
  });

  // Helper: Navigate to Booking Section for In-Store Try-On
  function bookFrameTryOn(productId) {
    const product = products.find(p => p.id === productId);
    const examService = document.getElementById('examService');
    if (examService && !examService.value) {
      examService.value = 'Frame Styling Consultation';
    }
    const bookSection = document.getElementById('book-exam');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (product) {
      const colorIdx = activeSelectedColor[productId] || 0;
      const color = product.colors[colorIdx] || product.colors[0];
      showToast(`Selected ${product.name} (${color.name}) for in-store try-on`);
    }
  }

  // Delegated clicks inside product grid (Swatches, Book Try-On, Quick View, Wishlist)
  productsGrid.addEventListener('click', (e) => {
    // Swatch click
    const swatch = e.target.closest('.swatch-btn');
    if (swatch) {
      const prodId = swatch.dataset.swatchId;
      const colorIdx = parseInt(swatch.dataset.colorIndex, 10);
      activeSelectedColor[prodId] = colorIdx;
      
      const product = products.find(p => p.id === prodId);
      if (product) {
        const frameBox = document.getElementById(`frameBox-${prodId}`);
        const color = product.colors[colorIdx];
        if (frameBox && color) {
          frameBox.innerHTML = generateFrameSvg(product.shape, color.stroke, color.fill);
        }
        // Update swatch active classes
        const card = swatch.closest('.product-card');
        card.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
        swatch.classList.add('active');
        const colorLabel = card.querySelector('.product-swatches small');
        if (colorLabel) colorLabel.textContent = color.name;
      }
      return;
    }

    // Wishlist click
    const wishBtn = e.target.closest('.product-wishlist-btn');
    if (wishBtn) {
      const prodId = wishBtn.dataset.wishlistId;
      if (wishlist.has(prodId)) {
        wishlist.delete(prodId);
        showToast('Removed from saved wishlist');
      } else {
        wishlist.add(prodId);
        showToast('Frame saved to your wishlist');
      }
      renderProducts();
      return;
    }

    // Quick View click
    const qvBtn = e.target.closest('.quick-view-btn');
    if (qvBtn) {
      const prodId = qvBtn.dataset.modalId;
      openQuickViewModal(prodId);
      return;
    }

    // Book Try-On click
    const tryOnBtn = e.target.closest('.book-tryon-btn');
    if (tryOnBtn) {
      bookFrameTryOn(tryOnBtn.dataset.frameId);
      return;
    }
  });

  // ==========================================================================
  // Quick View / Product Detail Modal
  // ==========================================================================
  function openQuickViewModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const colorIdx = activeSelectedColor[productId] || 0;
    const color = product.colors[colorIdx] || product.colors[0];

    productModalBody.innerHTML = `
      <div class="modal-preview-col" id="modalFramePreview">
        ${generateFrameSvg(product.shape, color.stroke, color.fill, 260, 140)}
      </div>
      <div class="modal-info-col">
        <span class="product-brand">${product.brand}</span>
        <h2 style="font-size: 1.6rem; color: #0b0f19; margin-bottom: 0.5rem;">${product.name}</h2>
        <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 1rem;">
          Shape: <strong>${product.shape}</strong> &bull; Dimensions: <strong>${product.dimensions}</strong> &bull; Weight: <strong>${product.weight}</strong>
        </div>
        <p style="font-size: 0.9rem; color: #475569; line-height: 1.55; margin-bottom: 1.25rem;">
          ${product.description}
        </p>

        <!-- Color Options -->
        <div style="margin-bottom: 1.25rem;">
          <label style="font-size: 0.8rem; font-weight: 700; display: block; margin-bottom: 0.4rem;">Select Colorway:</label>
          <div class="product-swatches">
            ${product.colors.map((c, idx) => `
              <button 
                class="swatch-btn ${idx === colorIdx ? 'active' : ''}" 
                style="background-color: ${c.code};" 
                title="${c.name}"
                data-modal-swatch-idx="${idx}">
              </button>
            `).join('')}
            <span id="modalColorLabel" style="font-size: 0.8rem; font-weight: 600; margin-left: 6px;">${color.name}</span>
          </div>
        </div>

        <!-- Lens Option Estimator -->
        <div class="modal-lens-selector">
          <label for="modalLensPackage">Estimate Price with Lens Type:</label>
          <select id="modalLensPackage" class="filter-select">
            <option value="0|Single Vision Standard (Included)" selected>High-Clarity Single Vision ($0)</option>
            <option value="45|Nayra BlueGuard™ Filter (+$45)">Nayra BlueGuard™ Screen Defense (+$45)</option>
            <option value="85|Transitions® Adaptive Photochromic (+$85)">Transitions® Adaptive Sun (+$85)</option>
            <option value="140|Nayra HD Digital Progressive (+$140)">Nayra HD Progressive Multi-focal (+$140)</option>
          </select>
        </div>

        <div style="font-size: 1.5rem; font-weight: 800; color: #0b0f19; margin: 1.25rem 0;" id="modalTotalPrice">
          $${product.price}
        </div>

        <button class="btn btn-primary btn-block btn-lg" id="modalBookTryOnBtn">
          Book In-Store Try-On
        </button>
      </div>
    `;

    productModalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Hook modal swatch clicks
    const modalSwatches = productModalBody.querySelectorAll('[data-modal-swatch-idx]');
    modalSwatches.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.modalSwatchIdx, 10);
        activeSelectedColor[product.id] = idx;
        const newColor = product.colors[idx];
        document.getElementById('modalFramePreview').innerHTML = generateFrameSvg(product.shape, newColor.stroke, newColor.fill, 260, 140);
        document.getElementById('modalColorLabel').textContent = newColor.name;
        modalSwatches.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(); // Keep catalog card synchronized
      });
    });

    // Hook lens package change price estimation
    const lensSelect = document.getElementById('modalLensPackage');
    const modalTotalPrice = document.getElementById('modalTotalPrice');
    lensSelect.addEventListener('change', () => {
      const parts = lensSelect.value.split('|');
      const addOn = parseFloat(parts[0]);
      modalTotalPrice.textContent = `$${product.price + addOn}`;
    });

    // Book try-on from modal
    document.getElementById('modalBookTryOnBtn').addEventListener('click', () => {
      closeQuickViewModal();
      bookFrameTryOn(product.id);
    });
  }

  function closeQuickViewModal() {
    productModalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  productModalClose.addEventListener('click', closeQuickViewModal);
  productModalBackdrop.addEventListener('click', (e) => {
    if (e.target === productModalBackdrop) closeQuickViewModal();
  });

  // ==========================================================================
  // Interactive Style Advisor & Face Shape Quiz
  // ==========================================================================
  quizStep1.addEventListener('click', (e) => {
    const btn = e.target.closest('.shape-btn');
    if (!btn) return;
    advisorState.faceShape = btn.dataset.shape;

    // Advance to Step 2
    quizStep1.classList.add('hidden');
    quizStep2.classList.remove('hidden');
    updateAdvisorStepIndicators(2);
  });

  quizBackTo1.addEventListener('click', () => {
    quizStep2.classList.add('hidden');
    quizStep1.classList.remove('hidden');
    updateAdvisorStepIndicators(1);
  });

  quizStep2.addEventListener('click', (e) => {
    const btn = e.target.closest('.vibe-btn');
    if (!btn) return;
    advisorState.aesthetic = btn.dataset.vibe;

    // Advance to Step 3 (Results)
    quizStep2.classList.add('hidden');
    quizStep3.classList.remove('hidden');
    updateAdvisorStepIndicators(3);
    renderAdvisorRecommendations();
  });

  restartQuizBtn.addEventListener('click', () => {
    advisorState = { faceShape: null, aesthetic: null };
    quizStep3.classList.add('hidden');
    quizStep2.classList.add('hidden');
    quizStep1.classList.remove('hidden');
    updateAdvisorStepIndicators(1);
  });

  function updateAdvisorStepIndicators(stepNum) {
    document.querySelectorAll('.advisor-steps .step-bullet').forEach(bullet => {
      const step = parseInt(bullet.dataset.step, 10);
      if (step <= stepNum) {
        bullet.classList.add('active');
      } else {
        bullet.classList.remove('active');
      }
    });
  }

  function renderAdvisorRecommendations() {
    const shape = advisorState.faceShape;
    const vibe = advisorState.aesthetic;

    // Shape geometry recommendations text
    let tips = '';
    if (shape === 'Round') {
      tips = 'For round facial curves, angular square and bold geometric frames create sharp architectural contrast and lengthen facial proportions.';
    } else if (shape === 'Square') {
      tips = 'To balance a strong jawline, soft round and teardrop aviator silhouettes soften angular contours and draw focus upward.';
    } else if (shape === 'Heart') {
      tips = 'With a wider forehead and delicate chin, lightweight round, rimless, or cat-eye frames balance width elegantly.';
    } else if (shape === 'Diamond') {
      tips = 'Showcase prominent high cheekbones with cat-eye, hexagonal, or delicate oval wireframes that contour facial peaks.';
    } else {
      tips = 'Your balanced oval symmetry naturally accommodates almost all frame geometries from classic squares to bold aviators.';
    }

    recommendationTitle.textContent = `Recommended for ${shape} Faces & ${capitalize(vibe)} Aesthetic`;
    recommendationDesc.textContent = tips;

    // Filter matching products
    let matches = products.filter(p => {
      const shapeOk = p.faceMatch.includes(shape);
      const vibeOk = p.styleVibe.includes(vibe);
      return shapeOk || vibeOk;
    });

    if (matches.length === 0) matches = products.slice(0, 2);
    else matches = matches.slice(0, 2);

    recommendedFramesContainer.innerHTML = matches.map(item => {
      const color = item.colors[0];
      return `
        <div class="product-card" style="margin-bottom: 0;">
          <div class="product-image-box">
            ${generateFrameSvg(item.shape, color.stroke, color.fill, 180, 85)}
          </div>
          <div class="product-card-body">
            <span class="product-brand">${item.brand}</span>
            <h4 style="font-size: 1rem; color: #0b0f19;">${item.name}</h4>
            <div style="font-size: 0.75rem; color: #64748b; margin-bottom: 0.5rem;">
              Shape: ${item.shape} &bull; Dimensions: ${item.dimensions}
            </div>
            <div class="product-pricing-row">
              <span class="product-price">$${item.price}</span>
              <button class="btn btn-primary btn-sm book-tryon-btn" data-frame-id="${item.id}">Book Try-On</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach Book Try-On on recommended items
    recommendedFramesContainer.querySelectorAll('.book-tryon-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        bookFrameTryOn(btn.dataset.frameId);
      });
    });
  }

  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // ==========================================================================
  // Precision Lens Studio Interactive Simulation
  // ==========================================================================
  const lensData = {
    single: {
      class: '',
      title: 'Nayra High-Clarity Single Vision',
      price: 'Included',
      label: 'Single Vision Clear (Anti-Reflective)',
      text: 'Engineered for dedicated distance, intermediate, or near reading. Features diamond anti-scratch coatings, 100% UV400 radiation shielding, and hydrophobic moisture repellent.',
      specs: [
        '100% UVA & UVB radiation protection',
        'Hydrophobic oleophobic coating (repels smudges and water)',
        'Polycarbonate or 1.60 MR-8 high-index clarity'
      ]
    },
    blue: {
      class: 'lens-blue',
      title: 'Nayra BlueGuard™ Filter Lens',
      price: '+$45 Add-on',
      label: 'BlueGuard™ 450nm Defense',
      text: 'Shields against high-energy visible (HEV) blue light emitted by smart displays, monitors, and fluorescent ceiling lights. Prevents digital eyestrain, headaches, and sleep cycle disruption.',
      specs: [
        'Filters 40% of high-energy 415-455nm blue wavelengths',
        'Anti-fatigue contrast enhancement for sharp typography',
        'Virtually zero yellow residual tint on camera'
      ]
    },
    photochromic: {
      class: 'lens-photochromic',
      title: 'Transitions® Light-Intelligent Lenses',
      price: '+$85 Add-on',
      label: 'Adaptive Photochromic Tint',
      text: 'Lenses that seamlessly adapt to changing light. Crystal clear indoors, darkening to deep sunglasses tint outdoors within 30 seconds of UV exposure. The ultimate two-in-one optical solution.',
      specs: [
        'Transitions GEN S™ ultra-fast activation and fadeback',
        'Blocks 100% UV rays and reduces glare outdoors',
        'Protects against blue light indoors and sun glare outside'
      ]
    },
    progressive: {
      class: 'lens-progressive',
      title: 'Nayra HD Digital Freeform Progressive',
      price: '+$140 Add-on',
      label: 'HD Progressive Multi-Focal Corridor',
      text: 'Seamless vision across all distances with zero visible demarcation lines. Point-by-point digital back-surface wavefront surfacing eliminates edge distortion swim and blur.',
      specs: [
        'Wide reading corridor optimized for smartphones and books',
        'Effortless transition between driving, laptop, and reading',
        'Customized to your individual pupillary pantoscopic tilt'
      ]
    }
  };

  lensPackageNav.addEventListener('click', (e) => {
    const btn = e.target.closest('.lens-tab-btn');
    if (!btn) return;
    const lensKey = btn.dataset.lens;
    const data = lensData[lensKey];
    if (!data) return;

    lensPackageNav.querySelectorAll('.lens-tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update simulation visuals
    simLensOverlay.className = 'simulated-lens-circle ' + data.class;
    lensPinLabel.textContent = data.label;
    lensInfoTitle.textContent = data.title;
    lensInfoText.textContent = data.text;
    lensAddonCost.textContent = data.price;

    lensSpecsList.innerHTML = data.specs.map(spec => `
      <li>
        <svg class="check-svg" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
        </svg>
        ${spec}
      </li>
    `).join('');
  });

  // ==========================================================================
  // Appointment Booking Flow
  // ==========================================================================
  // Time slot buttons toggle
  const timeSlotsContainer = document.getElementById('timeSlotsContainer');
  const selectedTimeSlot = document.getElementById('selectedTimeSlot');

  timeSlotsContainer.addEventListener('click', (e) => {
    const slotBtn = e.target.closest('.slot-btn');
    if (!slotBtn) return;
    timeSlotsContainer.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('active'));
    slotBtn.classList.add('active');
    selectedTimeSlot.value = slotBtn.dataset.time;
  });

  // Set default min date on exam date input to tomorrow
  const examDateInput = document.getElementById('examDate');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yyyy = tomorrow.getFullYear();
  const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const dd = String(tomorrow.getDate()).padStart(2, '0');
  examDateInput.min = `${yyyy}-${mm}-${dd}`;
  examDateInput.value = `${yyyy}-${mm}-${dd}`;

  appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const service = document.getElementById('examService').value;
    const doctor = document.getElementById('optometristSelect').value;
    const date = examDateInput.value;
    const time = selectedTimeSlot.value;
    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const email = document.getElementById('patientEmail').value.trim();
    const insurance = document.getElementById('insuranceProvider').value;

    const bookingId = 'NAYRA-EX-' + Math.floor(1000 + Math.random() * 9000);

    confDetailsCard.innerHTML = `
      <div class="conf-row"><span>Appointment ID:</span> <strong>#${bookingId}</strong></div>
      <div class="conf-row"><span>Patient:</span> <strong>${name}</strong></div>
      <div class="conf-row"><span>Service:</span> <strong>${service}</strong></div>
      <div class="conf-row"><span>Doctor:</span> <strong>${doctor}</strong></div>
      <div class="conf-row"><span>Scheduled:</span> <strong>${date} at ${time}</strong></div>
      <div class="conf-row"><span>Insurance / Payment:</span> <strong>${insurance}</strong></div>
      <div class="conf-row"><span>Contact:</span> <strong>${phone}</strong></div>
    `;

    bookingConfirmationModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    appointmentForm.reset();
    examDateInput.value = `${yyyy}-${mm}-${dd}`;
  });

  confModalClose.addEventListener('click', () => {
    bookingConfirmationModal.classList.remove('open');
    document.body.style.overflow = '';
  });

  bookingConfirmationModal.addEventListener('click', (e) => {
    if (e.target === bookingConfirmationModal) {
      bookingConfirmationModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ==========================================================================
  // Prescription Guide Modal
  // ==========================================================================
  rxGuideModalBtn.addEventListener('click', () => {
    rxGuideModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  rxGuideClose.addEventListener('click', () => {
    rxGuideModal.classList.remove('open');
    document.body.style.overflow = '';
  });

  rxGuideModal.addEventListener('click', (e) => {
    if (e.target === rxGuideModal) {
      rxGuideModal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ==========================================================================
  // Live Search Dropdown in Header
  // ==========================================================================
  searchToggle.addEventListener('click', () => {
    headerSearchBar.classList.toggle('active');
    if (headerSearchBar.classList.contains('active')) {
      liveSearchInput.focus();
    }
  });

  searchClose.addEventListener('click', () => {
    headerSearchBar.classList.remove('active');
    liveSearchInput.value = '';
    searchResultsTray.innerHTML = '';
  });

  liveSearchInput.addEventListener('input', () => {
    const query = liveSearchInput.value.trim().toLowerCase();
    if (query.length < 2) {
      searchResultsTray.innerHTML = '';
      return;
    }

    const matches = products.filter(p => {
      return p.name.toLowerCase().includes(query) ||
             p.shape.toLowerCase().includes(query) ||
             p.category.toLowerCase().includes(query) ||
             p.material.toLowerCase().includes(query) ||
             p.colors.some(c => c.name.toLowerCase().includes(query));
    });

    if (matches.length === 0) {
      searchResultsTray.innerHTML = `<div style="padding: 1rem; color: #64748b; font-size: 0.85rem;">No optical matches found for "${query}"</div>`;
      return;
    }

    searchResultsTray.innerHTML = matches.map(item => {
      const color = item.colors[0];
      return `
        <div class="search-result-item" data-search-id="${item.id}">
          <div class="search-result-thumb">
            ${generateFrameSvg(item.shape, color.stroke, color.fill, 50, 30)}
          </div>
          <div>
            <strong style="font-size: 0.85rem; color: #0b0f19;">${item.name}</strong>
            <div style="font-size: 0.72rem; color: #64748b;">${item.shape} &bull; $${item.price}</div>
          </div>
        </div>
      `;
    }).join('');
  });

  searchResultsTray.addEventListener('click', (e) => {
    const item = e.target.closest('.search-result-item');
    if (!item) return;
    const prodId = item.dataset.searchId;
    headerSearchBar.classList.remove('active');
    openQuickViewModal(prodId);
  });

  // ==========================================================================
  // Mobile Navigation Drawer & Quick Bottom Bar
  // ==========================================================================
  function openMobileNav() {
    mobileMenuToggle.classList.add('active');
    mobileMenuToggle.setAttribute('aria-expanded', 'true');
    mainNav.classList.add('open');
    if (navBackdrop) navBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileMenuToggle.classList.remove('active');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('open');
    if (navBackdrop) navBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  mobileMenuToggle.addEventListener('click', () => {
    if (mainNav.classList.contains('open')) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  });

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeMobileNav);
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMobileNav);
  }

  // Close mobile nav when clicking any link or CTA inside it
  mainNav.querySelectorAll('.nav-link, .mobile-nav-cta').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // Mobile Bottom Bar quick triggers
  if (mobileSearchBtn) {
    mobileSearchBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      headerSearchBar.classList.add('active');
      setTimeout(() => liveSearchInput.focus(), 180);
    });
  }

  // Close open drawers/modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (mainNav.classList.contains('open')) closeMobileNav();
    if (productModalBackdrop.classList.contains('open')) closeQuickViewModal();
    if (bookingConfirmationModal.classList.contains('open')) {
      bookingConfirmationModal.classList.remove('open');
      document.body.style.overflow = '';
    }
    if (rxGuideModal.classList.contains('open')) {
      rxGuideModal.classList.remove('open');
      document.body.style.overflow = '';
    }
    if (headerSearchBar.classList.contains('active')) {
      headerSearchBar.classList.remove('active');
    }
  });

  // ==========================================================================
  // FAQ Accordion
  // ==========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ==========================================================================
  // Contact & Newsletter Forms
  // ==========================================================================
  const contactInquiryForm = document.getElementById('contactInquiryForm');
  contactInquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    showToast(`Thank you, ${name}! Your inquiry has been sent to our opticians.`);
    contactInquiryForm.reset();
  });

  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Welcome to the Nayra Vision Insider newsletter!');
    newsletterForm.reset();
  });

  // ==========================================================================
  // Toast Notification Utility
  // ==========================================================================
  let toastTimeout = null;
  function showToast(msg) {
    if (toastTimeout) clearTimeout(toastTimeout);
    toastMessage.textContent = msg;
    toastNotification.classList.add('show');
    toastTimeout = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 3200);
  }

  // --- Initial Render ---
  renderProducts();
});
