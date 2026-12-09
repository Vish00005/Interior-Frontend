import { createContext, useContext, useState } from "react";

export const DEFAULT_USER = {
  name: "Vishal Khimsuriya",
  email: "vishal.j.khim@gmail.com",
  mobile: "+91 9099089554",
  state: "Gujarat",
  city: "Nadiad",
};

const KEY = "tii_user";
const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const save = (next) => {
    setUser(next);
    try {
      if (next) localStorage.setItem(KEY, JSON.stringify(next));
      else localStorage.removeItem(KEY);
    } catch {}
  };

  const login = (id, pwd) => {
    const clean = id.trim().toLowerCase();
    const digits = clean.replace(/\D/g, "");
    const matchId =
      clean === DEFAULT_USER.email.toLowerCase() ||
      digits === "9099089554" ||
      digits === "919099089554";
    if (!matchId || pwd !== "12345678") {
      return { ok: false, error: "Invalid email/mobile or password." };
    }
    save(DEFAULT_USER);
    return { ok: true };
  };

  const updateProfile = (patch) => save({ ...(user || DEFAULT_USER), ...patch });
  const logout = () => save(null);

  return (
    <AuthCtx.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
