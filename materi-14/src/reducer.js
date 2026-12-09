export const initialState = { status: "idle", kontak: [], galat: null };

// Action: MUAT_MULAI, MUAT_SUKSES, MUAT_GAGAL, TAMBAH, EDIT, HAPUS
export function contactsReducer(state, action) {
  switch (action.type) {
    case "MUAT_MULAI": return { ...state, status: "loading", galat: null };
    case "MUAT_SUKSES": return { status: "sukses", kontak: action.kontak, galat: null };
    case "MUAT_GAGAL": return { ...state, status: "error", galat: action.galat };
    case "TAMBAH": {
      const idBaru = state.kontak.reduce((m, k) => Math.max(m, k.id), 0) + 1;
      return { ...state, kontak: [...state.kontak, { ...action.kontak, id: idBaru }] };
    }
    case "EDIT": // ID tidak berubah
      return { ...state, kontak: state.kontak.map((k) => (k.id === action.kontak.id ? { ...k, ...action.kontak } : k)) };
    case "HAPUS": return { ...state, kontak: state.kontak.filter((k) => k.id !== action.id) };
    default: return state;
  }
}
