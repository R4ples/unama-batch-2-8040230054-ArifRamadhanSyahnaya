// Materi 09 — Peminjaman Buku (Prototype dan OOP)
class Buku {
  #dipinjam = false; // private field

  constructor(kode, judul) {
    if (!Buku.validasiKode(kode)) throw new Error(`Kode buku tidak valid: ${kode}`);
    this.kode = kode;
    this.judul = judul;
  }

  // static method: format BK-001
  static validasiKode(kode) {
    return /^BK-\d{3}$/.test(kode);
  }

  // private method validasi perubahan status
  #ubahStatus(statusBaru) {
    if (this.#dipinjam === statusBaru) return false;
    this.#dipinjam = statusBaru;
    return true;
  }

  pinjam() {
    return this.#ubahStatus(true) ? `${this.kode} berhasil dipinjam.` : `${this.kode} sudah dipinjam.`;
  }

  kembalikan() {
    return this.#ubahStatus(false) ? `${this.kode} berhasil dikembalikan.` : `${this.kode} belum dipinjam.`;
  }

  get batasHari() { return 0; } // dioverride
  get jenis() { return "Umum"; }

  ringkasan() {
    return `${this.kode} · ${this.judul} · ${this.jenis} · Maksimal ${this.batasHari} hari`;
  }
}

class BukuFisik extends Buku {
  get batasHari() { return 7; }
  get jenis() { return "Fisik"; }
}

class BukuDigital extends Buku {
  get batasHari() { return 3; }
  get jenis() { return "Digital"; }
}

const daftar = [new BukuFisik("BK-001", "Dasar HTML"), new BukuDigital("BK-002", "Dasar JavaScript")];

console.log("== Ringkasan (polimorfisme) ==");
daftar.forEach((b) => console.log(b.ringkasan()));

console.log("\n== Validasi kode (static) ==");
console.log("BK-001 valid?", Buku.validasiKode("BK-001"));
console.log("ABC valid?", Buku.validasiKode("ABC"));

const [fisik] = daftar;
console.log("\n== Pengembalian buku yang tersedia ==");
console.log(fisik.kembalikan());

console.log("\n== Pinjam dua kali ==");
console.log(fisik.pinjam());
console.log(fisik.pinjam());

console.log("\n== Kembalikan lalu pinjam lagi ==");
console.log(fisik.kembalikan());
console.log(fisik.pinjam());

console.log("\n== Prototype ==");
const a = new BukuFisik("BK-003", "Git");
const b = new BukuFisik("BK-004", "Node");
console.log("Method publik dibagi lewat prototype:", a.pinjam === b.pinjam);
