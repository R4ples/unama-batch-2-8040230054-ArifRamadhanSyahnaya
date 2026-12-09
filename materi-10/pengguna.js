// Materi 10 — Pencarian Pengguna (asynchronous). Node.js 18+, jalankan: node pengguna.js 1
import { mockFetch } from "./mock-fetch.js";

const BASE_URL = "https://jsonplaceholder.typicode.com/users";
// Gunakan fetch asli dengan USE_REAL=1, selain itu pakai mock agar hasil dapat diulang.
const ambil = process.env.USE_REAL === "1" ? fetch : mockFetch;

// --- Demo callback ---
function demoCallback() {
  console.log("[callback] mulai");
  setTimeout(() => console.log("[callback] dijalankan setelah 50 ms"), 50);
  console.log("[callback] selesai didaftarkan (urutan: ini tampil lebih dulu)");
}

// --- Demo Promise ---
function demoPromise(berhasil) {
  return new Promise((resolve, reject) => {
    setTimeout(() => (berhasil ? resolve("Promise resolve") : reject(new Error("Promise reject"))), 30);
  })
    .then((v) => console.log(`[promise] ${v}`))
    .catch((e) => console.log(`[promise] ${e.message}`))
    .finally(() => console.log("[promise] finally"));
}

// --- Pencarian utama ---
async function cariPengguna(argumen) {
  const id = Number(argumen);
  if (argumen === undefined || !Number.isInteger(id) || id <= 0) {
    console.log("ID tidak valid. Masukkan bilangan bulat positif, contoh: node pengguna.js 1");
    return;
  }
  console.log(`Memuat pengguna ${id}...`);
  try {
    const response = await ambil(`${BASE_URL}/${id}`);
    if (!response.ok) {
      if (response.status === 404) console.log("Pengguna tidak ditemukan.");
      else console.log(`Gangguan request: status ${response.status}.`);
      return;
    }
    const user = await response.json();
    console.log(`Nama: ${user.name}`);
    console.log(`Email: ${user.email}`);
  } catch (err) {
    console.log(`Terjadi gangguan request: ${err.message}`);
  } finally {
    console.log("Pencarian selesai.");
  }
}

demoCallback();
await demoPromise(true);
await demoPromise(false);
console.log("");
await cariPengguna(process.argv[2]);
