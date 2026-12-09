export default function MentorCard({ nama, keahlian, warna }) {
  return (
    <article className="kartu" style={{ background: warna }}>
      <strong>{nama}</strong> · {keahlian}
    </article>
  );
}
