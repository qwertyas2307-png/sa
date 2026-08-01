/* =========================================================
   MUSIC.JS — page controller for pages/playlist.html
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const songs = LoveData.getSongs();
  const audio = new Audio();
  let currentIndex = 0;
  let isPlaying = false;

  const art = document.getElementById('player-art');
  const titleEl = document.getElementById('player-title');
  const artistEl = document.getElementById('player-artist');
  const fill = document.getElementById('progress-fill');
  const progressBar = document.getElementById('progress-bar');
  const curTimeEl = document.getElementById('cur-time');
  const durTimeEl = document.getElementById('dur-time');
  const playBtn = document.getElementById('play-btn');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const listEl = document.getElementById('playlist-list');
  const noAudioNote = document.getElementById('no-audio-note');

  function fmt(sec){
    if(!isFinite(sec)) return '0:00';
    const m = Math.floor(sec/60);
    const s = Math.floor(sec%60).toString().padStart(2,'0');
    return `${m}:${s}`;
  }

  function renderList(){
    listEl.innerHTML = songs.map((s,i) => `
      <div class="playlist-row ${i===currentIndex?'active':''}" data-i="${i}">
        <span class="num">${i+1}</span>
        <span class="meta">
          <div class="t">${escapeHTML(s.title)}</div>
          <div class="a">${escapeHTML(s.artist||'')}</div>
        </span>
        <span class="icon">${i===currentIndex && isPlaying ? '🎶' : '▸'}</span>
      </div>
    `).join('');
    listEl.querySelectorAll('.playlist-row').forEach(row => {
      row.addEventListener('click', () => loadSong(Number(row.dataset.i), true));
    });
  }

  function loadSong(index, autoplay){
    if(!songs.length) return;
    currentIndex = (index + songs.length) % songs.length;
    const song = songs[currentIndex];
    titleEl.textContent = song.title;
    artistEl.textContent = song.artist || '';
    fill.style.width = '0%';
    curTimeEl.textContent = '0:00';
    durTimeEl.textContent = '0:00';
    noAudioNote.style.display = song.url ? 'none' : 'block';

    if(song.url){
      audio.src = song.url;
      if(autoplay){ audio.play().catch(()=>{}); }
    } else {
      audio.removeAttribute('src');
      isPlaying = false;
    }
    renderList();
    updatePlayIcon();
  }

  function updatePlayIcon(){
    playBtn.textContent = isPlaying ? '⏸' : '▶';
    art.classList.toggle('playing', isPlaying);
  }

  playBtn.addEventListener('click', () => {
    if(!songs.length) return;
    const song = songs[currentIndex];
    if(!song.url){ loveToast('Lagu ini belum punya sumber audio. Tambahkan URL lewat dashboard admin ya 🎧'); return; }
    if(isPlaying){ audio.pause(); }
    else{ audio.play().catch(()=>{}); }
  });

  prevBtn.addEventListener('click', () => loadSong(currentIndex - 1, true));
  nextBtn.addEventListener('click', () => loadSong(currentIndex + 1, true));

  audio.addEventListener('play', () => { isPlaying = true; updatePlayIcon(); renderList(); });
  audio.addEventListener('pause', () => { isPlaying = false; updatePlayIcon(); renderList(); });
  audio.addEventListener('ended', () => loadSong(currentIndex + 1, true));
  audio.addEventListener('timeupdate', () => {
    if(!audio.duration) return;
    fill.style.width = (audio.currentTime / audio.duration * 100) + '%';
    curTimeEl.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener('loadedmetadata', () => {
    durTimeEl.textContent = fmt(audio.duration);
  });

  progressBar.addEventListener('click', (e) => {
    if(!audio.duration) return;
    const rect = progressBar.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  });

  if(songs.length){ loadSong(0, false); }
  else{
    titleEl.textContent = 'Belum ada lagu';
    artistEl.textContent = 'Tambahkan lewat dashboard admin';
  }
});
