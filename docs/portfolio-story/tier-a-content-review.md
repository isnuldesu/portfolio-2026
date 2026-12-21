# Tingkat A: status konten dan hal yang perlu kamu cek

Aturan: hanya fakta. Setiap isian punya sumber di vault, atau memang dibiarkan kosong.
Field yang kosong tidak dirender di web.

## Luna POS

Sumber: `lunapos-second-brain/Projects/*` (Service Charge, Split Payment, Hold & Fire, KDS Table View).
- Lima keputusan, dua kegagalan, peran. Fitur dianggap sudah rilis (arahan kamu).
- Beberapa aturan di vault ditandai "usulan" yang kamu setujui. Saya hanya memakai yang ditandai permintaan atau pilihan kamu.
- Ukuran tim belum ada. Angka 1.000+ ke 10.000+ merchant tetap di `results` karena sumbernya belum diketahui.

## TokoClippers

Sumber: `tokoclippers-second-brain` (MOM rapat dev 13 Feb 2026, ADR Phase 1, PRD Phase 2).
- Empat keputusan ditandai **oleh tim**, bukan kamu: CPM, ubah harga lewat Duplikat, fee dua sisi, leaderboard ditunda. Labelnya di web "Yang diputuskan tim". Alasannya: catatan itu keputusan produk dan UX hasil rapat bersama, bukan keputusan desainmu sendiri.
- Peran: dokumentasi produk (kamu pemelihara vault). Tim: delapan orang di rapat dev, peran per orang belum terkonfirmasi di catatan.
- Refleksi: koreksi "Eksklusif" (6 Jun 2026) dan dokumentasi Phase 1 yang direkonstruksi dari staging.
- Kosong: dampak (hanya staging yang teramati, status produksi tidak diketahui).

Perlu kamu jawab:
1. Keputusan desain mana yang benar-benar kamu pegang (tema oranye, dua beranda, alur penarikan saldo)? Kalau ada, tambahkan sebagai keputusan "saya" lengkap dengan alasannya.
2. Benar kamu yang menulis kalimat "saya sempat menulis Eksklusif sebagai pilihan layanan"? Catatannya hanya menyebut "versi sebelumnya" dan koreksi dari Asrof, Iqbal, dan kamu.
3. Sudah rilis ke produksi? Ada angka (clipper aktif, project, nilai transaksi)?

## SAMASE

Sumber: `samase-sports-club/12 - Marketing Strategy 2026` (Executive Summary, tabel "Ditinggalkan vs Dipilih", Budget & KPIs) dan `16 - Marketing Tools/Serah Terima 2026-08-17` (berita acara).
- Lima keputusan dengan alasan dan yang ditolak, brief dan reframe, peran.
- Dampak: tiga butir berlabel "pengamatan" dengan sumbernya: landing page live, back office dipakai tim, dan serah terima tertulis (33 akun dan layanan, owner dari satu jadi empat).
- Empat kegagalan, dua terakhir dari berita acara: semua operasi lewat satu akun bersama, dan pencadangan basis data yang tidak berjalan.
- Hasil Founding Member: sekitar 100 dari target 435 (dari kamu, ditulis sebagai perkiraan, belum diaudit). Biaya per member aktual masih kosong; vault hanya berisi target.

Perlu kamu jawab:
1. Berapa tepatnya Founding Member yang terdaftar, dan berapa biaya per member aktual? Sekarang tertulis "sekitar 100".
2. Rencana awal "ROI 183% dengan iklan Rp350 juta" itu rencana kamu sendiri atau dokumen klien sebelumnya? Saya menulisnya sebagai "rencana awal" dan "saya tinggalkan". Koreksi kalau salah.
3. Alasan dua nada (netral digital, Islamic lifestyle offline) tidak tercatat. Kalimat alasannya saya turunkan sendiri. Ganti dengan alasan yang sebenarnya.

## Laba.id

Tidak ada catatan di vault (sudah dicari di seluruh Second Brain). Diisi dari teks halaman dan jawaban kamu.
- Peran dan satu keputusan (dua produk di satu sistem), dari teks halaman.
- Dampak, dari kamu: lebih dari 10 merchant (perkiraan), semuanya lewat koneksi stakeholder, belum ada adopsi luas.
- Refleksi: belum keluar dari jaringan stakeholder. Kalimat "belum diuji merchant yang datang sendiri" dan pelajarannya turunan saya, ganti kalau kurang tepat.
- Brief dan reframe: sengaja kosong. Kamu bilang idenya datang dari PM dan tim dev, tapi belum menyebut apa yang kamu pertanyakan atau ubah. Tidak saya karang.
- Keputusan desain kedua: kamu memilih A (bahasa sehari-hari). Sudah di situs. Alasan dan alternatif yang ditolak saya tulis dari teks masalah di halaman, bukan dari katamu. Ganti kalau alasan aslinya beda, atau kalau alternatif yang kamu tolak bukan tooltip.

Kandidat keputusan kedua (A dipilih):
- A. Bahasa sehari-hari menggantikan istilah akuntansi di pencatatan (mis. "uang masuk" dan "uang keluar" alih-alih debit dan kredit). Alasan: masalah yang ditulis di halaman adalah pemilik UMKM yang belum belajar akuntansi. Ditolak: istilah akuntansi baku dengan tooltip penjelasan.
- B. Laba Saku hanya untuk mencatat cepat, pembukuan penuh tetap di Laba Bisnis. Alasan: mencatat saat kejadian harus selesai dalam hitungan detik. Ditolak: semua fitur Bisnis dibawa ke ponsel.
- C. Membangun design system sebelum layar pertama. Alasan: belum ada desainer sebelumnya dan dua produk berjalan bersamaan. Ditolak: mendesain layar per layar lalu merapikan belakangan.
Rekomendasi saya: C, karena paling dekat dengan fakta yang sudah tertulis di halaman (tidak ada aset desain sebelumnya, dua produk sekaligus). A dan B masuk akal tapi saya tidak punya bukti kamu memilihnya.

Perlu kamu jawab:
1. Apa yang kamu pertanyakan atau ubah dari permintaan awal PM? Kalau tidak ada, brief dan reframe tetap kosong.
2. Alasan keputusan A dan alternatif yang kamu tolak: sesuai tulisan di atas, atau ada yang beda?
