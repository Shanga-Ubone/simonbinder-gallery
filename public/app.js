let GALLERY_DATA = { tabs: [], images: {} };
let currentTab = null;
let currentIndex = 0;
const overlay = document.getElementById('lightbox-overlay');
const lbImg = document.getElementById('lb-img');
const tabsEl = document.querySelector('.tabs');

function renderTabs() {
  tabsEl.innerHTML = GALLERY_DATA.tabs.map(tab => `
    <button class="tab${tab.id === currentTab ? ' active' : ''}" data-tab="${tab.id}">${tab.label}</button>
  `).join('');

  tabsEl.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentTab = btn.dataset.tab;
      renderTabs();
      renderGallery(currentTab);
      window.scrollTo(0, 0);
    });
  });
}

let lastCols = null;

function getColumnCount(gallery) {
  const value = getComputedStyle(gallery).getPropertyValue('--cols');
  return parseInt(value, 10) || 1;
}

function renderGallery(tab) {
  const gallery = document.getElementById('gallery');
  const files = GALLERY_DATA.images[tab] || [];
  const cols = getColumnCount(gallery);
  lastCols = cols;

  const columns = Array.from({ length: cols }, () => []);
  files.forEach((file, i) => {
    columns[i % cols].push(`
      <div class="gallery-item" data-index="${i}" data-tab="${tab}">
        <img src="images/thumbs/${tab}/${encodeURIComponent(file)}" alt="" loading="lazy">
      </div>
    `);
  });

  gallery.innerHTML = columns.map(col => `
    <div class="gallery-column">${col.join('')}</div>
  `).join('');

  gallery.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      openLightbox(tab, parseInt(item.dataset.index));
    });
  });
}

function openLightbox(tab, index) {
  currentTab = tab;
  currentIndex = index;
  showLightboxImage();
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function showLightboxImage() {
  const file = GALLERY_DATA.images[currentTab][currentIndex];
  lbImg.classList.remove('loaded');
  lbImg.src = '';
  lbImg.onload = () => lbImg.classList.add('loaded');
  lbImg.src = `images/${currentTab}/${encodeURIComponent(file)}`;
}

function closeLightbox() {
  overlay.classList.add('hidden');
  document.body.style.overflow = '';
  lbImg.src = '';
}

function navigate(dir) {
  const total = GALLERY_DATA.images[currentTab].length;
  currentIndex = (currentIndex + dir + total) % total;
  showLightboxImage();
}

document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => navigate(-1));
document.getElementById('lb-next').addEventListener('click', () => navigate(1));

overlay.addEventListener('click', e => {
  if (e.target === overlay || e.target === document.getElementById('lb-img-wrap')) {
    closeLightbox();
  }
});

document.addEventListener('keydown', e => {
  if (overlay.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigate(-1);
  if (e.key === 'ArrowRight') navigate(1);
});

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const gallery = document.getElementById('gallery');
    if (!currentTab || getColumnCount(gallery) === lastCols) return;
    renderGallery(currentTab);
  }, 150);
});

async function init() {
  const res = await fetch('data/order.json', { cache: 'no-store' });
  GALLERY_DATA = await res.json();
  currentTab = GALLERY_DATA.tabs[0]?.id;
  renderTabs();
  renderGallery(currentTab);
}

init();
