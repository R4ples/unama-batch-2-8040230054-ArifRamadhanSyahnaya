import { useCallback, useEffect, useReducer } from "react";
import { contactsReducer, initialState } from "./reducer.js";

// Custom hook: memuat kontak awal dari fixture lokal dengan fetch
export function useContacts(url = "/contacts.json") {
  const [state, dispatch] = useReducer(contactsReducer, initialState);

  const muat = useCallback(async () => {
    dispatch({ type: "MUAT_MULAI" });
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      dispatch({ type: "MUAT_SUKSES", kontak: await res.json() });
    } catch (err) {
      dispatch({ type: "MUAT_GAGAL", galat: err.message });
    }
  }, [url]);

  useEffect(() => { muat(); }, [muat]);

  return { ...state, dispatch, coba: muat };
}
