# SoulSona Guild — APK Android lokal

- File: `soulsona-guild.apk` (id.soulsona.guild, versi 0.5.0, Android 8.0+ / API 26+)
- APK native yang dapat diinstal langsung (bukan PWA/shortcut), ditandatangani dan terverifikasi dengan apksigner (v2+v3). Instalasi mungkin meminta izin "instal aplikasi tidak dikenal" karena belum lewat Play Store.
- Database SQLite lokal di ponsel: persona, goal/pecahan, milestone, task, habit, tracker, diary, achievement, review, XP ledger, Freeze, routine, kelemahan, mistake. Foto diary/achievement di penyimpanan lokal aplikasi.
- Tanpa izin internet, tanpa Supabase, tanpa cloud storage, dan tanpa sinkronisasi dengan versi Muse: data APK mulai kosong dan terpisah dari data artifact. Backup lewat ekspor/impor file JSON lokal di Profile (termasuk foto) agar tidak hilang saat ganti ponsel.
- Isi: Essential Setup, popup Deep Setup sekali per profil, Home HP=Sleep/MP=Drink/Stamina=Rest, tracker, pecahan goal personal dengan target tanggal+jam 24 jam opsional, task bertanggal, habit, jadwal, mistake/Repair Quest, achievement, diary ber-PIN, Diary Book per bulan/Chapter/tahun/rentang dengan ekspor PDF lewat cetak Android ("Save as PDF"), Progress, Weekly/Chapter Review, XP progresif 200/300/400 per blok level, streak dan Freeze.
- Batas jujur: aplikasi APK adalah paket mandiri fitur inti, bukan salinan 1:1 artifact full-stack Muse — habit di APK check-in harian sederhana (tanpa jadwal fleksibel/heatmap 21 minggu), backsound diary dan reminder notifikasi belum ada, dan PDF memakai dialog cetak Android. Belum diuji di ponsel fisik/emulator pada lingkungan build ini; yang terverifikasi: kompilasi, tanda tangan, isi APK, tanpa izin internet, dan uji logika layar/rumus.
- AI Buddy belum dibuat. Cloudflare Workers hanya rencana proxy API AI Buddy tahap berikutnya (menyembunyikan Gemini API key + rate limit), bukan database.
- Sumber dan skrip build: `~/workspace/soulsona-android/` (`build.sh`).
