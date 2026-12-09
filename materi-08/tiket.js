// Materi 08 — Penghitung Tiket Workshop (function, scope, closure, this, hoisting)

// Function expression untuk validasi jumlah
const validasiJumlah = function (jumlah) {
  return Number.isInteger(jumlah) && jumlah > 0;
};

// Arrow function untuk memformat ringkasan
const formatRingkasan = (nama, pesan) => `Sesi ${nama} — ${pesan}`;

// Function declaration: kuota hidup di scope fungsi (closure)
function buatSesi(nama, kuotaAwal) {
  let kuota = kuotaAwal; // privat, hanya bisa diakses lewat method di bawah
  return {
    nama, // disimpan di object
    pesan(jumlah) {
      if (!validasiJumlah(jumlah)) return formatRingkasan(this.nama, `Jumlah ${jumlah} ditolak (harus bilangan bulat positif). Sisa ${kuota}.`);
      if (jumlah > kuota) return formatRingkasan(this.nama, `Pemesanan ${jumlah} tiket ditolak. Sisa ${kuota}.`);
      kuota -= jumlah;
      return formatRingkasan(this.nama, `${jumlah} tiket dipesan. Sisa ${kuota}.`);
    },
    lihatSisa() {
      return formatRingkasan(this.nama, `Sisa ${kuota}.`);
    },
    namaSesi() { return this.nama; }, // method biasa memakai this
  };
}

const sesiA = buatSesi("A", 5);
const sesiB = buatSesi("B", 3);

console.log("== Skenario 1: pesan 2 tiket A ==");
console.log(sesiA.pesan(2));
console.log(sesiA.lihatSisa());
console.log(sesiB.lihatSisa());

console.log("\n== Skenario 2: pesan 4 tiket A (melebihi sisa) ==");
console.log(sesiA.pesan(4));
console.log(sesiA.lihatSisa());

console.log("\n== Skenario 3: jumlah tidak valid ==");
console.log(sesiA.pesan(0));
console.log(sesiA.pesan(1.5));

console.log("\n== Demo this ==");
console.log("this.nama dari sesiB.namaSesi():", sesiB.namaSesi());

console.log("\n== Skenario 4: demo hoisting ==");
{
  try {
    console.log("Declaration sebelum definisi:", salamDeclaration());
    console.log("Expression sebelum definisi:", salamExpression());
  } catch (err) {
    console.log(`Hoisting — declaration berhasil; expression menghasilkan ${err.name}.`);
  }
  function salamDeclaration() { return "berhasil dipanggil (hoisted)"; }
  const salamExpression = function () { return "tidak akan sampai ke sini"; };
}
