// Materi 11 — Checklist Workshop (DOM dan event)
const form = document.querySelector("#form-item");
const inputJudul = document.querySelector("#judul");
const galat = document.querySelector("#galat");
const daftar = document.querySelector("#daftar");
const kosong = document.querySelector("#kosong");
const jumlah = document.querySelector("#jumlah");

// Perbarui penghitung dan pesan kosong setelah setiap perubahan
function perbarui() {
  const total = daftar.children.length;
  const aktif = daftar.querySelectorAll("li:not(.selesai)").length;
  jumlah.textContent = `${aktif} item aktif`;
  kosong.hidden = total > 0;
}

function buatItem(judul) {
  const li = document.createElement("li");

  const teks = document.createElement("span");
  teks.className = "judul";
  teks.textContent = judul; // aman dari injeksi HTML

  const tombolStatus = document.createElement("button");
  tombolStatus.type = "button";
  tombolStatus.textContent = "Selesai";
  tombolStatus.setAttribute("aria-pressed", "false");
  tombolStatus.addEventListener("click", () => {
    const selesai = li.classList.toggle("selesai");
    tombolStatus.setAttribute("aria-pressed", String(selesai));
    tombolStatus.textContent = selesai ? "Aktifkan" : "Selesai";
    perbarui();
  });

  const tombolHapus = document.createElement("button");
  tombolHapus.type = "button";
  tombolHapus.className = "hapus";
  tombolHapus.textContent = "Hapus";
  tombolHapus.addEventListener("click", () => {
    li.remove();
    perbarui();
  });

  li.append(teks, tombolStatus, tombolHapus);
  return li;
}

form.addEventListener("submit", (e) => {
  e.preventDefault(); // cegah reload halaman
  const judul = inputJudul.value.trim();
  if (judul === "") {
    galat.textContent = "Judul tidak boleh kosong.";
    galat.hidden = false;
    inputJudul.focus();
    return;
  }
  galat.hidden = true;
  daftar.append(buatItem(judul));
  inputJudul.value = "";
  inputJudul.focus();
  perbarui();
});

perbarui();
