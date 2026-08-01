/* =========================================================
   MAIN.JS — shared data layer & utilities
   Everything in the site reads/writes through LoveData.
   Storage: browser localStorage (this is a static, no-server
   site, so the admin dashboard edits are saved locally in the
   browser used to edit them — see README for notes on sharing
   the final result with your partner).
   ========================================================= */

const LoveData = (function(){

  const KEYS = {
    settings: 'love_settings',
    photos:   'love_photos',
    timeline: 'love_timeline',
    songs:    'love_songs',
    letter:   'love_letter',
  };

  /* ---------- default / seed content ---------- */

  const DEFAULTS = {
    settings: {
      partnerName: 'Sayang',
      heroQuote: 'Terima kasih sudah selalu ada untukku.',
      heroTitle: 'Untuk Orang Tersayang...',
      adminPassword: 'sayang123',
      accent: 'pink'
    },
    photos: [
      { id: 1, caption: 'Senyum favoritku',   emoji: '💕', img: '' },
      { id: 2, caption: 'Hari yang hangat',    emoji: '🌸', img: '' },
      { id: 3, caption: 'Ketawa bareng',       emoji: '😄', img: '' },
      { id: 4, caption: 'Momen santai',        emoji: '☕', img: '' },
      { id: 5, caption: 'Liburan kecil kita',  emoji: '🌊', img: '' },
      { id: 6, caption: 'Malam yang tenang',   emoji: '🌙', img: '' }
    ],
    timeline: [
      { id: 1, date: '2023-02-14', title: 'Awal Bertemu',      desc: 'Hari pertama kita saling kenal.' },
      { id: 2, date: '2023-06-01', title: 'Jadian',             desc: 'Hari ketika kita memutuskan untuk bersama.' },
      { id: 3, date: '2024-01-01', title: 'Tahun Baru Bersama', desc: 'Merayakan pergantian tahun berdua.' },
      { id: 4, date: '2025-08-01', title: 'Hari Ini',           desc: 'Masih terus bertumbuh bersama, sampai sekarang.' }
    ],
    songs: [
      { id: 1, title: 'Lagu Kesayangan Kita 1', artist: 'Artis A', url: '' },
      { id: 2, title: 'Lagu Kesayangan Kita 2', artist: 'Artis B', url: '' },
      { id: 3, title: 'Lagu Kesayangan Kita 3', artist: 'Artis C', url: '' }
    ],
    letter: {
      body: 'Halo sayang,\n\nAda banyak hal yang ingin aku sampaikan, tapi kadang lebih mudah menuliskannya daripada mengatakannya langsung.\n\nTerima kasih sudah selalu ada, di hari baik maupun hari yang berat. Terima kasih untuk setiap tawa, setiap perhatian kecil, dan setiap momen yang kita lewati bersama.\n\nSemoga kita terus bertumbuh, saling mendukung, dan menua bersama.\n\nDengan cinta,\nAku',
      signature: 'Aku, yang selalu sayang kamu'
    }
  };

  function read(key, fallback){
    try{
      const raw = localStorage.getItem(key);
      if(!raw) return structuredClone(fallback);
      return JSON.parse(raw);
    }catch(e){
      console.error('LoveData read error', key, e);
      return structuredClone(fallback);
    }
  }

  function write(key, value){
    try{
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    }catch(e){
      console.error('LoveData write error', key, e);
      return false;
    }
  }

  return {
    getSettings: () => read(KEYS.settings, DEFAULTS.settings),
    setSettings: (v) => write(KEYS.settings, v),

    getPhotos: () => read(KEYS.photos, DEFAULTS.photos),
    setPhotos: (v) => write(KEYS.photos, v),

    getTimeline: () => read(KEYS.timeline, DEFAULTS.timeline),
    setTimeline: (v) => write(KEYS.timeline, v),

    getSongs: () => read(KEYS.songs, DEFAULTS.songs),
    setSongs: (v) => write(KEYS.songs, v),

    getLetter: () => read(KEYS.letter, DEFAULTS.letter),
    setLetter: (v) => write(KEYS.letter, v),

    resetAll(){
      Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    },

    KEYS, DEFAULTS
  };
})();

/* ---------- small shared utilities ---------- */

function loveToast(message, ms=2400){
  let el = document.querySelector('.toast');
  if(!el){
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  requestAnimationFrame(() => el.classList.add('show'));
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), ms);
}

function formatIndoDate(iso){
  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const d = new Date(iso + 'T00:00:00');
  if(isNaN(d)) return iso;
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function escapeHTML(str=''){
  return str.replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
}

/* apply the saved hero title / partner name wherever [data-bind] markers exist */
function applyBrandStrings(){
  const s = LoveData.getSettings();
  document.querySelectorAll('[data-bind="heroTitle"]').forEach(el => el.textContent = s.heroTitle);
  document.querySelectorAll('[data-bind="heroQuote"]').forEach(el => el.textContent = `"${s.heroQuote}"`);
  document.querySelectorAll('[data-bind="partnerName"]').forEach(el => el.textContent = s.partnerName);
  document.title = document.title.replace('{{partnerName}}', s.partnerName);
}

document.addEventListener('DOMContentLoaded', applyBrandStrings);
