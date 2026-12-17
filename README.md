# Soulsona

Daily tracker bertema RPG dengan Soula, hantu kecil yang menemani perjalananmu. Dulu bernama SoulSona Guild.

- Landing page: https://soulsona-guild.vercel.app
- Versi web (0.8.2): https://soulsona-guild.vercel.app/app
- APK di repo ini masih **0.7.0** dengan tampilan lama. Lihat "Membuat APK 0.8.2".

## Yang baru di 0.8.0

- Splash screen dan Soula dengan 8 ekspresi. Soula muncul di semua halaman.
- Home, Progress, dan Profile memakai kotak yang bisa ditekan. HP, MP, Stamina, streak, XP, dan grafik 7 hari membuka rinciannya di lembar bawah.
- Pengaturan Profile langsung tersimpan saat diubah.
- Animasi di tiap menu, dan mati sendiri bila ponsel diatur untuk mengurangi gerakan.
- Data yang gagal dibaca tidak lagi dianggap pengguna baru, dan simpan yang gagal diberi tahu.

## Yang baru di 0.8.2

- Ekspor, impor, dan hapus data di Profile > Backup meminta PIN bila PIN diary dipasang. Hash PIN tidak ikut file backup.
- Data yang rusak membuka halaman pemulihan, dan data lama tidak ditimpa.
- Impor backup memeriksa isinya dulu. Foto lama diubah ke JPEG, dan foto yang tidak terbaca dilewati.
- Soula selalu menampilkan pratinjau sebelum mengirim, dan hanya mengirim data yang dibutuhkan tugasnya. Tetap tanpa token.
- Freeze dari streak 7, 14, 21 hari dan seterusnya tidak hilang saat saldo penuh.

## Membuat APK 0.8.2

Isi `assets/` APK adalah isi folder `app/`: `index.html`, `soula.webp`, `guild-hall.webp`, `diary-campfire.webp`, dan `fonts/`. Package tetap `id.soulsona.guild`, versionCode 8. **Tandatangani dengan keystore yang dipakai 0.7.0**, kalau tidak Android menolak memasangnya di atas versi lama. Keystore tidak boleh masuk repo.

# APK 0.7.0

## File dan versi

- File: `soulsona-guild.apk`
- Package: `id.soulsona.guild`
- Versi: **0.7.0**, versionCode **5**
- Minimum: **Android 8.0 / API 26**; target SDK 34
- Ukuran: sekitar 2,0 MB
- SHA-256: `44d65fdbf4aa1217472235da13182d271d718f22623d362f51194dc7f13df708`
- APK native yang dapat diinstal langsung (bukan PWA/shortcut), ditandatangani dan terverifikasi apksigner v2+v3.
- Font Bitter (judul) dan JetBrains Mono (detail) dibundel lokal dari paket Fontsource variable; lisensi SIL OFL 1.1 ikut di dalam APK pada `assets/fonts/`.

## Install / update

1. Unduh `soulsona-guild.apk` ke ponsel Android.
2. Buka file APK. Karena belum lewat Play Store, Android mungkin meminta izin **instal aplikasi tidak dikenal** untuk aplikasi Files/browser yang dipakai.
3. Untuk update, instal APK baru di atas versi lama **tanpa uninstall**. Migrasi SQLite v3 hanya membuat tabel/kolom yang belum ada dan mengisi default aman; data persona, goal, task, habit, tracker, diary, foto, XP, Freeze, dan pengaturan Soula existing dipertahankan.
4. Bila Android 13+ meminta izin notifikasi, izinkan hanya bila ingin reminder diary/habit/tracker. Aplikasi tetap bisa dipakai tanpa izin itu.
5. Data APK terpisah dari versi web/Muse dan tidak tersinkronisasi. Ekspor backup lokal di Profile sebelum ganti ponsel.

## Izin Android

- `INTERNET` — hanya saat tombol Soula ditekan, untuk memanggil server Soula di Vercel.
- `POST_NOTIFICATIONS` — reminder diary, habit, dan tracker.
- `RECEIVE_BOOT_COMPLETED` — menjadwalkan ulang reminder lokal setelah ponsel restart/update aplikasi.

Tidak ada izin lokasi, kontak, kamera, mikrofon, atau akses file umum. Foto dipilih lewat file picker dan disalin ke penyimpanan lokal aplikasi. Share achievement memakai share sheet Android; bila ada foto, salinan gambar dimasukkan ke MediaStore `Pictures/SoulSona Guild` agar aplikasi tujuan bisa membacanya.

## Data lokal

- Database SQLite lokal di ponsel: persona, cakupan, goal/pecahan, milestone, task, habit + entry, tracker, diary, achievement, review, XP ledger, Freeze, routine, kelemahan, mistake, dan pengaturan Soula.
- Foto diary/achievement di penyimpanan lokal aplikasi.
- Tanpa Supabase, tanpa cloud storage, tanpa sinkronisasi.
- Backup ekspor/impor JSON lokal di Profile, termasuk foto, **tanpa app token Soula**.
- Hapus semua data lokal tersedia di Profile dengan konfirmasi ketik `HAPUS`.

## Fitur APK 0.7.0

- Menu **1 Home, 2 Diary, 3 Progress, 4 Profile**; Home ringkas dengan button per fitur: Habits, Tasks, Goals, Jadwal, Tracker, Mistake, Achievement, New Task.
- Essential Setup: persona, class + penjelasan tanpa efek gameplay, cakupan hidup aktif, jadwal statis utama, main goal + ukuran berhasil, First Step bertanggal, target drink/ml, sleep/jam tidur/bangun, rest, jam diary, reminder tracker. Semua jam 24 jam `HH:MM`.
- Popup Deep Setup sekali per profil setelah Essential Setup; Deep Setup di Profile untuk routine statis/dinamis (tambah/edit/nonaktifkan/hapus), kekurangan/kelemahan (dampak, catatan, fokus), fokus improvement, dan steps main goal yang sudah dilakukan.
- Habit dan Tracker tetap terpisah. Tracker drink/sleep/rest tampil di bawah diagram Habits dengan heatmap/list yang sama.
- Habit unlimited: tambah/edit/arsip/hapus, deskripsi, cakupan, ikon/warna restrained, check-in/numerik target+unit, jadwal harian/hari tertentu/kuota mingguan/kuota bulanan/interval/tanggal tertentu, grid heatmap 28 hari, list 7 hari, detail kalender bulanan, streak/best/total/completion/strength, backfill/koreksi/skip, reminder native dasar per habit.
- Goals minor/middle/major terpisah dari tasks bertanggal. Main goal adalah kumpulan pecahan middle/minor personal dengan target tanggal/jam opsional, reorder/edit/hapus, milestone tambah/edit/reorder/hapus, tidak ada selesai sebelum dipecah + First Step, task eksplorasi “Aku belum tahu caranya”, template mahasiswa, tunda/berhenti/aktifkan lagi, milestone appreciation Soula + XP sekali.
- Tracker HP=Sleep, MP=Drink, Stamina=Rest; target/sisa, koreksi gelas/ml, jam tidur/bangun + kualitas, koreksi rest + timer rest, Bad Day Mode, XP progresif blok 200/300/400, pixel XP 20 segmen, Freeze mulai 0, earn tiap milestone streak 7 hari, cap 2, progres Freeze berikutnya.
- Mistake per cakupan + dampak + kaitan kelemahan menghasilkan Repair Quest bertanggal; Little Achievement foto lokal, edit/hapus, share sheet, caption Soula.
- Diary 3 section, mood, backsound ambient lokal yang dibuat di ponsel (chilling/vibrant/lofi/relaxing; bukan lagu streaming), prompt opsional, foto tulisan tangan, PIN hash iteratif, search, edit/backdate, hapus entry/foto, ekspor teks, Diary Book bulan/Chapter/tahun/rentang dengan sampul, daftar isi, pratinjau, ringkasan, dan PDF lewat cetak Android “Save as PDF”.
- Popup diary in-app pada jam diary + snooze 30 menit; reminder native diary/habit/tracker dengan quiet hours. Alarm native tidak eksak agar tidak butuh izin exact alarm, jadi Android dapat menggeser beberapa menit.
- Progress: goal per tingkat, task terhubung vs berdiri sendiri, pecahan/milestone, improvement/kelemahan fokus, statistik per cakupan, konsistensi tracker 7 hari, streak/Freeze, Weekly Review menghasilkan keputusan + task bertanggal, Chapter Review perpanjang/ganti pendekatan/hentikan/tutup + main goal dan First Step berikutnya.
- Profile: persona/class, cakupan, routine, target, jam diary 24 jam, notifikasi/quiet hours, backsound default, privasi share, PIN, backup lokal, hapus data, aturan main, pengaturan Soula.
- Desain guild notebook `no_ai_slop`: curved rectangle horizontal, Bitter + JetBrains Mono, istilah **Chapter** (bukan istilah lama), copy konkret tanpa filler generik.

## Menyambungkan Soula

**Versi web dan APK 0.8.2:** tidak perlu diatur. Soula langsung memakai `https://soulsona-guild.vercel.app`, tanpa token. Data yang dikirim selalu ditampilkan dulu.

**APK 0.7.0 di repo ini:** masih mewajibkan kolom endpoint dan app token di **Profile > Soula**. Isi endpoint dengan `https://soulsona-guild.vercel.app` dan token dengan teks apa saja.

Karena tanpa token, `/api/ai-buddy` hanya menerima panggilan dari halaman kita dan APK, maksimal 5 kali per menit dan 60 kali per hari per IP. Penghitungnya ada di memori server, jadi bukan batas mutlak. `/api/chat` tetap butuh `SOULSONA_APP_TOKEN`.

Soula hanya aktif saat dipanggil dan menunggu panggilan berikutnya; tidak berjalan/memantau/mengirim data otomatis. Konteks sesi relevan ditampilkan di pratinjau, hanya hidup di memori, dan dibuang saat sesi ditutup/hasil diterima. Diary dikecualikan dari konteks sesi; ringkasan diary hanya entry terpilih + consent eksplisit + peringatan free tier. Foto achievement hanya dikirim bila checkbox dipilih. Breakdown boleh lebih dari 10 untuk goal masif. Zona waktu GMT+7 (Asia/Jakarta), jam 24 jam, default sleep 7 jam, drink 8 gelas, rest 60 menit mengikuti input pengguna. Gaya Soula santai, akrab, kolaboratif, istilah gim/RPG natural.

Gemini API key tidak ada di APK dan tidak boleh dimasukkan ke APK/chat. Key hanya di Environment Variables Vercel. App token tersimpan lokal di SQLite ponsel dan tidak ikut backup.

## Verifikasi tahap ini

- JavaScript syntax check lulus.
- Logic tests APK: **8/8 lulus** — XP progresif, Freeze, main-goal breakdown guard, habit schedule, habit stats/skip, tracker Bad Day/sleep clock, endpoint Soula, konteks diary/consent.
- Render smoke test 13 halaman lulus tanpa `undefined`/`NaN`.
- Simulasi migrasi SQLite dari schema lama: 15 tabel, baris lama dipertahankan, kolom baru ditambahkan.
- Mock tests API Soula/Vercel: **15/15 lulus**, termasuk fallback quota/model unavailable dan diary tanpa consent ditolak sebelum Gemini.
- Build signed APK lulus; manifest/permissions dan isi APK (termasuk font + lisensi) diperiksa; SHA-256 di atas.
- **Belum diuji di ponsel fisik/emulator** pada lingkungan build ini karena adb/emulator tidak tersedia.
- **Request Gemini asli dari APK belum diklaim berhasil**; yang sudah dilaporkan ZapJ adalah `/api/health` Vercel `true` semua.

## Belum termasuk / backlog

- Banyak main/major goal aktif bersamaan tetap Further Development; APK saat ini satu main goal aktif per Chapter.
- Widget Home/Lock Screen, sync cloud/iCloud/WebDAV, group habits, health sync, OCR diary, sticker diary, KPI petualangan, reminder lokasi, beberapa reminder per habit, heatmap tahunan/statistik lanjutan, share card achievement yang lebih lengkap, backsound berupa trek musik berlisensi, dan biometrik diary belum termasuk.
- Reminder native bersifat perkiraan (inexact alarm) dan mengikuti zona waktu perangkat untuk jam bunyi; tampilan aplikasi memakai Asia/Jakarta.
- PDF Diary Book memakai dialog cetak Android, bukan generator PDF internal.

Sumber dan skrip build: `~/workspace/soulsona-android/` (`build.sh`, `tests/`).
