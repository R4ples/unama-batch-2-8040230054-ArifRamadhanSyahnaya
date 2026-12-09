import { createContext, useContext, useState } from "react";

const ThemeContext = createContext({ gelap: false, ganti: () => {} });
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const [gelap, setGelap] = useState(false);
  return (
    <ThemeContext.Provider value={{ gelap, ganti: () => setGelap((g) => !g) }}>
      <div className={gelap ? "gelap" : ""} data-tema={gelap ? "gelap" : "terang"} style={{ minHeight: "100vh", display: "flow-root" }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
