/* =========================================================
   ENDING.JS — page controller for pages/ending.html
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const s = LoveData.getSettings();
  const nameEl = document.getElementById('ending-name');
  if(nameEl) nameEl.textContent = s.partnerName;

  const burstLayer = document.getElementById('burst-layer');
  const burstBtn = document.getElementById('burst-btn');

  function spawnHearts(){
    const hearts = ['💗','💕','💖','🌸','✨'];
    for(let i=0;i<24;i++){
      const h = document.createElement('div');
      h.className = 'burst-heart';
      h.textContent = hearts[Math.floor(Math.random()*hearts.length)];
      h.style.left = (10 + Math.random()*80) + 'vw';
      h.style.bottom = (Math.random()*20) + 'vh';
      h.style.animationDelay = (Math.random()*0.4) + 's';
      burstLayer.appendChild(h);
      setTimeout(() => h.remove(), 2200);
    }
  }

  burstBtn.addEventListener('click', spawnHearts);
  setTimeout(spawnHearts, 400);
});
