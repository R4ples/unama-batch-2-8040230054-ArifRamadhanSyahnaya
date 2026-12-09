import { useEffect, useState } from "react";

const KOSONG = { nama: "", email: "", kategori: "Teman" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Controlled form; terisi otomatis ketika mode edit
export default function ContactForm({ sedangDiedit, onSimpan, onBatal }) {
  const [form, setForm] = useState(KOSONG);
  const [galat, setGalat] = useState({});

  useEffect(() => {
    setForm(sedangDiedit ?? KOSONG);
    setGalat({});
  }, [sedangDiedit]);

  const ubah = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  function kirim(e) {
    e.preventDefault();
    const baru = {};
    if (!form.nama.trim()) baru.nama = "Nama tidak boleh kosong.";
    if (!EMAIL.test(form.email.trim())) baru.email = "Email tidak valid.";
    setGalat(baru);
    if (Object.keys(baru).length) return;
    onSimpan({ ...form, nama: form.nama.trim(), email: form.email.trim() });
    setForm(KOSONG);
  }

  return (
    <form onSubmit={kirim} noValidate>
      <div className="baris">
        <input name="nama" value={form.nama} onChange={ubah} placeholder="Nama" aria-label="Nama" />
        <input name="email" value={form.email} onChange={ubah} placeholder="Email" aria-label="Email" />
        <select name="kategori" value={form.kategori} onChange={ubah} aria-label="Kategori">
          <option>Teman</option><option>Kampus</option><option>Keluarga</option>
        </select>
        <button type="submit">{sedangDiedit ? "Simpan perubahan" : "Simpan"}</button>
        {sedangDiedit && <button type="button" onClick={onBatal}>Batal</button>}
      </div>
      {galat.nama && <p className="galat">{galat.nama}</p>}
      {galat.email && <p className="galat">{galat.email}</p>}
    </form>
  );
}
