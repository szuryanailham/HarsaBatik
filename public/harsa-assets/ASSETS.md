# Aset foto Harsa Batik

## Yang sudah ada (dari foto yang Anda unggah, hanya PLACEHOLDER)
| File | Dipakai di | Catatan |
|---|---|---|
| hero/hero.jpg | Hero dan carousel Instagram | 768 px, terlalu kecil untuk layar lebar |
| produk-wanita/*.jpg (3) | Kartu produk wanita | Potongan dari foto hero, diperbesar 2x, agak lembut |
| produk-pria/*.jpg (2) | Kartu produk pria | Dari foto pria, diperbesar 2x |
| detail/*.jpg (3) | Kartu detail motif | Diperbesar 4x, jelas buram. Ganti dengan foto makro asli |

## Yang perlu Anda foto atau siapkan
| Kebutuhan | Jumlah | Ukuran minimum | Rasio | Nama file |
|---|---|---|---|---|
| Hero (model, ruang kosong di kiri/atas untuk teks) | 1 | 2400 x 1350 | 16:9 | hero.jpg |
| Hero mobile (opsional, potret) | 1 | 1200 x 1500 | 4:5 | hero-mobile.jpg |
| Foto produk per potong, satu per produk, latar polos | 1 per produk | 1200 x 1500 | 4:5 | produk-[nama].jpg |
| Foto detail motif (kain close-up) | 1 per produk | 1200 x 1500 | 4:5 | detail-[nama].jpg |
| Foto Instagram / komunitas | 6-8 | 1080 x 1350 | 4:5 | ig-01.jpg dst |
| Gambar share (Open Graph) | 1 | 1200 x 630 | 1.91:1 | og.jpg |
| Logo | 1 | SVG | bebas | logo.svg |
| Ikon situs | 1 | 512 x 512 | 1:1 | icon.png |

## Panduan pemotretan
- Model wanita dan pria, pencahayaan lembut, latar polos (abu, krem, atau putih) agar serasi dengan halaman.
- Seragamkan sudut, jarak, dan tinggi kamera di semua foto produk.
- Sisakan ruang di sekitar model supaya potongan 4:5 tidak memotong kepala atau kaki.
- Simpan JPG kualitas 85-90 atau WebP. Next.js akan mengecilkannya otomatis.
- Pastikan Anda punya izin pakai foto dari model dan fotografer.
- Letakkan file di public/images/ dan sesuaikan nama di src/lib/data.ts.
