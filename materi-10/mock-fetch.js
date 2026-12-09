// Mock fetch yang meniru status dan payload endpoint pengguna.
// Mode dipilih lewat variabel lingkungan MODE: "normal" (default) atau "gagal".
const DATA = {
  1: { id: 1, name: "Andi Pratama", email: "andi@example.com" },
  2: { id: 2, name: "Dinda Putri", email: "dinda@example.com" },
};

export async function mockFetch(url) {
  await new Promise((r) => setTimeout(r, 100));
  if (process.env.MODE === "gagal") throw new TypeError("fetch failed: jaringan terputus");
  const id = Number(url.split("/").pop());
  const user = DATA[id];
  return {
    ok: Boolean(user),
    status: user ? 200 : 404,
    json: async () => (user ? user : {}),
  };
}
