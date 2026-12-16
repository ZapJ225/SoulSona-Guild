# SoulSona Guild - Daily Tracker — Blueprint v0.5

Dokumen ini menggabungkan blueprint ZapJ dengan kerangka Muse sebelumnya. Struktur utama mengikuti hierarki ZapJ:

- Level penomoran `1–4`: menu utama
- Level huruf `A/B/C/D`: fitur di dalam menu
- Detail berawalan `-`: isi atau perilaku fitur

Target utama: mahasiswa. Tema: RPG fantasy anime.

Tipografi: **Bitter** untuk judul, nama persona/habit/goal, dan angka besar yang sesuai; **JetBrains Mono** untuk label, metadata, angka tracker, kalender, tabel, tombol kecil, dan teks detail.

Bahasa bentuk: elemen dibuat curved rectangle yang memanjang horizontal dengan sudut melengkung, tidak terlalu kotak/square. XP bar memakai segmen pixel agar selaras dengan gambar persona pixel.

Format waktu: seluruh input dan tampilan jam memakai format 24 jam `HH:MM`, tanpa AM/PM.

## Keputusan yang sudah disetujui

1. Onboarding dibagi menjadi Essential Setup ringkas dan Deep Setup lanjutan.
2. Perencanaan berfokus pada pemecahan goals masif, terutama project dan main goal, karena pengguna muda sering bingung mulai dari mana.
3. Goal memiliki hasil akhir, ukuran keberhasilan, target waktu opsional, milestone, progress, dan cakupan. Tindakan konkretnya dicatat sebagai task bertanggal. Chapter Review disetujui.
4. Aturan gamifikasi perlu didefinisikan: XP, batas harian, hadiah naik level, Freeze Streak, syarat streak, dan perkembangan visual persona. Mistake tidak mengurangi XP.
5. Tracker inti drink, sleep, dan rest dicatat secara konkret; Bad Day Mode disetujui.
6. Mistake menghasilkan Repair Quest.
7. Diary memperhatikan privasi dan aturan penyelesaian; untuk sementara backsound memakai suara yang tersedia.
8. Struktur menu mengikuti hierarki blueprint ZapJ dan tidak digantikan oleh usulan penataan Home.
9. Weekly Review menghasilkan keputusan untuk minggu berikutnya.
10. MVP dibangun terlebih dahulu; fitur sisanya disimpan dalam dokumen ini sebagai backlog.

## Kelompok cakupan

- Pribadi / self-esteem
- Pribadi rohani
- Family
- Workplace / school, atau keduanya
- Friendship

## Sistem goals dan tasks

Goal dan task adalah dua hal berbeda:

- **Goal** adalah keinginan atau hasil yang ingin dicapai. Goal dapat mempunyai target waktu, tetapi pengaturan waktunya opsional.
- **Task** adalah tindakan konkret yang harus dikerjakan dan diselesaikan pada waktu yang ditentukan. Task wajib mempunyai tanggal minimal; jam atau deadline dapat ditambahkan bila diperlukan.
- Goal dipecah menjadi milestone dan task. First Step adalah task konkret pertama dari goal, sehingga First Step juga wajib mempunyai tanggal.
- Task dapat berdiri sendiri atau terhubung ke minor, middle, atau major goal.

Tingkat goal:

- **Minor goal:** keinginan atau hasil kecil dengan achievement kecil.
- **Middle goal:** project atau hasil menengah yang terdiri dari milestone, minor goals, dan tasks.
- **Major/main goal:** tujuan utama dan penentu penyelesaian Chapter 1.

### Pemecahan goals masif

Alur yang diusulkan untuk MVP:

1. Tentukan hasil akhir major/middle goal.
2. Tentukan kondisi saat ini dan steps yang sudah dilakukan.
3. Pecah hasil akhir menjadi milestone.
4. Pecah milestone aktif menjadi minor goals dan tasks konkret.
5. Tentukan satu **First Step** yang kecil, bisa dimulai segera, dan mempunyai tanggal pengerjaan.
6. Tampilkan hanya milestone aktif dan beberapa langkah berikutnya agar pengguna tidak kewalahan.
7. Jika pengguna belum tahu langkahnya, buat task eksplorasi bertanggal, misalnya riset, bertanya, atau mencoba versi kecil.
8. Saat Weekly Review atau Chapter Review, pengguna dapat memperkecil, memecah ulang, mengubah pendekatan, menunda, atau menghentikan goal.

Main/major goal adalah kumpulan beberapa pecahan goal yang dapat diatur secara personal. Setiap pecahan berupa middle/minor goal dengan judul/hasil, kelompok cakupan, ukuran berhasil, serta target tanggal dan jam opsional dalam format 24 jam. Pengguna dapat menambah, mengedit, mengurutkan, dan menghapus pecahan; progress main goal dihitung dari pecahan yang tercapai.

Main/major goal yang belum mempunyai pecahan tidak boleh menampilkan aksi atau status “Selesai”. Pengguna harus mengisi pecahannya terlebih dahulu, minimal satu pecahan goal dan First Step bertanggal, sebelum goal dapat ditandai tercapai. Selama belum dipecah, aksi utamanya adalah “Pecah goal dulu”.

AI Buddy untuk pemecahan goal dibuat dengan jalur Gemini gratis + Vercel. Pengguna dapat meminta saran pecahan berdasarkan main goal, cakupan, hasil akhir, steps yang sudah dilakukan, kelemahan fokus, target waktu opsional, dan batas routine. Saran akan mengisi milestone, middle/minor goal bila sesuai, dan First Step bertanggal secara otomatis, tetapi tetap dapat diedit, dihapus sebagian, diminta ulang, atau diganti manual dan hanya disimpan setelah konfirmasi pengguna. Isi Diary tidak dipakai untuk fitur ini.

## 1. Home Menu

### A. On first time open

Pertanyaan onboarding diisi berdasarkan kelompok cakupan.

#### Essential Setup

- Nama persona
- Cakupan yang aktif
- Daily routine statis utama, misalnya sekolah atau kerja
- Target drink, sleep, dan rest
- Satu major/main goal, dengan target tanggal opsional
- First Step berupa task konkret bertanggal; jam opsional
- Waktu daily diary dibuka

#### Deep Setup

Setelah Essential Setup selesai dan Home pertama tampil, aplikasi menampilkan popup Deep Setup satu kali per profil dengan pilihan **Mulai Deep Setup** atau **Nanti**. Pilihan Nanti diingat agar popup tidak muncul setiap refresh, dan Deep Setup tetap dapat dibuka dari Profile.

- Daily routine statis lengkap
- Kekurangan dan kelemahan, dapat berjumlah banyak
- Steps major goal yang sudah dilakukan atau diambil, bersifat opsional
- Kelemahan yang ingin dihilangkan atau ditingkatkan
- Daily routine dinamis untuk tracking, dengan range jam atau target konsistensi
- Fokus perbaikan diri

Main goal, fokus kelemahan, dan routine dinamis nantinya ditinjau dan diberi feedback oleh AI Buddy.

### B. On daily open apps

Home tidak menumpuk semua fitur dalam satu halaman panjang. Home menampilkan ringkasan persona, First Step, dan status inti hari ini, lalu menyediakan button untuk membuka halaman fokus masing-masing fitur.

- Button **Habits** untuk membangun dan mempertahankan positive habits
- Button **Tasks** untuk tindakan konkret bertanggal: terlambat, hari ini, berikutnya, dan selesai
- Button **Goals** untuk minor, middle, dan major goals sebagai keinginan atau hasil; target tanggalnya opsional
- Button **Jadwal** untuk daily routine statis, task terlambat, dan task yang jatuh tempo hari ini
- Button **Tracker** untuk take rest, drink water, dan sleep schedule
- Button **Mistake** untuk mengisi mistake hari ini berdasarkan kelompok cakupan
- Button **Achievement** untuk little achievement dengan unggah foto dan opsi berbagi ke media sosial
- Button **New Task** untuk membuat task berdasarkan kelompok cakupan; tanggal wajib, jam opsional, dan task dapat berdiri sendiri atau terhubung ke goal
- First Step adalah task aktif bertanggal dari goal, atau task berdiri sendiri yang dipilih pengguna
- Pada jam diary yang ditetapkan, popup untuk pergi ke diary otomatis terbuka di aplikasi

#### Perbedaan habit dan tracker

Secara fungsi dasar habit dan tracker sama-sama mencatat perilaku berulang. ZapJ memutuskan keduanya tetap dipisahkan di SoulSona Guild berdasarkan peran:

- **Habit** adalah perilaku positif buatan pengguna yang ingin dibangun dan dipertahankan secara berulang. Fokusnya konsistensi, jadwal, streak, dan completion rate.
- **Tracker** adalah pencatatan kondisi inti persona. Di SoulSona Guild, tracker khusus untuk drink, sleep, dan rest yang membentuk status HP, MP, dan Stamina.
- Habit dapat memakai target numerik, tetapi tujuannya menilai apakah perilaku dilakukan sesuai jadwal. Tracker menilai berapa nilai aktual yang tercatat dan berapa sisanya dari target kondisi harian.
- Jika habit dan tracker mengukur hal yang sama, misalnya habit minum air dan tracker drink, pengguna tidak boleh dipaksa mencatat dua kali. Habit tersebut idealnya terhubung ke data tracker yang sama.
- Walaupun sistemnya terpisah, bagian Tracker ditampilkan di bawah diagram Habits dengan bahasa desain yang sama: baris/blok ledger, heatmap atau penanda riwayat, nilai hari ini, target, dan sisa target untuk drink, sleep, dan rest.

#### Habit system

- Pengguna dapat membuat dan melacak habit sebanyak yang dibutuhkan, tanpa batas jumlah habit aktif pada MVP.
- Form tambah/edit habit berisi nama, deskripsi opsional, kelompok cakupan, pilihan ikon dasar, dan warna penanda yang restrained.
- Habit dapat berupa check-in sederhana atau target numerik dengan satuan, misalnya gelas, menit, halaman, repetisi, atau kilometer.
- Jadwal habit fleksibel: setiap hari, hari tertentu, sejumlah kali per minggu atau bulan, interval beberapa hari, atau tanggal tertentu.
- Check-in habit cukup satu tap; habit numerik dapat ditambah atau dikoreksi dengan cepat.
- Setiap habit mempunyai heatmap hari, kalender bulanan dengan navigasi antarbulan, streak saat ini, streak terbaik, total hari selesai, completion rate, dan indikator kekuatan habit.
- Detail habit menyediakan aksi utama untuk menandai habit hari ini selesai atau menambah nilai habit numerik.
- Pengguna dapat mengisi hari yang terlewat, menandai hari istirahat/skip, mengarsipkan habit, dan mengganti tampilan daftar menjadi grid atau list.
- Reminder dasar dapat diatur per habit dan hanya relevan pada hari habit dijadwalkan.

#### Tracker inti

- **Drink:** target gelas/ml dan tombol tambah cepat.
- **Sleep:** target jam tidur, jam bangun, durasi aktual, dan kualitas tidur.
- **Rest:** timer istirahat atau pencatatan durasi.
- Input dapat dikoreksi.
- Reminder menghindari jadwal kuliah/kerja, waktu tidur, dan quiet hours.
- **Bad Day Mode:** target diturunkan menjadi versi minimum pada hari yang berat.

#### Mistake dan Repair Quest

- Mistake dicatat berdasarkan kelompok cakupan.
- Mistake dapat terhubung ke kelemahan yang sedang difokuskan.
- Setiap mistake dapat menghasilkan satu Repair Quest sebagai task perbaikan konkret bertanggal; jamnya opsional.
- Mistake tidak mengurangi XP.

#### XP dan level

- Kebutuhan XP bersifat progresif dalam blok level dan naik 100 XP pada blok berikutnya.
- Level 1→2 sampai 4→5: masing-masing 200 XP.
- Level 5→6 sampai 9→10: masing-masing 300 XP.
- Level 10→11 sampai 14→15: masing-masing 400 XP, dan seterusnya.
- Rumus kebutuhan naik dari level `L`: `200 + 100 × floor(L/5)`.

#### Freeze Streak

- Freeze Streak adalah perk cheat day yang harus diperoleh melalui usaha, bukan hadiah awal.
- Pengguna baru mulai dengan **0 Freeze**.
- Satu Freeze diperoleh setiap mencapai milestone streak aktif 7 hari.
- Maksimal 2 Freeze dapat disimpan pada satu waktu.
- Aplikasi menampilkan progres menuju Freeze berikutnya agar syaratnya jelas.

## 2. Menu Diary

- Pilihan backsound sesuai mood, misalnya chilling, vibrant, lofi, dan relaxing.
- Untuk sementara memakai suara yang tersedia.
- Diary bersifat pribadi secara default.
- Diary dapat dilindungi PIN atau biometrik.
- Entry dapat diedit, dicari, diekspor, dan dibuat sebagai entry susulan.
- Prompt bantuan bersifat opsional.
- Diary berupa tulisan bebas dan dapat dibuat dari gambar diary tertulis yang diunggah.
- Entry disimpan ke Diary Book.
- Diary Book dapat menyusun entry menjadi buku berdasarkan bulan, Chapter, tahun, atau rentang tanggal, dengan sampul, daftar isi, halaman entry, foto diary, ringkasan periode, pratinjau, dan ekspor/cetak PDF. Jika PIN aktif, buku dan ekspor hanya dapat dibuka setelah PIN benar.

### Section diary

- Apa yang kamu lakukan dan alami hari ini?
- Apa yang menjadi refleksimu hari ini?
- What do you want to add for today, termasuk mistake yang belum dimasukkan?

Refleksi nantinya direview bersama AI Buddy.

### Belum diputuskan

- Diary dianggap selesai jika tiga section terisi atau cukup satu section.
- Foto diary tertulis hanya disimpan sebagai gambar atau nantinya diubah menjadi teks dengan OCR.
- Popup diary hanya menawarkan tombol, dapat ditunda, atau langsung memindahkan pengguna ke Diary.

## 3. Menu Progress

- Progress goals dan improvement
- Progress minor, middle, dan major goals, dengan task terhubung dan task berdiri sendiri ditampilkan terpisah
- Progress kelemahan yang sedang difokuskan
- Konsistensi drink, sleep, dan rest
- Streak dan Freeze Streak
- Weekly Review
- Chapter Review

### Weekly Review

- Satu kemenangan yang ingin dipertahankan
- Satu pola mistake yang ingin dikurangi
- Satu fokus utama minggu berikutnya
- Penyesuaian target routine
- Fokus review adalah arah atau hasil minggu berikutnya; tindakan pertamanya dapat dibuat sebagai task konkret bertanggal
- Goal baru hanya dibuat bila hasil review memang berupa keinginan atau hasil baru, dan target tanggalnya tetap opsional

### Chapter Review

- Meninjau apakah major goal tercapai
- Memperpanjang Chapter
- Mengubah goal atau pendekatannya
- Menutup Chapter dan menentukan fokus Chapter berikutnya

## 4. Menu Profile

- Informasi persona
- Settings
- Kelompok cakupan aktif
- Pengaturan routine
- Jam diary dibuka
- Notifikasi
- Backsound diary
- Privasi dan berbagi achievement
- Pengaturan akun

## MVP

MVP difokuskan pada core loop berikut:

1. Essential Setup dan Deep Setup dasar
2. Home Menu
3. Drink, sleep, dan rest tracker
4. Minor, middle, dan major goals
5. Pemecahan goal masif menjadi milestone, minor goals, tasks konkret, dan First Step bertanggal
6. Task bertanggal yang dapat berdiri sendiri atau terhubung ke goal, serta daily routine
7. Habit system tanpa batas habit aktif, dengan check-in satu tap, target numerik, jadwal fleksibel, heatmap, streak, dan completion rate
8. Mistake dan Repair Quest
9. Diary tiga section dan Diary Book
10. Progress dasar, Weekly Review, dan Chapter Review
11. XP, level, streak, dan Freeze Streak
12. Profile dan settings dasar

## Status implementasi APK — 2026-12-17

APK **SoulSona Guild 0.7.0 / versionCode 5**, minimum Android 8.0/API 26, dibangun dari blueprint ini. Database SQLite lokal saja, foto lokal, tanpa Supabase/cloud storage. Migrasi schema v3 bersifat aditif dan mempertahankan data APK existing saat update.

### Sudah ada di APK

- Menu 1 Home, 2 Diary, 3 Progress, 4 Profile; Home ringkas button per fitur.
- Essential Setup lengkap (persona, class tanpa efek gameplay, cakupan aktif, jadwal utama, main goal, First Step, target inti) dan popup Deep Setup sekali per profil; Deep Setup routine statis/dinamis, kelemahan/fokus, fokus improvement, dan steps yang sudah dilakukan.
- Habit unlimited dengan tambah/edit/arsip/hapus, scope, ikon/warna restrained, check-in/numerik, jadwal fleksibel, heatmap grid 28 hari/list 7 hari, detail kalender bulanan, streak/best/total/completion/strength, backfill/skip, reminder native dasar. Habit dan Tracker tetap terpisah; Tracker drink/sleep/rest berada di bawah diagram Habits dengan desain yang sama.
- Goals minor/middle/major vs tasks bertanggal; main goal kumpulan pecahan personal middle/minor dengan target tanggal/jam opsional, reorder/edit/delete; milestone manager; tidak ada selesai sebelum dipecah + First Step; milestone appreciation + XP sekali; task edit/reschedule, eksplorasi, template mahasiswa, tunda/berhenti.
- Tracker HP=Sleep, MP=Drink, Stamina=Rest; target/sisa, koreksi drink gelas/ml, sleep jam tidur/bangun/kualitas, rest koreksi/timer, Bad Day Mode, XP progresif 200/300/400, Freeze mulai 0 earn tiap 7 hari cap 2.
- Mistake scope/dampak/kelemahan menjadi Repair Quest bertanggal; Little Achievement foto/share/edit/hapus dan caption Soula.
- Diary 3 section, mood, backsound ambient lokal, prompt, foto tulisan tangan, PIN, search/edit/backdate/hapus/ekspor teks, Diary Book bulan/Chapter/tahun/rentang + PDF print, popup jam diary in-app, reminder native diary/habit/tracker dengan quiet hours.
- Progress goals/improvement/weakness/tracker/streak/Freeze, statistik cakupan, Weekly Review menghasilkan keputusan + task bertanggal, Chapter Review perpanjang/ganti pendekatan/hentikan/tutup + fokus berikutnya.
- Profile persona/class, scope, routine, target, jam diary 24 jam, notifikasi, backsound, privasi/share, PIN, backup lokal export/import tanpa token, hapus data lokal, pengaturan Soula endpoint HTTPS `*.vercel.app` + app token lokal + generator token.
- Soula hanya saat dipanggil, GMT+7 24 jam, default sleep 7/drink 8/rest 60 mengikuti input, santai/akrab/kolaboratif istilah gim, context preview, session dibuang, diary hanya entry terpilih dengan consent eksplisit, hasil editable, breakdown boleh lebih dari 10, routine feedback, caption foto hanya bila dipilih, diary summary consent.
- Desain guild notebook `no_ai_slop`, Bitter judul + JetBrains Mono detail dibundel lokal dengan lisensi SIL OFL 1.1, curved rectangle horizontal, XP pixel 20 segmen, istilah Chapter.
- Verifikasi: JS syntax, logic tests 8/8, render smoke 13 halaman, simulasi migrasi SQLite, mock API Soula 15/15 termasuk fallback, build signed, manifest/permissions, SHA-256. Belum diuji di ponsel fisik/emulator; request Gemini asli dari APK belum diklaim berhasil. ZapJ melaporkan `/api/health` Vercel `true` semua.

### Tetap backlog / belum diklaim selesai

- Banyak main/major goal aktif bersamaan, widget, sync, group habits, health sync, OCR, sticker diary, KPI petualangan, reminder lokasi, beberapa reminder per habit, heatmap tahunan/statistik lanjutan, share card achievement lebih lengkap, backsound trek musik berlisensi, biometrik diary.
- Reminder native memakai inexact alarm sehingga Android dapat menggeser beberapa menit; PDF Diary Book memakai dialog cetak Android.

## Backlog setelah MVP — Further Development

- **[Further Development] Banyak main/major goal:** pengguna dapat menyimpan lebih dari satu main goal, dengan satu goal aktif sebagai fokus Chapter saat ini dan goal lain menunggu atau disiapkan untuk Chapter berikutnya; main goal aktif dapat diganti saat Chapter Review
- Little achievement share card yang lebih lengkap
- Caption achievement dibantu Soula — sudah ada di APK; pengembangan lanjutan hanya bila ada kebutuhan baru
- Backsound diary yang lebih lengkap — APK sudah punya ambient lokal; trek musik berlisensi tetap backlog
- Template mahasiswa — template dasar sudah ada di APK; katalog template lebih lengkap tetap backlog
- Widget pencatatan cepat
- Statistik berdasarkan kelompok cakupan — ringkasan dasar sudah ada di Progress APK; statistik lanjutan tetap backlog
- Sticker diary
- KPI petualangan
- Personal AI Buddy bernama **Soula** — dibuat sekarang (2026-12-16 malam) dengan jalur Gemini gratis + Vercel
  - Model: Gemini 4 Hydrogen (`gemini-4-hydrogen`) sebagai model free-tier tertinggi/default Soula melalui Vercel Function (`~/workspace/soulsona-ai-vercel/`, endpoint `POST /api/ai-buddy` + `GET /api/health`, subdomain `*.vercel.app` gratis), dengan fallback otomatis sekali ke Gemini 3.5 Flash-Lite (`gemini-3.5-flash-lite`) hanya bila model utama terkena quota/rate limit atau tidak tersedia. Fallback tidak dipakai untuk kegagalan auth, validasi, atau diary tanpa consent. Gemini API key hanya di Environment Variables Vercel; APK hanya menyimpan endpoint + app token lokal. ZapJ melaporkan project sudah di-deploy dan `/api/health` true semua pada 2026-12-17; panggilan Gemini asli dari aplikasi masih perlu diuji ZapJ dengan endpoint/token miliknya.
  - Tugas v1: `breakdown_goal` (pecahan middle/minor + First Step bertanggal), `routine_feedback`, `achievement_caption` (foto hanya bila pengguna memilih), `diary_summary` (hanya entry terpilih + consent eksplisit). Hasil AI selalu ditinjau/diedit sebelum disimpan.
  - Soula hanya aktif saat dipanggil dari aplikasi dan menunggu panggilan berikutnya; tidak berjalan, memantau, atau mengirim data otomatis. Selama satu sesi dibuka, Soula boleh memakai seluruh konteks aplikasi yang relevan yang ditampilkan pada pratinjau konteks (persona, class, level, Chapter, cakupan aktif, goal/pecahan, milestone, task, habit, tracker, routine, kelemahan, mistake, achievement, review, progress, dan ringkasan memori lokal). Konteks sesi hanya di memori aplikasi, dibuang saat sesi ditutup, dan tidak disimpan di Vercel/cloud. Diary dikecualikan dari konteks sesi: hanya entry terpilih dengan consent eksplisit.
  - Zona waktu Soula GMT+7 (Asia/Jakarta), jam 24 jam. Target mengikuti input pengguna; default normal sleep 7 jam, drink 8 gelas, rest 60 menit. Gaya Soula santai, akrab, kolaboratif, dan penuh istilah gim/RPG yang natural tanpa berlebihan.
  - Pemecahan main goal harus memahami input pengguna secara spesifik, bukan template generik. Jumlah pecahan menyesuaikan kompleksitas; contoh skripsi dapat sekitar 10 step berurutan mulai pengelompokan jurnal, proposal, kerangka berpikir, Bab 1 dan bab berikutnya, review/revisi, sampai skripsi di-ACC. Setiap pecahan tetap goal middle/minor yang dapat diedit dan diberi target tanggal/jam opsional; First Step konkret bertanggal. Setiap milestone/pecahan yang tercapai diapresiasi di aplikasi dengan pesan Soula bergaya gim, XP/achievement kecil sesuai aturan anti-farming (XP hanya sekali per milestone/goal), dan opsi mencatat little achievement/foto.
  - Free tier Gemini mempunyai kuota per project dan konten unpaid dapat dipakai untuk meningkatkan produk Google, sehingga diary sensitif tidak dikirim ke free tier dan diary tidak pernah dikirim otomatis.
  - Untuk pemakaian pribadi tahap ini, database APK lokal memakai SQLite di ponsel dan foto disimpan di penyimpanan lokal aplikasi. Tidak memakai Supabase atau cloud storage. Vercel hanya proxy API Soula, bukan database. Backup dilakukan melalui ekspor/impor file lokal tanpa app token; sinkronisasi cloud menjadi opsi tahap berikutnya.
- Feedback AI untuk major goal, kelemahan, dan routine dinamis
- Review refleksi diary bersama Soula
- OCR foto diary tertulis, jika diputuskan diperlukan
- Perkembangan visual persona yang lebih lengkap
- Widget Home Screen dan Lock Screen untuk melihat serta menyelesaikan habit tanpa membuka aplikasi
- Sinkronisasi habit melalui iCloud, WebDAV, atau layanan sinkronisasi lain
- Beberapa reminder untuk satu habit dan reminder khusus untuk review progress hari ini
- Statistik lanjutan, tren jangka panjang, heatmap tahunan, dan perbandingan completion rate antarperiode
- Star achievement atau reward visual khusus untuk penyelesaian habit
- Kustomisasi warna, ikon, dan tema habit yang lebih lengkap
- Import dan export backup habit
- Reminder berdasarkan lokasi
- Group habits bersama teman atau keluarga
- Sinkronisasi otomatis dengan Apple Health atau Health Connect untuk air, langkah, tidur, olahraga, dan kalori

## Fondasi teknis yang perlu dipikirkan sejak awal

- Akun pengguna
- Sinkronisasi data
- Mode offline
- Backup
- Ekspor data
- Penghapusan akun dan data
- Privasi diary, mistake, kelemahan, dan foto achievement
