# Tingkat A: status konten dan pertanyaan yang tersisa

Aturan: hanya fakta. Setiap isian di bawah punya sumber, atau ditandai kosong.
Field yang kosong tidak dirender di web.

## Luna POS: sudah terisi (perlu kamu cek sebelum tayang)

Sumber: vault `lunapos-second-brain/Projects/WM-Service-Charge/10 - Keputusan.md` dan `experience.ts`.

- `contribution.owned`: dari pernyataan peran yang sudah publik di halaman Experience.
- `decisions` (3): keputusan #1, #5, #12/#13 di catatan Service Charge. Catatan menyebut keputusan itu permintaan atau pilihan Isnul, dan satu di antaranya catatan dari PM.
- `reflection`: keputusan #8 lalu #11. Usulan jadwal lintas hari dicabut setelah komentar engineer di Figma. Ditulis apa adanya, dengan "doDifferently" yang saya turunkan dari kejadian itu.

Yang perlu kamu putuskan sebelum tayang:
1. Fitur Service Charge berstatus **Dalam Review** per 2026-11-11, belum rilis. Boleh dibahas publik sebagai contoh keputusan? Kalau LUNAPOS keberatan, ganti dengan keputusan dari fitur yang sudah rilis (Hold and Fire, Split Payment by Pax, QRIS Tap, KDS Table View; semuanya ada di `Projects/`).
2. Ukuran tim untuk `contribution.team`: belum ada di catatan mana pun.
3. Dampak: 1.000+ ke 10.000+ merchant tetap di `results`. Belum saya pindah ke `impact` karena saya tidak tahu sumber angkanya (data internal? dashboard?) dan tidak ada bukti angka itu akibat desain. Kalau mau diberi label `measured` atau `observed`, sebut sumbernya.

## TokoClippers: sengaja dibiarkan kosong

Vault TokoClippers (`Phase 1/Decisions`, ADR-P1-01 sampai 07) adalah **keputusan produk dan engineering** (CPM vs flat reward, escrow, moderation gate, Xendit). Pembuatnya tim dev KredoCode dan product, dan catatan itu menyebut peran tiap orang belum terverifikasi. Menulisnya sebagai keputusan desain kamu akan jadi klaim yang tidak bisa dipertanggungjawabkan.

Pertanyaan:
1. Dari keputusan di atas, mana yang benar-benar kamu pengaruhi dari sisi desain? Contoh yang mungkin: dua beranda (clipper vs creator), keadaan gagal/tertunda/berhasil di penarikan saldo.
2. Apa peran kamu persis di antara 8 orang di rapat 13 Feb 2026?
3. Apakah produknya sudah rilis ke produksi? Catatan di vault hanya mengamati staging.
4. Ada yang tidak berhasil atau yang akan kamu ubah?

## SAMASE: sengaja dibiarkan kosong

Vault berisi **target**, bukan hasil: 435 Founding Member, CPM ~Rp 299k, anggaran Rp 100-150 juta, semuanya ditandai "working estimate, belum final". Itu bukan dampak.

Pertanyaan:
1. Berapa Founding Member yang benar-benar terdaftar waktu grand opening? Berapa lead dan biaya per member aktual?
2. Target mana yang meleset? Itu bahan refleksi terbaik di studi kasus ini.
3. Apa yang kamu ubah di tengah jalan karena data campaign?

## Laba.id: sengaja dibiarkan kosong

Tidak ada catatan keputusan atau hasil di vault yang bisa saya temukan.

Pertanyaan:
1. Waktu kamu jadi product designer pertama, apa brief awalnya, dan apa yang kamu pertanyakan?
2. Satu keputusan desain untuk pengguna non-akuntan: pilihan, alasan, yang ditolak.
3. Ada angka (pengguna, transaksi tercatat, tingkat selesai onboarding)? Kalau tidak ada, tulis jujur "belum diukur".
4. Yang tidak berhasil, dan yang akan diubah hari ini.
