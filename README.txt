BIRTHDAY WEB — PINK SCRAPBOOK EDITION

Project ini mengikuti gaya digital scrapbook / birthday card dari video referensi:
- PIN 6 digit DDMMYY
- cover birthday
- paper letter
- birthday girl page
- reasons / wishes
- 6 foto memories
- flower page
- vinyl music player
- final birthday card
- animasi hearts dan transisi
- responsive untuk HP

CARA PAKAI
1. Taruh 6 foto:
   assets/photos/photo1.jpg
   assets/photos/photo2.jpg
   assets/photos/photo3.jpg
   assets/photos/photo4.jpg
   assets/photos/photo5.jpg
   assets/photos/photo6.jpg

2. Taruh lagu:
   assets/music/song.mp3

3. Buka script.js.
   Ubah:
   const CORRECT_PIN = "130806";

   Format PIN adalah DDMMYY.
   Contoh 13 Agustus 2006 = 130806.

4. Buka index.html.
   Untuk hasil paling stabil gunakan VS Code + Live Server.

KUSTOMISASI
- Semua teks: index.html
- Warna/layout: style.css
- PIN dan interaksi: script.js
- Foto: assets/photos
- Lagu: assets/music

Catatan:
Website ini mengambil struktur dan nuansa scrapbook sebagai inspirasi, tetapi teks, ilustrasi CSS, dan aset dibuat khusus untuk versi birthday.


VERSI RESPONSIVE PATCH
- Layout sudah diperbaiki untuk HP kecil, HP besar, tablet, laptop, dan landscape.
- Area bunga memakai kelopak CSS berlapis agar tidak lagi terlihat seperti lingkaran polos di HP.
- Horizontal overflow/scrollbar bawah dihilangkan.
