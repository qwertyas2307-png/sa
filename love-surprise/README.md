# Love Surprise 💌

Website kejutan romantis untuk pasanganmu — galeri foto melayang, linimasa kenangan,
surat cinta, playlist, dan halaman penutup. Semua bisa diedit sendiri lewat dashboard
admin, tanpa perlu ubah kode.

## Cara membuka

Buka `index.html` langsung di browser (double click), atau — supaya semua fitur
(termasuk dashboard) berjalan mulus — jalankan lewat server lokal sederhana:

```bash
cd love-surprise
python3 -m http.server 8080
```

lalu buka `http://localhost:8080` di browser.

Kalau ingin ada halaman "amplop" sebelum masuk ke menu utama, arahkan orang ke
`pages/sakura.html` dulu (tombol "Buka Kejutan" akan membawa ke `index.html`).

## Cara mengedit isi (foto, kenangan, surat, playlist)

1. Buka `login.html` (atau klik ikon ⚙️ di pojok kanan bawah halaman utama).
2. Password default: **sayang123** — segera ganti lewat tab **Pengaturan** setelah masuk.
3. Di **Dashboard**, kamu bisa:
   - **Pengaturan** — judul halaman utama, kutipan, nama panggilan, password admin.
   - **Foto** — tambah/hapus foto, unggah gambar atau pakai emoji sebagai placeholder.
   - **Kenangan** — tambah momen dengan tanggal, judul, dan cerita singkat.
   - **Surat** — tulis isi surat cinta dan tanda tangan.
   - **Playlist** — tambah lagu; isi kolom **URL audio** dengan link mp3 yang sudah kamu
     hosting (disarankan), atau unggah file kecil langsung (maks ±3MB).
4. Klik tombol **Simpan** di tiap tab setelah selesai mengubah.

### Penting soal penyimpanan

Situs ini murni HTML/CSS/JS tanpa server backend, jadi semua perubahan dari dashboard
disimpan di **localStorage browser** tempat kamu mengedit — bukan di file `data/*.json`.
File JSON di folder `data/` hanya contoh/dokumentasi struktur data.

Artinya:
- Edit dan lihat hasilnya di **browser & komputer yang sama**.
- Kalau kamu upload situs ini ke hosting lalu membukanya dari HP pasanganmu, dia akan
  melihat **konten default**, bukan hasil editan kamu — kecuali kamu juga login &
  isi ulang dashboard dari perangkat itu, atau kamu ganti nilai `DEFAULTS` langsung di
  `assets/js/main.js` sebelum di-upload (paling aman untuk hasil final).
- Foto & audio yang diunggah lewat dashboard disimpan sebagai teks base64 di
  localStorage — cocok untuk beberapa foto & klip pendek, tapi ada batas ±5MB total.
  Untuk lagu utuh, jauh lebih baik pakai **URL hosting** (mis. link file mp3 publik)
  daripada unggah langsung.

### Menjadikan konten "permanen" untuk semua orang

Cara paling aman: setelah puas dengan isi lewat dashboard, buka dashboard lagi,
salin isi tiap bagian, lalu tempelkan langsung ke object `DEFAULTS` di
`assets/js/main.js`. Dengan begitu, siapa pun yang membuka situs — dari perangkat
manapun — akan melihat isi yang sama, tanpa bergantung pada localStorage.

## Struktur halaman

- `index.html` — menu utama (Galeri, Kenangan, Surat, Playlist, Penutup)
- `pages/gallery.html` — galeri foto melayang (gaya polaroid mengambang)
- `pages/orbit.html` — bonus: foto berputar mengelilingi hati (mode orbit literal)
- `pages/sakura.html` — halaman sambutan/amplop dengan kelopak sakura berjatuhan
- `pages/timeline.html` — linimasa kenangan
- `pages/letter.html` — surat cinta dengan interaksi buka amplop
- `pages/playlist.html` — pemutar musik custom
- `pages/ending.html` — halaman penutup dengan animasi tabur hati
- `login.html` / `dashboard.html` — admin: login & panel edit konten

Selamat membuat kejutan untuk orang tersayang! 💕
