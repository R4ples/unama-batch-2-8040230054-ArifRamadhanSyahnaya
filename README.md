# Template Pengumpulan Praktik UNAMA Batch 2

Nama: [Arif-Ramadhan-Syahnaya]

NIM: [8040230054]

Jurusan: [Sistem-Informasi]

Buka README di folder materi, kerjakan source sesuai brief, lalu bandingkan hasil dengan contoh output. Folder bukti diisi setelah menjalankan pengujian.

| Folder | Materi | Panduan |
| --- | --- | --- |
| materi-01 | HTML dasar | [Buka README](materi-01/README.md) |
| materi-02 | HTML semantik dan form | [Buka README](materi-02/README.md) |
| materi-03 | CSS dasar | [Buka README](materi-03/README.md) |
| materi-04 | CSS layout dan responsif | [Buka README](materi-04/README.md) |
| materi-05 | Tailwind CSS dasar | [Buka README](materi-05/README.md) |
| materi-06 | Tailwind CSS lanjutan | [Buka README](materi-06/README.md) |
| materi-07 | JavaScript dasar | [Buka README](materi-07/README.md) |
| materi-08 | Function, scope, hoisting, closure, dan this | [Buka README](materi-08/README.md) |
| materi-09 | Prototype dan OOP | [Buka README](materi-09/README.md) |
| materi-10 | JavaScript asynchronous | [Buka README](materi-10/README.md) |
| materi-11 | DOM dan event | [Buka README](materi-11/README.md) |
| materi-12 | React dasar dan lifecycle | [Buka README](materi-12/README.md) |
| materi-13 | React hooks dan rendering | [Buka README](materi-13/README.md) |
| materi-14 | React pengelolaan data dan state | [Buka README](materi-14/README.md) |

## Pengumpulan

Kumpulkan **satu repositori Git atau satu file ZIP** berisi 14 folder tugas, dengan nama `unama-batch-2-nim-nama` (contoh: `unama-batch-2-23100123-andi`). Folder `node_modules/` dan `dist/` tidak dikumpulkan.

Untuk materi 05–06 dan 12–14 jalankan `npm ci` terlebih dahulu di folder tugas.

## Materi 01 — Profil Mahasiswa

Buka `materi-01/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Buka halaman | Tampil 1 `h1` dan 4 `h2` (Biodata, Keterampilan, Target Belajar, Kontak) |
| Klik tautan Kontak | URL berubah menjadi `index.html#kontak` dan halaman melompat ke bagian kontak |
| Periksa gambar lokal | `assets/foto.jpg` termuat (lebar asli 400 px) dan memiliki teks alternatif |

[Bukti tampilan](materi-01/bukti/tampilan.png)
## Materi 02 — Pendaftaran Workshop

Buka `materi-02/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Isi email `andi@` | Submit tertahan (`validity.valid = false`), URL tetap `index.html` |
| Isi semua field kecuali persetujuan | Submit tertahan, URL tetap `index.html` |
| Isi data valid | Terbuka `terima-kasih.html?nama=Andi+Pratama&email=andi%40example.com&...` dengan judul “Terima kasih sudah mendaftar.” |
| Putar dan jeda audio serta video | Keduanya dapat diputar dan dijeda |
| Periksa tabel | 3 sesi (09.00 HTML, 10.00 CSS, 11.00 Praktik) di bawah header kolom dan `caption` |

[Bukti tampilan](materi-02/bukti/tampilan.png)
## Materi 03 — Kartu Profil Mentor

Buka `materi-03/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Bio lima paragraf | Area bio dapat digulir (`scrollHeight > clientHeight`) |
| Padding 3rem dan border 10px | Kartu tetap berada di dalam kontainer berkat `box-sizing: border-box` |
| Lebar browser 375 px | Label “Mentor” tetap menempel 13 px dari pojok kanan atas kartu, tidak ada scroll horizontal |

[Bukti tampilan](materi-03/bukti/tampilan.png)
## Materi 04 — Galeri Proyek Mahasiswa

Buka `materi-04/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Lebar 375 px | 1 kolom, 6 kartu, tanpa scroll horizontal |
| Lebar 768 px | 2 kolom, 6 kartu, tanpa scroll horizontal |
| Lebar 1280 px | 3 kolom, 6 kartu, tanpa scroll horizontal |
| Tekan Tab | Fokus berpindah ke tautan “Lihat detail” dengan outline solid 3 px |
| Arahkan pointer ke kartu | Kartu naik 6 px (`translateY(-6px)`), rasio gambar tetap 1,33 (tidak gepeng) |

[Bukti tampilan](materi-04/bukti/tampilan.png)
## Materi 05 — Katalog Kelas

Masuk ke `materi-05`, jalankan `npm ci` lalu `npm start`. Biarkan watcher aktif dan buka `src/index.html` setelah `src/output.css` terbentuk (untuk sekali build gunakan `npm run build`).

| Skenario uji | Hasil aktual |
| --- | --- |
| Lebar 375 px | 1 kolom, 6 kartu |
| Lebar 768 px | 2 kolom, 6 kartu |
| Lebar 1280 px | 3 kolom, 6 kartu |
| Ubah utility latar header (`bg-indigo-700` menjadi `bg-emerald-700`) lalu build ulang | Warna header berubah dari indigo ke hijau setelah CSS dibangun ulang (dikembalikan seperti semula) |
| Klik tautan Daftar pada kartu ketiga | URL menjadi `index.html#daftar-3` dan bagian informasi kelas tampil |

[Bukti tampilan](materi-05/bukti/tampilan.png)
## Materi 06 — Form Terang/Gelap

Masuk ke `materi-06`, jalankan `npm ci` lalu `npm start`, kemudian buka `src/index.html`. Untuk menguji tema, klik tombol “Ganti tema” atau tambah/hapus class `dark` pada elemen `html`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Tanpa class `dark` | Mode terang: latar halaman terang, form putih, input putih |
| Dengan class `dark` | Mode gelap pada latar, form, dan input |
| Tekan Tab dari kolom nama | Fokus berpindah ke email dan border berubah ke warna token `brand` (cincin fokus terlihat) |
| Isi email `andi@` | Input email bergaya invalid (border merah); email valid kembali bergaya normal |
| Pilih “Kelas React (penuh)” | Opsi `disabled`, tidak bisa dipilih, nilai tetap kosong |

[Bukti tampilan](materi-06/bukti/tampilan.png) · [Bukti tampilan](materi-06/bukti/tampilan-gelap.png)
## Materi 07 — Kasir Kantin

Masuk ke folder `materi-07` dan jalankan `node kasir.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Anggota, roti 2 (`"2"`) dan susu 1 (`"1"`) | Subtotal Rp55.000, diskon Rp5.500, total Rp49.500 |
| Nonanggota dengan keranjang sama | Diskon Rp0, total Rp55.000 |
| Susu dihapus dengan `splice` (anggota) | Subtotal dan total Rp40.000 tanpa diskon (di bawah Rp50.000) |
| Kuantitas kosong, `abc`, `0`, `-1`, `1.5` | Kelimanya ditolak sebelum dihitung |

[Bukti output](materi-07/bukti/output.txt)
## Materi 08 — Penghitung Tiket Workshop

Masuk ke folder `materi-08` dan jalankan `node tiket.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Sesi A=5, B=3, pesan 2 tiket A | A tersisa 3, B tersisa 3 |
| Pesan 4 tiket A | Ditolak, sisa A tetap 3 |
| Pesan 0 dan 1.5 | Keduanya ditolak, sisa tetap 3 |
| Demo hoisting | Declaration dapat dipanggil sebelum definisi; function expression `const` menghasilkan `ReferenceError` yang tertangani |

[Bukti output](materi-08/bukti/output.txt)
## Materi 09 — Peminjaman Buku

Masuk ke folder `materi-09` dan jalankan `node perpustakaan.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Kode `BK-001` dan `ABC` | `BK-001` valid, `ABC` tidak valid |
| Kembalikan buku yang tersedia | Ditolak: “BK-001 belum dipinjam.” |
| Pinjam buku dua kali | Pertama berhasil, kedua ditolak (“sudah dipinjam”) |
| Kembalikan lalu pinjam lagi | Keduanya berhasil |
| Ringkasan buku fisik dan digital | Fisik maksimal 7 hari, digital maksimal 3 hari |
| Bandingkan method dua instance kelas sama | `true` (dibagi lewat prototype) |

[Bukti output](materi-09/bukti/output.txt)
## Materi 10 — Pencarian Pengguna

Gunakan Node.js 18+. Masuk ke folder `materi-10` lalu jalankan `node pengguna.js 1`. Secara bawaan program memakai `mock-fetch.js` agar hasil dapat diulang tanpa internet.

| Skenario uji | Hasil aktual |
| --- | --- |
| `node pengguna.js 1` | Nama Andi Pratama, email andi@example.com, lalu “Pencarian selesai.” |
| `node pengguna.js 9999` | “Pengguna tidak ditemukan.” (404) lalu “Pencarian selesai.” |
| `node pengguna.js abc` | Ditolak sebelum fetch dengan pesan ID tidak valid |
| `MODE=gagal node pengguna.js 1` | “Terjadi gangguan request” lalu “Pencarian selesai.” |

**Mengulang kondisi fetch.** Berhasil: `node pengguna.js 1`. Gagal 404: `node pengguna.js 9999`. Gagal jaringan: `MODE=gagal node pengguna.js 1` (Windows PowerShell: `$env:MODE="gagal"; node pengguna.js 1`). Untuk endpoint asli (butuh internet): `USE_REAL=1 node pengguna.js 1`.

[Bukti output](materi-10/bukti/output.txt)
## Materi 11 — Checklist Workshop

Buka `materi-11/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman | “0 item aktif” dan pesan daftar kosong tampil |
| Submit spasi saja | Ditolak dengan pesan “Judul tidak boleh kosong.”, jumlah tetap 0, halaman tidak reload |
| Tambah “Siapkan laptop” dan “Cek proyektor” | “2 item aktif” |
| Tandai satu selesai lalu aktifkan kembali | Jumlah 1 lalu 2; `aria-pressed` berubah `true` lalu `false` |
| Hapus keduanya | Pesan daftar kosong muncul kembali, tanpa error JavaScript |

[Bukti tampilan](materi-11/bukti/tampilan.png)
## Materi 12 — Panel Sesi Belajar

Masuk ke `materi-12`, jalankan `npm ci` lalu `npm run dev`, dan buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat halaman | Dua kartu mentor berbeda (Dinda, Andi) dan waktu 00:00 |
| Klik Mulai, tunggu ±3 detik; klik Mulai lagi | Timer 00:03, lalu 00:05 setelah 2 detik berikutnya (laju tetap 1 detik per detik; tombol Mulai nonaktif saat berjalan) |
| Klik Jeda lalu tunggu 2 detik | Angka tetap 00:05 |
| Klik Reset | 00:00 dan berhenti (Mulai aktif kembali) |
| Sembunyikan saat aktif, lalu tampilkan | Timer kembali mulai dari 00:00 dan tetap berhenti |

[Bukti tampilan](materi-12/bukti/tampilan.png)
## Materi 13 — Pengelola Tugas

Masuk ke `materi-13`, jalankan `npm ci` lalu `npm run dev`, dan buka alamat lokal yang dicetak Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Daftar baru | Pesan “Belum ada tugas.” |
| Tambah satu tugas manual | Fokus kembali ke input judul |
| Klik “Tambah 3 contoh” | Jumlah menjadi 4 dan tugas pertama tetap ada |
| Cari `DOM` dan `dom` | Hasil sama: 1 hasil dari 4 tugas |
| Cari `zzz` | Pesan “Tidak ada tugas yang cocok.” |
| Tandai tugas kedua | Hanya baris itu yang berstatus selesai |

[Bukti tampilan](materi-13/bukti/tampilan.png)
## Materi 14 — Buku Kontak

Masuk ke `materi-14`, jalankan `npm ci` lalu `npm run dev`, dan buka alamat lokal yang dicetak Vite. Data awal dibaca dari `public/contacts.json`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat awal | 2 kontak dari fixture |
| Submit nama kosong; email `andi@` | Pesan “Nama tidak boleh kosong.” dan “Email tidak valid.” |
| Tambah kontak valid lalu edit | Jumlah 3, form terisi saat Edit, jumlah tetap 3 setelah edit dan ID stabil |
| Blokir `contacts.json`, reload, buka blokir, klik Coba lagi | Muncul “Gagal memuat kontak” dengan tombol Coba lagi; setelahnya daftar tampil (2 kontak) |
| Fixture diganti `[]` | Pesan “Belum ada kontak.” |
| Hapus kontak terakhir | Daftar kosong |
| Klik Mode gelap | Header dan daftar kontak sama-sama berganti ke tema gelap |

**Mengulang kondisi fetch.** Loading: DevTools → Network → throttling *Slow 3G*, lalu reload. Gagal + retry: DevTools → Network → klik kanan `contacts.json` → *Block request URL*, reload, lalu buka blokir dan klik **Coba lagi**. Daftar kosong: ubah `public/contacts.json` menjadi `[]` lalu reload. Berhasil: kembalikan isi fixture awal.

[Bukti tampilan](materi-14/bukti/tampilan.png) · [Bukti tampilan](materi-14/bukti/tampilan-gelap.png)
## Rubrik per tugas

| Aspek | Bobot | Yang diperiksa |
| --- | ---: | --- |
| Kelengkapan dan hasil | 40% | Fitur wajib berjalan dan hasil sesuai brief |
| Penerapan konsep materi | 30% | Konsep pertemuan terlihat jelas di source |
| Pengujian dan ketepatan perilaku | 20% | Skenario utama teruji, termasuk input salah atau state kosong jika relevan |
| Kerapian dan cara menjalankan | 10% | Struktur, penamaan, dan README mudah diikuti |
