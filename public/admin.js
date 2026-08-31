let GALLERY_DATA = { tabs: [], images: {} };
let currentTab = null;
let dragFrom = null;
let dirty = false;

const tabsEl = document.getElementById('admin-tabs');
const galleryEl = document.getElementById('admin-gallery');
const statusEl = document.getElementById('admin-status');
const saveBtn = document.getElementById('save-btn');

function getPassword() {
  let pw = sessionStorage.getItem('adminPassword');
  if (!pw) {
    pw = prompt('Admin password:') || '';
    sessionStorage.setItem('adminPassword', pw);
  }
  return pw;
}

function setStatus(msg, kind) {
  statusEl.textContent = msg;
  statusEl.className = 'admin-status' + (kind ? ' ' + kind : '');
}

function setDirty(value) {
  dirty = value;
  saveBtn.disabled = !dirty;
}

function renderTabs() {
  tabsEl.innerHTML = GALLERY_DATA.tabs.map(tab => `
    <button class="tab${tab.id === currentTab ? ' active' : ''}" data-tab="${tab.id}">${tab.label}</button>
  `).join('');

  tabsEl.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      if (dirty && !confirm('Discard unsaved changes to this gallery?')) return;
      currentTab = btn.dataset.tab;
      renderTabs();
      renderGallery();
      setDirty(false);
      setStatus('');
    });
  });
}

function renderGallery() {
  const files = GALLERY_DATA.images[currentTab] || [];
  galleryEl.innerHTML = files.map((file, i) => `
    <div class="gallery-item" draggable="true" data-index="${i}">
      <span class="order-badge">${i + 1}</span>
      <img src="images/thumbs/${currentTab}/${encodeURIComponent(file)}" alt="" loading="lazy">
    </div>
  `).join('');

  galleryEl.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('dragstart', () => {
      dragFrom = parseInt(item.dataset.index);
      item.classList.add('dragging');
    });
    item.addEventListener('dragend', () => {
      item.classList.remove('dragging');
    });
    item.addEventListener('dragover', e => {
      e.preventDefault();
      item.classList.add('drag-over');
    });
    item.addEventListener('dragleave', () => {
      item.classList.remove('drag-over');
    });
    item.addEventListener('drop', e => {
      e.preventDefault();
      item.classList.remove('drag-over');
      const dragTo = parseInt(item.dataset.index);
      if (dragFrom === null || dragFrom === dragTo) return;
      const files = GALLERY_DATA.images[currentTab];
      const [moved] = files.splice(dragFrom, 1);
      files.splice(dragTo, 0, moved);
      dragFrom = null;
      renderGallery();
      setDirty(true);
      setStatus('');
    });
  });
}

saveBtn.addEventListener('click', async () => {
  const password = getPassword();
  setStatus('Saving…');
  try {
    const res = await fetch(`/api/order/${currentTab}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': password
      },
      body: JSON.stringify({ order: GALLERY_DATA.images[currentTab] })
    });
    if (res.status === 401) {
      sessionStorage.removeItem('adminPassword');
      setStatus('Wrong password — try saving again.', 'error');
      return;
    }
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setStatus(body.error || 'Save failed', 'error');
      return;
    }
    setDirty(false);
    setStatus('Saved.', 'success');
  } catch (err) {
    setStatus('Save failed: ' + err.message, 'error');
  }
});

async function init() {
  const res = await fetch('data/order.json', { cache: 'no-store' });
  GALLERY_DATA = await res.json();
  currentTab = GALLERY_DATA.tabs[0]?.id;
  renderTabs();
  renderGallery();
}

init();
