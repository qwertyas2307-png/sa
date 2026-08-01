/* =========================================================
   TIMELINE.JS — page controller for pages/timeline.html
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('timeline-list');
  const items = LoveData.getTimeline()
    .slice()
    .sort((a,b) => new Date(a.date) - new Date(b.date));

  if(!items.length){
    list.innerHTML = `<p style="color:var(--ink-soft);">Belum ada kenangan ditambahkan. Isi lewat dashboard admin ya 💌</p>`;
    return;
  }

  list.innerHTML = items.map(item => `
    <li class="timeline-item">
      <div class="timeline-date">${formatIndoDate(item.date)}</div>
      <div class="timeline-card">
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.desc)}</p>
      </div>
    </li>
  `).join('');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in-view'); });
  }, { threshold: 0.2 });

  list.querySelectorAll('.timeline-item').forEach(el => io.observe(el));
});
