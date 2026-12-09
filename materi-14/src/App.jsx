import { useState } from "react";
import { ThemeProvider } from "./ThemeContext.jsx";
import { useContacts } from "./useContacts.js";
import Header from "./components/Header.jsx";
import ContactForm from "./components/ContactForm.jsx";
import ContactList from "./components/ContactList.jsx";

function Isi() {
  const { status, kontak, galat, dispatch, coba } = useContacts();
  const [diedit, setDiedit] = useState(null);

  function simpan(data) {
    if (diedit) { dispatch({ type: "EDIT", kontak: { ...data, id: diedit.id } }); setDiedit(null); }
    else dispatch({ type: "TAMBAH", kontak: data });
  }

  return (
    <main className="app">
      <Header />
      <ContactForm sedangDiedit={diedit} onSimpan={simpan} onBatal={() => setDiedit(null)} />
      {(status === "idle" || status === "loading") && <p className="diam">Memuat kontak...</p>}
      {status === "error" && (
        <p className="galat">Gagal memuat kontak ({galat}). <button type="button" onClick={coba}>Coba lagi</button></p>
      )}
      {status === "sukses" && (
        <ContactList kontak={kontak} onEdit={setDiedit}
          onHapus={(id) => { dispatch({ type: "HAPUS", id }); if (diedit?.id === id) setDiedit(null); }} />
      )}
    </main>
  );
}

export default function App() {
  return <ThemeProvider><Isi /></ThemeProvider>;
}
