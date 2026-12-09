import { Component, useState } from "react";
import MentorCard from "./components/MentorCard.jsx";
import CustomButton from "./components/CustomButton.jsx";
import SessionTimer from "./components/SessionTimer.jsx";

// Class component sederhana untuk salam
class Salam extends Component {
  render() {
    return <h2>Halo, {this.props.nama}!</h2>;
  }
}

export default function App() {
  const [tampil, setTampil] = useState(true);
  return (
    <main className="app">
      <h1>Panel Sesi Belajar</h1>
      <Salam nama="peserta" />
      <div className="baris">
        <MentorCard nama="Dinda" keahlian="HTML/CSS" warna="#dbeafe" />
        <MentorCard nama="Andi" keahlian="JavaScript" warna="#dcfce7" />
      </div>
      <div className="baris">
        <CustomButton onClick={() => setTampil((t) => !t)}>
          {tampil ? "Sembunyikan" : "Tampilkan"} timer
        </CustomButton>
      </div>
      {/* Saat disembunyikan, SessionTimer dilepas sehingga state kembali ke 0 */}
      {tampil && <SessionTimer />}
    </main>
  );
}
