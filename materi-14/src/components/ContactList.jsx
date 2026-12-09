import { useTheme } from "../ThemeContext.jsx";

export default function ContactList({ kontak, onEdit, onHapus }) {
  const { gelap } = useTheme(); // konsumen tema #2
  if (kontak.length === 0) return <p className="diam">Belum ada kontak.</p>;
  return (
    <ul data-testid="daftar" style={{ background: gelap ? "#0f172a" : "#f8fafc", padding: ".5rem 1rem", borderRadius: ".5rem" }}>
      {kontak.map((k) => (
        <li key={k.id}>
          <span className="isi">{k.nama} · {k.email} · {k.kategori}</span>
          <button type="button" onClick={() => onEdit(k)}>Edit</button>
          <button type="button" onClick={() => onHapus(k.id)} style={{ background: "#dc2626" }}>Hapus</button>
        </li>
      ))}
    </ul>
  );
}
