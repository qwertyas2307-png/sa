/* =========================================================
   ORBIT.JS — floating photo bubble engine
   ========================================================= */

const FACE_EMOJIS = ['🌸','💕','😊','🌙','☕','🌊','✨','😄'];

function bubbleInner(photo, index){
  if(photo.img){
    return `<img src="${photo.img}" alt="${escapeHTML(photo.caption||'')}">`;
  }
  const emoji = photo.emoji || FACE_EMOJIS[index % FACE_EMOJIS.length];
  return `<div class="placeholder-face">${emoji}</div>`;
}

/**
 * Scatter mode: photos gently float at semi-random positions.
 * Deterministic-ish layout so it looks intentional, not chaotic.
 */
function renderScatterOrbit(stageEl, photos){
  stageEl.innerHTML = '';
  const layouts = [
    {x:14, y:14, size:96, rot:-8},
    {x:60, y:6,  size:104, rot:6},
    {x:8,  y:52, size:88,  rot:-5},
    {x:38, y:38, size:128, rot:3},
    {x:70, y:52, size:96,  rot:8},
    {x:44, y:76, size:100, rot:-6},
    {x:80, y:80, size:84,  rot:5},
    {x:18, y:88, size:88,  rot:-4},
  ];

  photos.forEach((photo, i) => {
    const layout = layouts[i % layouts.length];
    const bubble = document.createElement('button');
    bubble.className = 'photo-bubble';
    bubble.type = 'button';
    bubble.style.setProperty('--bubble-size', layout.size + 'px');
    bubble.style.left = layout.x + '%';
    bubble.style.top = layout.y + '%';
    bubble.style.setProperty('--rot', layout.rot + 'deg');
    bubble.style.animationDuration = (5 + (i % 4)) + 's';
    bubble.style.animationDelay = -(i * 0.7) + 's';
    bubble.setAttribute('aria-label', photo.caption || `Foto ${i+1}`);
    bubble.innerHTML = bubbleInner(photo, i);
    bubble.addEventListener('click', () => openLightbox(photo, i));
    stageEl.appendChild(bubble);
  });
}

/**
 * Circle mode: photos travel around the stage centre on
 * independent rings (used for the bonus "Orbit Cinta" page).
 */
function renderCircleOrbit(stageEl, photos){
  stageEl.innerHTML = '<div class="orbit-center">💗</div>';
  const radii = [110, 160, 210];

  photos.forEach((photo, i) => {
    const radius = radii[i % radii.length] + (Math.floor(i / radii.length) * 14);
    const duration = 18 + (i % 3) * 8;
    const startAngle = (360 / photos.length) * i;

    const ring = document.createElement('div');
    ring.className = 'orbit-ring';
    ring.style.width = ring.style.height = radius * 2 + 'px';
    ring.style.animationDuration = duration + 's';
    ring.style.animationDirection = i % 2 ? 'reverse' : 'normal';
    ring.style.transform = `translate(-50%,-50%) rotate(${startAngle}deg)`;

    const bubble = document.createElement('button');
    bubble.className = 'photo-bubble';
    bubble.type = 'button';
    bubble.style.setProperty('--bubble-size', '76px');
    bubble.style.left = radius + 'px';
    bubble.style.top = '0px';
    bubble.style.transform = 'translate(-50%,-50%)';
    bubble.style.setProperty('--ring-duration', duration + 's');
    bubble.style.animationDirection = i % 2 ? 'reverse' : 'normal';
    bubble.setAttribute('aria-label', photo.caption || `Foto ${i+1}`);
    bubble.innerHTML = bubbleInner(photo, i);
    bubble.addEventListener('click', () => openLightbox(photo, i));

    ring.appendChild(bubble);
    stageEl.appendChild(ring);
  });
}

function initOrbit(stageEl, photos, mode='scatter'){
  if(!photos || !photos.length){
    stageEl.innerHTML = `<p style="text-align:center;color:var(--ink-soft);margin-top:40px;">
      Belum ada foto. Tambahkan lewat dashboard admin ya 💌
    </p>`;
    return;
  }
  if(mode === 'circle') renderCircleOrbit(stageEl, photos);
  else renderScatterOrbit(stageEl, photos);
}

/* ---------- shared lightbox ---------- */
function ensureLightbox(){
  let lb = document.querySelector('.lightbox');
  if(lb) return lb;
  lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = `
    <div class="lightbox-card">
      <div class="lightbox-photo"></div>
      <div class="lightbox-caption"></div>
      <button class="btn ghost" type="button" data-close>Tutup</button>
    </div>`;
  document.body.appendChild(lb);
  lb.addEventListener('click', (e) => {
    if(e.target === lb || e.target.hasAttribute('data-close')) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeLightbox();
  });
  return lb;
}

function openLightbox(photo, index){
  const lb = ensureLightbox();
  const photoEl = lb.querySelector('.lightbox-photo');
  const capEl = lb.querySelector('.lightbox-caption');
  photoEl.innerHTML = photo.img
    ? `<img src="${photo.img}" alt="">`
    : (photo.emoji || FACE_EMOJIS[index % FACE_EMOJIS.length]);
  capEl.textContent = photo.caption || '';
  lb.classList.add('open');
}

function closeLightbox(){
  const lb = document.querySelector('.lightbox');
  if(lb) lb.classList.remove('open');
}
