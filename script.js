// Hero Slideshow
const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
const heroDots = Array.from(document.querySelectorAll('.hero-dot'));
let currentHero = 0;
let heroTimer = null;

function setHeroSlide(index) {
  currentHero = index % heroSlides.length;
  heroSlides.forEach((slide, i) => slide.classList.toggle('is-active', i === currentHero));
  heroDots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentHero));
}

function startHeroAuto() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    setHeroSlide((currentHero + 1) % heroSlides.length);
  }, 5500);
}

heroDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    setHeroSlide(Number(dot.dataset.slide));
    startHeroAuto();
  });
});
startHeroAuto();

// Mobile Drawer
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('is-open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

mobileDrawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.remove('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Garment Card View Switcher (Front / Back / On Model)
document.querySelectorAll('.product-card').forEach((card) => {
  const buttons = card.querySelectorAll('.view-btn');
  const images = card.querySelectorAll('.product-img');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
      images.forEach((img) => img.classList.toggle('is-visible', img.dataset.view === target));
    });
  });
});

// Quick-Access Collection Pills
const filterPills = document.querySelectorAll('.pill-group .pill');
const productCards = document.querySelectorAll('.product-card');

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const filter = pill.dataset.filter;
    filterPills.forEach((p) => {
      p.classList.toggle('is-active', p === pill);
      p.setAttribute('aria-selected', String(p === pill));
    });

    productCards.forEach((card) => {
      if (filter === 'all') {
        card.classList.remove('is-hidden');
      } else if (filter === 'black' || filter === 'white') {
        card.classList.toggle('is-hidden', card.dataset.color !== filter);
      } else if (filter === 'front' || filter === 'back') {
        card.classList.remove('is-hidden');
        const targetBtn = card.querySelector(`.view-btn[data-target="${filter}"]`);
        if (targetBtn) targetBtn.click();
      }
    });
  });
});

// Garment Detail Modal
const SIZE_CHART = [
  ['Small', '18.8 cm', '56.6 cm', '51.2 cm'],
  ['Medium', '20.9 cm', '58.9 cm', '53.5 cm'],
  ['Large', '21.1 cm', '61.1 cm', '56.6 cm'],
  ['XL', '22.5 cm', '64.2 cm', '60 cm'],
  ['2XL', '24.2 cm', '67.2 cm', '61.7 cm']
];

const PRODUCTS = {
  obsidian: {
    eyebrow: 'DROP 01 / OBSIDIAN BLACK',
    title: 'Championship Boxy Tee — Obsidian',
    price: '₱799',
    desc: 'Cut in a relaxed, boxy drop-shoulder silhouette with a structured ribbed collar. Features the lowercase "first time on earth." chest print and the italicized championship quote across the upper back.',
    images: [
      { src: 'shirts/close/IMG_5186.png', alt: 'Obsidian Tee Front', cover: false },
      { src: 'shirts/close/IMG_5191.png', alt: 'Obsidian Tee Back', cover: false },
      { src: 'other assets/IMG_7927.JPG', alt: 'Obsidian Tee On Model', cover: true },
      { src: 'assets/IMG_7902.jpeg', alt: 'Obsidian Tee Back On Model', cover: true }
    ],
    specs: [
      ['Colorway', 'Obsidian Black'],
      ['Fit', 'Relaxed Boxy / Drop-Shoulder'],
      ['Front Print', 'first time on earth.'],
      ['Back Print', "they act like you can't lose a few games and still win the championship."]
    ]
  },
  bone: {
    eyebrow: 'DROP 01 / BONE WHITE',
    title: 'Championship Boxy Tee — Bone',
    price: '₱799',
    desc: 'Stone-washed off-white heavyweight jersey with deep ink typography. Engineered for everyday ease with wide sleeves and a clean cropped drape.',
    images: [
      { src: 'shirts/close/IMG_5193.png', alt: 'Bone Tee Front', cover: false },
      { src: 'shirts/close/IMG_5196.png', alt: 'Bone Tee Back', cover: false },
      { src: 'other assets/IMG_7835.JPG', alt: 'Bone Tee On Model', cover: true },
      { src: 'other assets/IMG_7829.jpeg', alt: 'Bone Tee Back On Model', cover: true }
    ],
    specs: [
      ['Colorway', 'Bone White / Stone'],
      ['Fit', 'Relaxed Boxy / Drop-Shoulder'],
      ['Front Print', 'first time on earth.'],
      ['Back Print', "they act like you can't lose a few games and still win the championship."]
    ]
  }
};

const garmentModal = document.getElementById('garmentModal');
const modalClose = document.getElementById('modalClose');
const modalMainImg = document.getElementById('modalMainImg');
const modalThumbs = document.getElementById('modalThumbs');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');
const modalSpecs = document.getElementById('modalSpecs');
const modalSizeChart = document.getElementById('modalSizeChart');

function openGarmentModal(key) {
  const item = PRODUCTS[key];
  if (!item) return;

  modalEyebrow.textContent = item.eyebrow;
  modalTitle.textContent = item.title;
  modalPrice.textContent = item.price;
  modalDesc.textContent = item.desc;

  modalSpecs.innerHTML = item.specs
    .map(([k, v]) => `<div class="modal-spec-row"><span class="spec-key">${k}</span><span class="spec-val">${v}</span></div>`)
    .join('');

  modalSizeChart.innerHTML = `
    <div class="size-chart-header">
      <span class="spec-key">Size Chart</span>
      <span class="size-unit">cm</span>
    </div>
    <table class="size-chart-table size-chart-table-compact" aria-label="Garment size chart">
      <thead>
        <tr><th>Size</th><th>Sleeve</th><th>Length</th><th>Width</th></tr>
      </thead>
      <tbody>
        ${SIZE_CHART.map(([s, sl, l, w]) => `<tr><td>${s}</td><td>${sl}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </tbody>
    </table>
  `;

  modalThumbs.innerHTML = '';
  item.images.forEach((img, idx) => {
    const btn = document.createElement('button');
    btn.className = `modal-thumb${idx === 0 ? ' is-active' : ''}`;
    btn.innerHTML = `<img src="${img.src}" alt="${img.alt}" />`;
    btn.addEventListener('click', () => {
      modalMainImg.src = img.src;
      modalMainImg.alt = img.alt;
      modalMainImg.classList.toggle('is-cover', img.cover);
      modalThumbs.querySelectorAll('.modal-thumb').forEach((t) => t.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
    modalThumbs.appendChild(btn);
  });

  modalMainImg.src = item.images[0].src;
  modalMainImg.alt = item.images[0].alt;
  modalMainImg.classList.toggle('is-cover', item.images[0].cover);

  garmentModal.classList.add('is-open');
  garmentModal.setAttribute('aria-hidden', 'false');
}

function closeGarmentModal() {
  garmentModal.classList.remove('is-open');
  garmentModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.inspect-btn').forEach((btn) => {
  btn.addEventListener('click', () => openGarmentModal(btn.dataset.product));
});

modalClose.addEventListener('click', closeGarmentModal);
garmentModal.addEventListener('click', (e) => {
  if (e.target === garmentModal) closeGarmentModal();
});

// Lookbook Archive (Curated 30 frames from assets/ and other assets/)
const LOOKBOOK_FRAMES = [
  { src: 'assets/IMG_7887.JPG', category: 'group', label: 'Frame 01 — Full Capsule Group', featured: true },
  { src: 'assets/IMG_7833.jpeg', category: 'lounge', label: 'Frame 02 — Pool Lounge Duo' },
  { src: 'other assets/IMG_7829.jpeg', category: 'lounge', label: 'Frame 03 — Pool Table Back Print' },
  { src: 'assets/IMG_7865.JPG', category: 'studio', label: 'Frame 04 — Bone Tee Studio' },
  { src: 'other assets/IMG_7841.JPG', category: 'lounge', label: 'Frame 05 — Obsidian Pool Lounge' },
  { src: 'assets/IMG_7902.jpeg', category: 'lounge', label: 'Frame 06 — Red Leather Lounge' },
  { src: 'other assets/IMG_7929.JPG', category: 'group', label: 'Frame 07 — Front & Back Obsidian Duo' },
  { src: 'assets/IMG_7915.JPG', category: 'group', label: 'Frame 08 — Contrast Duo' },
  { src: 'assets/IMG_7943.jpeg', category: 'group', label: 'Frame 09 — Obsidian Close-Up' },
  { src: 'other assets/IMG_7936.JPG', category: 'studio', label: 'Frame 10 — Vermeer Gallery Portrait' },
  { src: 'other assets/IMG_7938.JPG', category: 'group', label: 'Frame 11 — Twin Championship Print' },
  { src: 'other assets/IMG_7828.jpeg', category: 'lounge', label: 'Frame 12 — Corner Pocket' },
  { src: 'other assets/IMG_7840.jpeg', category: 'lounge', label: 'Frame 13 — Lounge Wide Frame' },
  { src: 'other assets/IMG_7845.JPG', category: 'lounge', label: 'Frame 14 — Back Statement Study' },
  { src: 'other assets/IMG_7891.JPG', category: 'group', label: 'Frame 15 — High-Angle Quartet' },
  { src: 'other assets/IMG_7898.JPG', category: 'studio', label: 'Frame 16 — Red Stool Study' },
  { src: 'other assets/IMG_7901.jpeg', category: 'lounge', label: 'Frame 17 — Leather Sofa Front' },
  { src: 'other assets/IMG_7939.JPG', category: 'studio', label: 'Frame 18 — Studio Flash Portrait' },
  { src: 'other assets/IMG_7942.JPG', category: 'lounge', label: 'Frame 19 — After Hours Flash' },
  { src: 'assets/IMG_7837.jpeg', category: 'lounge', label: 'Frame 20 — Lounge Editorial' },
  { src: 'assets/IMG_7843.JPG', category: 'studio', label: 'Frame 21 — Studio Frame' },
  { src: 'assets/IMG_7890.JPG', category: 'studio', label: 'Frame 22 — Studio Portrait' },
  { src: 'assets/IMG_7895.JPG', category: 'studio', label: 'Frame 23 — Fit Study' },
  { src: 'assets/IMG_7905.jpeg', category: 'lounge', label: 'Frame 24 — Sofa Campaign' },
  { src: 'assets/IMG_7911.JPG', category: 'studio', label: 'Frame 25 — Capsule Silhouette' },
  { src: 'assets/IMG_7914.JPG', category: 'group', label: 'Frame 26 — Editorial Pair' },
  { src: 'assets/IMG_7927.JPG', category: 'studio', label: 'Frame 27 — Back Print Study' },
  { src: 'assets/IMG_7933.JPG', category: 'studio', label: 'Frame 28 — Studio Motion' },
  { src: 'assets/IMG_7934.JPG', category: 'lounge', label: 'Frame 29 — Evening Lounge' },
  { src: 'assets/IMG_7937.JPG', category: 'group', label: 'Frame 30 — Drop 01 Archive' }
];

const lookbookGrid = document.getElementById('lookbookGrid');
const lbFilters = document.querySelectorAll('.lb-filter');
let activeFrames = [...LOOKBOOK_FRAMES];
let currentLbIndex = 0;

function renderLookbook(filter = 'all') {
  activeFrames = filter === 'all'
    ? [...LOOKBOOK_FRAMES]
    : LOOKBOOK_FRAMES.filter((f) => f.category === filter);

  lookbookGrid.innerHTML = '';
  activeFrames.forEach((frame, index) => {
    const el = document.createElement('div');
    el.className = `lookbook-item${frame.featured && filter === 'all' ? ' is-featured' : ''}`;
    el.innerHTML = `
      <img src="${frame.src}" alt="${frame.label}" loading="lazy" />
      <div class="lookbook-overlay">${frame.label}</div>
    `;
    el.addEventListener('click', () => openLightbox(index));
    lookbookGrid.appendChild(el);
  });
}

lbFilters.forEach((btn) => {
  btn.addEventListener('click', () => {
    lbFilters.forEach((b) => b.classList.toggle('is-active', b === btn));
    renderLookbook(btn.dataset.lb);
  });
});

renderLookbook('all');

// Lightbox
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');

function openLightbox(index) {
  currentLbIndex = index;
  updateLightbox();
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function updateLightbox() {
  const frame = activeFrames[currentLbIndex];
  if (!frame) return;
  lbImg.src = frame.src;
  lbImg.alt = frame.label;
  lbCaption.textContent = `${frame.label} (${currentLbIndex + 1} / ${activeFrames.length})`;
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', () => {
  currentLbIndex = (currentLbIndex - 1 + activeFrames.length) % activeFrames.length;
  updateLightbox();
});
lbNext.addEventListener('click', () => {
  currentLbIndex = (currentLbIndex + 1) % activeFrames.length;
  updateLightbox();
});
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

let touchStartX = 0;
lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 45) {
    if (dx > 0) lbPrev.click();
    else lbNext.click();
  }
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeGarmentModal();
    closeLightbox();
  }
  if (lightbox.classList.contains('is-open')) {
    if (e.key === 'ArrowLeft') lbPrev.click();
    if (e.key === 'ArrowRight') lbNext.click();
  }
});
