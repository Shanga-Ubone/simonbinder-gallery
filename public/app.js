const IMAGES = {
  portfolio: ["13019359994.jpg","13042310363.jpg","13167095633.jpg","13512289395.jpg","13680607055.jpg","14245667540.jpg","14276012305.jpg","14370046349.jpg","14401319689.jpg","14421164879.jpg","14944267690.jpg","14951971209.jpg","150226-0302 - Livingstone - 16-57-49 - IMG_2550.jpg","150718 - Swedish Grand Prix - 08-40-49 - IMG_5584.jpg","150718 - Swedish Grand Prix - 11-20-02 - IMG_5628.jpg","1508 - Trotover - 11-28-47 - IMG_7562.jpg","150826 - Model Shoot - 16-58-44 - IMG_6565.jpg","150826 - Model Shoot - 17-00-51 - IMG_6572.jpg","15083338279.jpg","1509-10 - Chikumbuso - 14-14-03 - IMG_7488.jpg","151110-13 - Western Province - 07-51-37 - IMG_8849.jpg","151110-13 - Western Province - 10-35-06 - IMG_8910.jpg","15132480887.jpg","15236187211.jpg","15255643931.jpg","15406759537.jpg","15864989096.jpg","15888788641.jpg","15890462302.jpg","3 Trees in Botswana.jpg","3252155428.jpg","3483714245.jpg","4605188738.jpg","4627980240.jpg","5381880208.jpg","5381897182.jpg","5381933094.jpg","5527563949.jpg","5528265878.jpg","5717648436.jpg","5800194100.jpg","5851343984.jpg","5855346656.jpg","5891999355.jpg","6346796911.jpg","6370956637.jpg","6370968821.jpg","6380699381.jpg","6531759123.jpg","6532011405.jpg","6532086591.jpg","6904012879.jpg","6909206196.jpg","6909305742.jpg","6915955476.jpg","6916964636.jpg","6935068154.jpg","7051757645.jpg","7051842099.jpg","7074448313.jpg","7074473899.jpg","7173694566.jpg","7206851890.jpg","7518365518.jpg","7634332134.jpg","7717835528.jpg","8136839652.jpg","8136863528.jpg","8217701185.jpg","8218989328.jpg","8335355835.jpg","8335358587.jpg","8336414888.jpg","8349340485.jpg","8350361520.jpg","8350424796.jpg","8355104733.jpg","8361868877.jpg","8363007076.jpg","8363087700.jpg","8363105522.jpg","8365538363.jpg","8403192419.jpg","8428584002.jpg","8451617087.jpg","8691063124.jpg","8752447064.jpg","9176455821.jpg","9192211518.jpg","9204835702.jpg","9536595773.jpg","9641874676.jpg","9703885065.jpg","Baobab at night.jpg","Crew.jpg","Elephant.jpg","Strongman.jpg","Sunset on the Kafue.jpg","Trotover-24.jpg","untitled shoot - 06-35-01 - IMG_9270.jpg"],
  commercial: ["140910 - Portraits with Anna - 14-19-37 - IMG_0806.jpg","140916 - Nawakwi Interview - 11-13-44 - IMG_0988.jpg","141017 - UNICEF Kabwe - 11-20-48 - IMG_1668.jpg","141017 - UNICEF Kabwe - 16-20-34 - IMG_1889.jpg","141023 - UNICEF Heroes Stadium - 00-22-17 - IMG_2912.jpg","141025 - Albie Sachs - 13-04-12 - IMG_3177.jpg","141027 - UNICEF Kaunda Presentation - 11-48-39 - IMG_3228.jpg","141114 - Emerald Auction - 11-13-06 - IMG_8717.jpg","141114 - Emerald Auction - 11-28-30 - IMG_8744.jpg","141114 - Emerald Auction - 11-32-26 - IMG_8768.jpg","141114 - Emerald Auction - 11-34-55 - IMG_8772.jpg","141115-23 - Solwezi Kitwe Events - 18-04-25 - IMG_9339.jpg","141123-5 - Mulungushi Job Creation Conf - 09-50-08 - IMG_9459.jpg","141127 - Chinese Performance - 19-30-26 - IMG_9811.jpg","141216 - Boot Camp - 17-54-15 - IMG_0104.jpg","141216 - Boot Camp - 18-48-23 - IMG_0245.jpg","150111 - State House Golf Tourney - 18-48-06 - IMG_1038.jpg","150111 - State House Golf Tourney - 19-19-31 - IMG_1089.jpg","150111 - State House Golf Tourney - 19-23-24 - IMG_1104.jpg","150111 - State House Golf Tourney - 19-29-58 - IMG_1125.jpg","150114 - Boot Camp - 17-40-50 - IMG_1151.jpg","150123  - Taonga Community School - 14-55-30 - IMG_1344.jpg","150123  - Taonga Community School - 15-11-34 - IMG_1403.jpg","150205 - Nkwazi Magazine - 14-27-12 - IMG_1748.jpg","150205 - Nkwazi Magazine - 14-29-21 - IMG_1757.jpg","150205 - Nkwazi Magazine - 14-33-05 - IMG_1774.jpg","150205 - Nkwazi Magazine - 17-24-44 - IMG_1974.jpg","150207 - Chinese New Year - 09-37-57 - IMG_2080.jpg","150207 - Chinese New Year - 11-06-15 - IMG_2252.jpg","150207 - Chinese New Year - 11-45-32 - IMG_2298.jpg","150304 - Caroline Headshots - 15-27-32 - IMG_2649.jpg","150304 - Caroline Headshots - 15-50-24 - IMG_2692.jpg"]
};

let currentTab = 'portfolio';
let currentIndex = 0;
const overlay = document.getElementById('lightbox-overlay');
const lbImg = document.getElementById('lb-img');

function renderGallery(tab) {
  const gallery = document.getElementById('gallery');
  const folder = tab === 'portfolio' ? 'portfolio' : 'commercial';
  const files = IMAGES[tab];

  gallery.innerHTML = files.map((file, i) => `
    <div class="gallery-item" data-index="${i}" data-tab="${tab}">
      <img src="images/thumbs/${folder}/${encodeURIComponent(file)}" alt="" loading="lazy">
    </div>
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
  const folder = currentTab === 'portfolio' ? 'portfolio' : 'commercial';
  const file = IMAGES[currentTab][currentIndex];
  lbImg.classList.remove('loaded');
  lbImg.src = '';
  lbImg.onload = () => lbImg.classList.add('loaded');
  lbImg.src = `images/${folder}/${encodeURIComponent(file)}`;
}

function closeLightbox() {
  overlay.classList.add('hidden');
  document.body.style.overflow = '';
  lbImg.src = '';
}

function navigate(dir) {
  const total = IMAGES[currentTab].length;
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

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderGallery(tab.dataset.tab);
    window.scrollTo(0, 0);
  });
});

// Initial render
renderGallery('portfolio');
