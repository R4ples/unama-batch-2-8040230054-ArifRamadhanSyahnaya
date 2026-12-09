import { memo } from "react";

// memo: baris hanya dirender ulang bila props-nya berubah
function TaskRow({ tugas, onToggle }) {
  console.log("render baris", tugas.id);
  return (
    <li className={tugas.selesai ? "selesai" : ""}>
      <span className="isi">{tugas.selesai ? "✓" : "○"} {tugas.judul}</span>
      <button type="button" onClick={() => onToggle(tugas.id)}>{tugas.selesai ? "Aktifkan" : "Selesai"}</button>
    </li>
  );
}
export default memo(TaskRow);
