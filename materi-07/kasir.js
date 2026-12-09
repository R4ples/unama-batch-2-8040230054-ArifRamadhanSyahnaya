// Materi 07 — Kasir Kantin (JavaScript dasar)
const KATALOG = [
  { id: 1, nama: "Roti", harga: 20000, tersedia: true },
  { id: 2, nama: "Susu", harga: 15000, tersedia: true },
  { id: 3, nama: "Teh Botol", harga: 5000, tersedia: true },
  { id: 4, nama: "Keripik", harga: 10000, tersedia: false },
  { id: 5, nama: "Air Mineral", harga: 4000, tersedia: true },
];
const DISKON_ANGGOTA = 0.1;
const MINIMAL_DISKON = 50000;

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

// Validasi: kembalikan angka bulat positif, atau null jika ditolak.
function parseKuantitas(input) {
  if (typeof input === "string") input = input.trim();
  if (input === "" || input === null || input === undefined) return null;
  const angka = Number(input);
  if (Number.isNaN(angka) || !Number.isInteger(angka) || angka <= 0) return null;
  return angka;
}

let keranjang = [];
function tambah(idProduk, kuantitas) {
  const produk = KATALOG.find((p) => p.id === idProduk);
  const qty = parseKuantitas(kuantitas);
  if (!produk || !produk.tersedia) return console.log(`Ditolak: produk ${idProduk} tidak tersedia.`);
  if (qty === null) return console.log(`Ditolak: kuantitas ${JSON.stringify(kuantitas)} tidak valid.`);
  keranjang.push({ ...produk, qty });
}
function hapus(nama) {
  const i = keranjang.findIndex((it) => it.nama === nama);
  if (i !== -1) keranjang.splice(i, 1);
}

function cetakStruk(anggota) {
  const baris = keranjang.map((it) => ({ ...it, total: it.harga * it.qty })); // map
  const subtotal = baris.reduce((jml, it) => jml + it.total, 0); // reduce
  const diskon = anggota && subtotal >= MINIMAL_DISKON ? subtotal * DISKON_ANGGOTA : 0;
  console.log("STRUK KANTIN");
  for (const it of baris) console.log(`${it.nama} x${it.qty}`.padEnd(13) + rupiah(it.total).padStart(10));
  console.log("Subtotal".padEnd(13) + rupiah(subtotal).padStart(10));
  console.log("Diskon".padEnd(13) + rupiah(diskon).padStart(10));
  console.log("Total".padEnd(13) + rupiah(subtotal - diskon).padStart(10));
}

console.log("Produk tersedia:", KATALOG.filter((p) => p.tersedia).map((p) => p.nama).join(", ")); // filter

console.log("\n== Skenario 1: anggota, roti 2 + susu 1 ==");
tambah(1, "2"); tambah(2, "1");
cetakStruk(true);

console.log("\n== Skenario 2: nonanggota, keranjang sama ==");
cetakStruk(false);

console.log("\n== Skenario 3: susu dihapus (anggota) ==");
hapus("Susu");
cetakStruk(true);

console.log("\n== Skenario 4: validasi kuantitas ==");
for (const v of ["", "abc", "0", "-1", "1.5"]) tambah(3, v);
