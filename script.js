const CITIES = [
  { name: "Tokio", flag: "🇯🇵", bg: "assets/cities/tokyo.svg" },
  { name: "Amsterdam", flag: "🇳🇱", bg: "assets/cities/amsterdam.svg" },
  { name: "Accra", flag: "🇬🇭", bg: "assets/cities/accra.svg" },
  { name: "Parijs", flag: "🇫🇷", bg: "assets/cities/paris.svg" },
  { name: "Dubai", flag: "🇦🇪", bg: "assets/cities/dubai.svg" },
  { name: "Londen", flag: "🇬🇧", bg: "assets/cities/london.svg" },
  { name: "Milaan", flag: "🇮🇹", bg: "assets/cities/milan.svg" },
  { name: "Barcelona", flag: "🇪🇸", bg: "assets/cities/barcelona.svg" },
  { name: "Berlijn", flag: "🇩🇪", bg: "assets/cities/berlin.svg" },
  { name: "Lissabon", flag: "🇵🇹", bg: "assets/cities/lisbon.svg" },
  { name: "Los Angeles", flag: "🇺🇸", bg: "assets/cities/losangeles.svg" },
  { name: "Osaka", flag: "🇯🇵", bg: "assets/cities/osaka.svg" }
];

const POEM = [
  [
    "Once upon a time...",
    "bij het allereerste shot,",
    "besloot jij als regisseur:",
    "ik kies mijn eigen lot."
  ],
  [
    "Bigger than life.",
    "Schrijf ik mijn eigen verhaal,",
    "van begin tot eind.",
    "Op het ritme dat ik bepaal."
  ],
  [
    "Let the world be MY stage",
    "Elke stad een decor.",
    "Ik wil alles intens beleven",
    "Altijd dromen van more"
  ],
  [
    "Zijn hele wereld:",
    "met eigen handen gebouwd.",
    "9 jaar door beulen,",
    "Dit is nu vertrouwd"
  ],
  [
    "Altijd aan het grinden,",
    "altijd in de weer.",
    "Maar wie nooit even stilstaat,",
    "ziet het moois niet meer."
  ],
  [
    "Geen moment rust.",
    "Dat is de tol van de roem.",
    "Altijd willen presteren",
    "Je hebt geen lol van je poen."
  ],
  [
    "Terwijl het er allemaal is",
    "Het hing al in het zicht.",
    "Je hoeft niet alles zelf te maken,",
    "dat is waar ik nu over dicht."
  ],
  [
    "Sint zegt: kijk eens om je heen.",
    "Feel The Force van dit moment",
    "precies op deze plek.",
    "Is alle energie al present"
  ],
  [
    "Kun je in het moment leven?",
    "Kun je hier even stilstaan?",
    "Kun je even goed kijken,",
    "En neem je dit van mij aan?"
  ],
  [
    "Keep It Simple Stupid",
    "Kus en geniet van klein",
    "Al het moois zit van binnen",
    "Dat houdt het echt fijn"
  ],
  [
    "Dus mijn cadeau dit jaar:",
    "een meditatief event.",
    "Gedachten even helemaal los.",
    "Helemaal Zen, in het moment"
  ],
  [
    "Hier word je één",
    "met het mooiste maakproces:",
    "je eigen herinneringen.",
    "je eigen plek, no more mess"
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
const miniTitle = document.getElementById('miniTitle');

let index = 0;
const total = POEM.length;

POEM.forEach((lines, i) => {
  const city = CITIES[i];
  const page = document.createElement('div');
  page.className = 'page';
  page.style.backgroundImage = `url('${city.bg}')`;

  const panel = document.createElement('div');
  panel.className = 'panel';
  const num = document.createElement('div');
  num.className = 'pagenum';
  num.textContent = `PANEEL ${i + 1} / ${total} · ${city.name.toUpperCase()} ${city.flag}`;
  const cityTitle = document.createElement('div');
  cityTitle.className = 'city-title';
  cityTitle.textContent = `ONCE UPON A TIME IN ${city.name.toUpperCase()}`;
  const linesBox = document.createElement('div');
  linesBox.className = 'lines';
  lines.forEach(line => {
    const p = document.createElement('p');
    p.textContent = line;
    linesBox.appendChild(p);
  });
  panel.appendChild(num);
  panel.appendChild(cityTitle);
  panel.appendChild(linesBox);

  if (i === total - 1) {
    const actions = document.createElement('div');
    actions.className = 'panel-actions';
    const waText = encodeURIComponent(
      `🕯️ Once Upon A Time in Tokio — een Sinterklaasgedicht rond de wereld in 12 panelen. Lees het hier: ${location.href}`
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
    const qrBox = document.createElement('div');
    qrBox.className = 'qr-box';
    const qrImg = document.createElement('img');
    qrImg.src = 'assets/qr-code.png';
    qrImg.alt = 'QR-code naar het gedicht';
    const qrLabel = document.createElement('span');
    qrLabel.textContent = 'scan voor het gedicht';
    qrBox.appendChild(qrImg);
    qrBox.appendChild(qrLabel);
    actions.appendChild(qrBox);
    panel.appendChild(actions);
  }

  page.appendChild(panel);
  track.appendChild(page);

  const dot = document.createElement('button');
  dot.className = 'dot';
  dot.type = 'button';
  dot.setAttribute('aria-label', `Ga naar ${city.name}`);
  dot.addEventListener('click', () => goTo(i));
  dotsBox.appendChild(dot);
});

function goTo(i) {
  index = Math.max(0, Math.min(total - 1, i));
  track.style.transform = `translateX(-${index * 100}%)`;
  if (!splash.classList.contains('active')) {
    history.replaceState(null, '', '#' + (index + 1));
  }
  if (miniTitle) miniTitle.textContent = `ONCE UPON A TIME IN ${CITIES[index].name.toUpperCase()}`;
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
  goTo(index);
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

music.play().catch(() => {});
const tryPlay = () => music.play().catch(() => {});
document.addEventListener('pointerdown', tryPlay, { once: true });
document.addEventListener('touchstart', tryPlay, { once: true });
