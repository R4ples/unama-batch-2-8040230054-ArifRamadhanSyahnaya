import { useCallback, useMemo, useRef, useState } from "react";
import TaskRow from "./components/TaskRow.jsx";

let idBerikut = 1; // sumber ID unik

export default function App() {
  const [tugas, setTugas] = useState([]);
  const [cari, setCari] = useState("");
  const [judul, setJudul] = useState("");
  const inputRef = useRef(null);

  const hasil = useMemo(() => {
    const kata = cari.trim().toLowerCase();
    return tugas.filter((t) => t.judul.toLowerCase().includes(kata));
  }, [tugas, cari]);

  function tambah(e) {
    e.preventDefault();
    const bersih = judul.trim();
    if (!bersih) return;
    const id = idBerikut++;
    setTugas((lama) => [...lama, { id, judul: bersih, selesai: false }]);
    setJudul("");
    inputRef.current.focus(); // kembalikan fokus ke input
  }

  // Updater fungsional dipanggil tiga kali; ID dibuat lebih dulu agar berbeda
  function tambahContoh() {
    const contoh = ["Latihan DOM", "Baca dokumentasi React", "Kerjakan kuis"];
    contoh.forEach((nama) => {
      const id = idBerikut++;
      setTugas((lama) => [...lama, { id, judul: nama, selesai: false }]);
    });
  }

  // Callback stabil: memakai updater fungsional sehingga selalu memakai data terbaru
  const ubahStatus = useCallback((id) => {
    setTugas((lama) => lama.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t)));
  }, []);

  let isi;
  if (tugas.length === 0) isi = <p className="diam">Belum ada tugas.</p>;
  else if (hasil.length === 0) isi = <p className="diam">Tidak ada tugas yang cocok.</p>;
  else isi = <ul>{hasil.map((t) => <TaskRow key={t.id} tugas={t} onToggle={ubahStatus} />)}</ul>;

  return (
    <main className="app">
      <h1>Pengelola Tugas</h1>
      <form className="baris" onSubmit={tambah}>
        <input ref={inputRef} value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Judul tugas" aria-label="Judul tugas" />
        <button type="submit">Tambah</button>
        <button type="button" onClick={tambahContoh}>Tambah 3 contoh</button>
      </form>
      <div className="baris">
        <label htmlFor="cari">Cari</label>
        <input id="cari" value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari tugas" />
      </div>
      <p data-testid="jumlah">Filter menampilkan {hasil.length} hasil dari {tugas.length} tugas.</p>
      {isi}
    </main>
  );
}
