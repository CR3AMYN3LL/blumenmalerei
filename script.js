// Großansicht der Galerie
const box = document.getElementById('lightbox');
const boxImg = document.getElementById('lightbox-img');
let views = [], pos = 0, title = '';

function show(i) {
  pos = (i + views.length) % views.length;
  boxImg.src = views[pos];
  boxImg.alt = `${title}, Ansicht ${pos + 1}`;
  document.getElementById('lightbox-count').textContent = `${pos + 1} von ${views.length}`;
}

document.querySelectorAll('.work-photo').forEach(link => {
  link.addEventListener('click', e => {
    if (!box.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    views = link.dataset.views.split('|');
    title = link.dataset.title;
    document.getElementById('lightbox-title').textContent = title;
    document.querySelector('.lightbox-nav').hidden = views.length < 2;
    show(0);
    box.showModal();
  });
});
document.getElementById('lightbox-prev').addEventListener('click', () => show(pos - 1));
document.getElementById('lightbox-next').addEventListener('click', () => show(pos + 1));
document.getElementById('lightbox-close').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('keydown', e => {
  if (views.length < 2) return;
  if (e.key === 'ArrowLeft') show(pos - 1);
  if (e.key === 'ArrowRight') show(pos + 1);
});

// Cookie-Hinweis
const banner = document.getElementById('cookie-banner');
const KEY = 'cookie-hinweis-gelesen';
let seen = false;
try { seen = localStorage.getItem(KEY) === 'ja'; } catch {}
banner.hidden = seen;
document.getElementById('cookie-ok').addEventListener('click', () => {
  banner.hidden = true;
  try { localStorage.setItem(KEY, 'ja'); } catch {}
});
document.getElementById('cookie-open').addEventListener('click', () => { banner.hidden = false; });
