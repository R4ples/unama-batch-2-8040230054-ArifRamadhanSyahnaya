import { useTheme } from "../ThemeContext.jsx";

export default function Header() {
  const { gelap, ganti } = useTheme(); // konsumen tema #1
  return (
    <header className="baris" data-testid="header" style={{ justifyContent: "space-between", color: gelap ? "#fbbf24" : "#1e3a8a" }}>
      <h1 style={{ margin: 0 }}>Buku Kontak</h1>
      <button type="button" onClick={ganti}>{gelap ? "Mode terang" : "Mode gelap"}</button>
    </header>
  );
}
