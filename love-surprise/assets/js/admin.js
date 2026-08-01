/* =========================================================
   ADMIN.JS — controller for dashboard.html
   ========================================================= */

(function(){
  // ---- auth guard ----
  if(sessionStorage.getItem('love_admin_auth') !== 'true'){
    window.location.href = 'login.html';
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {

    document.getElementById('logout-btn').addEventListener('click', () => {
      sessionStorage.removeItem('love_admin_auth');
      window.location.href = 'login.html';
    });

    /* ---------------- tabs ---------------- */
    const tabs = document.querySelectorAll('.dash-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelectorAll('.dash-section').forEach(s => s.classList.remove('active'));
        document.getElementById('section-' + tab.dataset.tab).classList.add('active');
      });
    });

    /* ---------------- settings ---------------- */
    const settings = LoveData.getSettings();
    document.getElementById('set-heroTitle').value = settings.heroTitle;
    document.getElementById('set-heroQuote').value = settings.heroQuote;
    document.getElementById('set-partnerName').value = settings.partnerName;
    document.getElementById('set-password').value = settings.adminPassword;

    document.getElementById('save-settings').addEventListener('click', () => {
      const updated = {
        ...LoveData.getSettings(),
        heroTitle: document.getElementById('set-heroTitle').value.trim() || 'Untuk Orang Tersayang...',
        heroQuote: document.getElementById('set-heroQuote').value.trim(),
        partnerName: document.getElementById('set-partnerName').value.trim() || 'Sayang',
        adminPassword: document.getElementById('set-password').value.trim() || 'sayang123',
      };
      LoveData.setSettings(updated);
      loveToast('Pengaturan disimpan ✅');
    });

    /* ---------------- photos ---------------- */
    let photos = LoveData.getPhotos();
    const photosList = document.getElementById('photos-list');

    function renderPhotos(){
      photosList.innerHTML = photos.map((p, i) => `
        <div class="item-row" data-i="${i}">
          <div class="thumb" data-role="thumb">${p.img ? `<img src="${p.img}">` : (p.emoji || '🌸')}</div>
          <div class="item-fields">
            <input type="text" class="field-caption" placeholder="Keterangan foto" value="${escapeHTML(p.caption||'')}">
            <div class="row2">
              <input type="text" class="field-emoji" placeholder="Emoji placeholder (mis. 💕)" value="${escapeHTML(p.emoji||'')}" style="max-width:160px;">
              <input type="file" class="field-file" accept="image/*" style="flex:1;">
            </div>
          </div>
          <div class="row-actions">
            <button class="icon-btn" data-action="remove" title="Hapus">🗑️</button>
          </div>
        </div>
      `).join('');

      photosList.querySelectorAll('.item-row').forEach(row => {
        const i = Number(row.dataset.i);

        row.querySelector('.field-caption').addEventListener('input', (e) => {
          photos[i].caption = e.target.value;
        });
        row.querySelector('.field-emoji').addEventListener('input', (e) => {
          photos[i].emoji = e.target.value;
          if(!photos[i].img) row.querySelector('[data-role="thumb"]').textContent = e.target.value || '🌸';
        });
        row.querySelector('.field-file').addEventListener('change', (e) => {
          const file = e.target.files[0];
          if(!file) return;
          if(file.size > 1_500_000){
            loveToast('Foto terlalu besar (maks ~1.5MB). Kompres dulu ya 🙏');
            return;
          }
          const reader = new FileReader();
          reader.onload = () => {
            photos[i].img = reader.result;
            row.querySelector('[data-role="thumb"]').innerHTML = `<img src="${reader.result}">`;
          };
          reader.readAsDataURL(file);
        });
        row.querySelector('[data-action="remove"]').addEventListener('click', () => {
          photos.splice(i, 1);
          renderPhotos();
        });
      });
    }
    renderPhotos();

    document.getElementById('add-photo').addEventListener('click', () => {
      photos.push({ id: Date.now(), caption:'', emoji:'💕', img:'' });
      renderPhotos();
    });

    document.getElementById('save-photos').addEventListener('click', () => {
      const ok = LoveData.setPhotos(photos);
      loveToast(ok ? 'Galeri disimpan ✅' : 'Gagal menyimpan — mungkin penyimpanan penuh. Coba kompres foto.');
    });

    /* ---------------- timeline ---------------- */
    let timeline = LoveData.getTimeline();
    const timelineList = document.getElementById('timeline-list-admin');

    function renderTimeline(){
      timelineList.innerHTML = timeline.map((t, i) => `
        <div class="item-row" data-i="${i}">
          <div class="item-fields">
            <div class="row2">
              <input type="date" class="field-date" value="${t.date||''}" style="max-width:170px;">
              <input type="text" class="field-title" placeholder="Judul momen" value="${escapeHTML(t.title||'')}">
            </div>
            <textarea class="field-desc" placeholder="Ceritakan momen ini..." rows="2">${escapeHTML(t.desc||'')}</textarea>
          </div>
          <div class="row-actions">
            <button class="icon-btn" data-action="remove" title="Hapus">🗑️</button>
          </div>
        </div>
      `).join('');

      timelineList.querySelectorAll('.item-row').forEach(row => {
        const i = Number(row.dataset.i);
        row.querySelector('.field-date').addEventListener('input', e => timeline[i].date = e.target.value);
        row.querySelector('.field-title').addEventListener('input', e => timeline[i].title = e.target.value);
        row.querySelector('.field-desc').addEventListener('input', e => timeline[i].desc = e.target.value);
        row.querySelector('[data-action="remove"]').addEventListener('click', () => {
          timeline.splice(i, 1);
          renderTimeline();
        });
      });
    }
    renderTimeline();

    document.getElementById('add-timeline').addEventListener('click', () => {
      timeline.push({ id: Date.now(), date:'', title:'', desc:'' });
      renderTimeline();
    });

    document.getElementById('save-timeline').addEventListener('click', () => {
      LoveData.setTimeline(timeline);
      loveToast('Kenangan disimpan ✅');
    });

    /* ---------------- letter ---------------- */
    const letter = LoveData.getLetter();
    document.getElementById('letter-body-input').value = letter.body;
    document.getElementById('letter-sig-input').value = letter.signature;

    document.getElementById('save-letter').addEventListener('click', () => {
      LoveData.setLetter({
        body: document.getElementById('letter-body-input').value,
        signature: document.getElementById('letter-sig-input').value
      });
      loveToast('Surat disimpan ✅');
    });

    /* ---------------- playlist ---------------- */
    let songs = LoveData.getSongs();
    const playlistList = document.getElementById('playlist-list-admin');

    function renderSongs(){
      playlistList.innerHTML = songs.map((s, i) => `
        <div class="item-row" data-i="${i}">
          <div class="thumb">🎵</div>
          <div class="item-fields">
            <div class="row2">
              <input type="text" class="field-song-title" placeholder="Judul lagu" value="${escapeHTML(s.title||'')}">
              <input type="text" class="field-song-artist" placeholder="Artis" value="${escapeHTML(s.artist||'')}">
            </div>
            <input type="text" class="field-song-url" placeholder="URL audio (https://...mp3)" value="${escapeHTML(s.url||'')}">
            <input type="file" class="field-song-file" accept="audio/*">
            <div class="field-hint">Unggah langsung hanya untuk klip pendek (maks ~3MB) — untuk lagu penuh, lebih baik pakai URL hosting.</div>
          </div>
          <div class="row-actions">
            <button class="icon-btn" data-action="remove" title="Hapus">🗑️</button>
          </div>
        </div>
      `).join('');

      playlistList.querySelectorAll('.item-row').forEach(row => {
        const i = Number(row.dataset.i);
        row.querySelector('.field-song-title').addEventListener('input', e => songs[i].title = e.target.value);
        row.querySelector('.field-song-artist').addEventListener('input', e => songs[i].artist = e.target.value);
        row.querySelector('.field-song-url').addEventListener('input', e => songs[i].url = e.target.value);
        row.querySelector('.field-song-file').addEventListener('change', (e) => {
          const file = e.target.files[0];
          if(!file) return;
          if(file.size > 3_000_000){
            loveToast('File audio terlalu besar (maks ~3MB). Gunakan URL hosting untuk lagu penuh.');
            return;
          }
          const reader = new FileReader();
          reader.onload = () => {
            songs[i].url = reader.result;
            row.querySelector('.field-song-url').value = '(file terunggah)';
          };
          reader.readAsDataURL(file);
        });
        row.querySelector('[data-action="remove"]').addEventListener('click', () => {
          songs.splice(i, 1);
          renderSongs();
        });
      });
    }
    renderSongs();

    document.getElementById('add-song').addEventListener('click', () => {
      songs.push({ id: Date.now(), title:'', artist:'', url:'' });
      renderSongs();
    });

    document.getElementById('save-playlist').addEventListener('click', () => {
      const ok = LoveData.setSongs(songs);
      loveToast(ok ? 'Playlist disimpan ✅' : 'Gagal menyimpan — penyimpanan mungkin penuh.');
    });

  });
})();
