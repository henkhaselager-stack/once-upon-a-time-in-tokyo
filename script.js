const POEM = [
  [
    "Er was eens een heilige man,",
    "die met zijn paard door de wolken kan.",
    "Naar de maan, hoog in het zwart,",
    "daar landde hij met pak en met hart."
  ],
  [
    "Op de maan staat geen schoorsteen,",
    "dus ging de Sint op pad, alleen.",
    "Hij strooide pepernoten in het zand,",
    "met een grote zak in zijn rechterhand."
  ],
  [
    "De maan keek toe, zo koud en zo stil,",
    "toen klonk er een belletje, fijn en schril.",
    "„Pakjesavond!“ riep een stem uit de nacht,",
    "voor alle kinderen — ook die hier wacht."
  ],
  [
    "In Tokio brandde een lampje nog,",
    "bij een kindje dat stil in zijn bedje lag.",
    "Geen schoorsteen daar, maar wel een raam:",
    "dus de Sint vloog erheen — wat een naam!"
  ],
  [
    "Hij gleed door het raam, zacht als de wind,",
    "en legde een pakje op het kussen, bemind.",
    "Een trein, een pop, een pak stroopwafel zoet —",
    "alles lag klaar, precies zoals het moet."
  ],
  [
    "Dus kijk vannacht eens naar de maan,",
    "daar staat een Sint met zijn mijter aan.",
    "Hij groet Tokio vanop zijn plek:",
    "slaap lekker, lief kind — tot het volgende pak!"
  ]
];

const splash = document.getElementById('splash');
const reader = document.getElementById('reader');
const track = document.getElementById('track');
const dotsBox = document.getElementById('dots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const startBtn = document.getElementById('startBtn');
const musicBtn = document.getElementById('musicBtn');
const music = document.getElementById('music');
const toast = document.getElementById('toast');

let index = 0;
const total = POEM.length;

POEM.forEach((lines, i) => {
  const page = document.createElement('div');
  page.className = 'page';

  const panel = document.createElement('div');
  panel.className = 'panel';
  const num = document.createElement('div');
  num.className = 'pagenum';
  num.textContent = `PANEEL ${i + 1} / ${total}`;
  const linesBox = document.createElement('div');
  linesBox.className = 'lines';
  lines.forEach(line => {
    const p = document.createElement('p');
    p.textContent = line;
    linesBox.appendChild(p);
  });
  panel.appendChild(num);
  panel.appendChild(linesBox);

  if (i === total - 1) {
    const actions = document.createElement('div');
    actions.className = 'panel-actions';
    const waText = encodeURIComponent(
      `🕯️ Once Upon A Time in Tokio — een Sinterklaasgedicht in 6 panelen. Lees het hier: ${location.href}`
    );
    const wa = document.createElement('a');
    wa.className = 'share-btn';
    wa.href = `https://wa.me/?text=${waText}`;
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.textContent = '📲 DEEL VIA WHATSAPP';
    const copy = document.createElement('button');
    copy.className = 'share-btn';
    copy.id = 'copyBtn';
    copy.type = 'button';
    copy.textContent = '🔗 KOPIEER LINK';
    actions.appendChild(wa);
    actions.appendChild(copy);
    panel.appendChild(actions);
  }

  page.appendChild(panel);
  track.appendChild(page);

  const dot = document.createElement('button');
  dot.className = 'dot';
  dot.type = 'button';
  dot.setAttribute('aria-label', `Ga naar paneel ${i + 1}`);
  dot.addEventListener('click', () => goTo(i));
  dotsBox.appendChild(dot);
});

function goTo(i) {
  index = Math.max(0, Math.min(total - 1, i));
  track.style.transform = `translateX(-${index * 100}%)`;
  if (!splash.classList.contains('active')) {
    history.replaceState(null, '', '#' + (index + 1));
  }
  Array.from(track.children).forEach((page, j) => {
    page.classList.remove('active');
    if (j === index) {
      void page.offsetWidth;
      page.classList.add('active');
    }
  });
  Array.from(dotsBox.children).forEach((dot, j) => dot.classList.toggle('on', j === index));
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === total - 1;
  if (navigator.vibrate) navigator.vibrate(12);
}

let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function setMusicIcon() {
  musicBtn.textContent = music.paused ? '🔇' : '🔊';
}

function start() {
  splash.classList.remove('active');
  reader.classList.add('active');
  goTo(0);
  music.play().catch(() => {});
}

startBtn.addEventListener('click', start);
prevBtn.addEventListener('click', () => goTo(index - 1));
nextBtn.addEventListener('click', () => goTo(index + 1));

musicBtn.addEventListener('click', () => {
  if (music.paused) music.play().catch(() => showToast('Plaats je Suno-track als music.mp3 naast index.html'));
  else music.pause();
});
music.addEventListener('play', setMusicIcon);
music.addEventListener('pause', setMusicIcon);

document.addEventListener('click', e => {
  if (e.target && e.target.id === 'copyBtn') {
    navigator.clipboard.writeText(location.href)
      .then(() => showToast('Link gekopieerd — plak hem in WhatsApp!'))
      .catch(() => showToast(location.href));
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') {
    if (splash.classList.contains('active')) start();
    else goTo(index + 1);
  }
  if (e.key === 'ArrowLeft' && !splash.classList.contains('active')) goTo(index - 1);
});

let startX = null;
let startY = null;

function swipeStart(x, y) {
  startX = x;
  startY = y;
}

function swipeEnd(x, y) {
  if (startX === null) return;
  const dx = x - startX;
  const dy = y - startY;
  startX = null;
  if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
  if (splash.classList.contains('active')) {
    if (dx < 0) start();
  } else if (dx < 0) {
    goTo(index + 1);
  } else {
    goTo(index - 1);
  }
}

document.addEventListener('touchstart', e => {
  swipeStart(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });
document.addEventListener('touchend', e => {
  swipeEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
}, { passive: true });
document.addEventListener('mousedown', e => swipeStart(e.clientX, e.clientY));
document.addEventListener('mouseup', e => swipeEnd(e.clientX, e.clientY));

function hashPanel() {
  const m = location.hash.match(/^#(\d+)$/);
  return m ? Math.max(1, Math.min(total, parseInt(m[1], 10))) : null;
}

window.addEventListener('hashchange', () => {
  const n = hashPanel();
  if (n !== null && !splash.classList.contains('active')) goTo(n - 1);
});

goTo(0);
const deep = hashPanel();
if (deep !== null) {
  start();
  goTo(deep - 1);
}
