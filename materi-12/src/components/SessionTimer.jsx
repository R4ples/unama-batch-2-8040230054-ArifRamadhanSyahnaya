import { useEffect, useState } from "react";
import CustomButton from "./CustomButton.jsx";

const format = (d) => `${String(Math.floor(d / 60)).padStart(2, "0")}:${String(d % 60).padStart(2, "0")}`;

export default function SessionTimer() {
  const [detik, setDetik] = useState(0);
  const [aktif, setAktif] = useState(false);

  useEffect(() => {
    if (!aktif) return;
    const id = setInterval(() => setDetik((d) => d + 1), 1000);
    return () => clearInterval(id); // cleanup saat dijeda atau dilepas
  }, [aktif]);

  return (
    <section>
      <p>Waktu sesi · <strong data-testid="waktu">{format(detik)}</strong> <small>({detik} detik)</small></p>
      <div className="baris">
        <CustomButton onClick={() => setAktif(true)} disabled={aktif}>Mulai</CustomButton>
        <CustomButton onClick={() => setAktif(false)} disabled={!aktif}>Jeda</CustomButton>
        <CustomButton onClick={() => { setAktif(false); setDetik(0); }}>Reset</CustomButton>
      </div>
    </section>
  );
}
