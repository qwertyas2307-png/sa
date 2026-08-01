/* =========================================================
   GALLERY.JS — page controller for pages/gallery.html
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('orbit-stage');
  const photos = LoveData.getPhotos();
  initOrbit(stage, photos, 'scatter');

  const captionEl = document.getElementById('gallery-caption');
  if(captionEl){
    const s = LoveData.getSettings();
    captionEl.innerHTML = `<span class="pin">📌</span>Lucu-lucu ya foto ${escapeHTML(s.partnerName)}, putar terus untuk lihat semuanya.`;
  }
});
