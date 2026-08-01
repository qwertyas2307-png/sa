/* =========================================================
   SAKURA.JS — ambient falling petals
   Call initSakura() once per page (auto-runs on DOMContentLoaded).
   Respects prefers-reduced-motion.
   ========================================================= */

(function(){
  const PETAL_COLORS = ['#ffb3c9', '#ff8fab', '#ffd3e1', '#f3c77e'];

  function petalSVG(color){
    return `<svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 0C9 0 13 4 13 8C13 11 11 13 9 18C7 13 5 11 5 8C5 4 9 0 9 0Z" fill="${color}"/>
    </svg>`;
  }

  function initSakura(count){
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let layer = document.getElementById('sakura-layer');
    if(!layer){
      layer = document.createElement('div');
      layer.id = 'sakura-layer';
      document.body.prepend(layer);
    }
    if(reduced) return; // no animated petals for reduced motion users

    const total = count || (window.innerWidth < 600 ? 10 : 18);
    for(let i=0;i<total;i++){
      const petal = document.createElement('div');
      petal.className = 'petal';
      const color = PETAL_COLORS[Math.floor(Math.random()*PETAL_COLORS.length)];
      const size = 12 + Math.random()*12;
      const left = Math.random()*100;
      const duration = 8 + Math.random()*9;
      const delay = Math.random()*10;
      const drift = (Math.random()*120 - 60) + 'px';

      petal.style.left = left + 'vw';
      petal.style.width = size + 'px';
      petal.style.setProperty('--drift', drift);
      petal.style.animationDuration = duration + 's';
      petal.style.animationDelay = -delay + 's';
      petal.innerHTML = petalSVG(color);
      layer.appendChild(petal);
    }
  }

  window.initSakura = initSakura;
  document.addEventListener('DOMContentLoaded', () => initSakura());
})();
