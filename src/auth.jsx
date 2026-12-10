import { createContext, useContext, useState } from "react";

export const DEFAULT_USER = {
  name: "Vishal Khimsuriya",
  email: "vishal.j.khim@gmail.com",
  mobile: "+91 9099089554",
  state: "Gujarat",
  city: "Nadiad",
};

const KEY = "tii_user";
const REG_KEY = "tii_registered_user";
const AuthCtx = createContext(null);

const readJSON = (k) => {
  try {
    const s = localStorage.getItem(k);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(KEY));

  const save = (next) => {
    setUser(next);
    try {
      if (next) localStorage.setItem(KEY, JSON.stringify(next));
      else localStorage.removeItem(KEY);
    } catch {}
  };

  const login = (id, pwd) => {
    const clean = id.trim().toLowerCase();
    const digits = clean.replace(/\D/g, "").slice(-10);

    const reg = readJSON(REG_KEY);
    if (reg) {
      const regDigits = (reg.mobile || "").replace(/\D/g, "").slice(-10);
      if (
        (clean === reg.email.toLowerCase() || (digits && digits === regDigits)) &&
        pwd === reg.password
      ) {
        const { password, ...profile } = reg;
        save(profile);
        return { ok: true };
      }
    }

    const matchDefault =
      clean === DEFAULT_USER.email.toLowerCase() || digits === "9099089554";
    if (!matchDefault || pwd !== "12345678") {
      return { ok: false, error: "Invalid email/mobile or password." };
    }
    save(DEFAULT_USER);
    return { ok: true };
  };

  const signup = (data) => {
    const profile = {
      name: data.name.trim(),
      email: data.email.trim(),
      mobile: "+91 " + data.mobile.replace(/\D/g, "").slice(-10),
      state: data.state,
      city: data.city,
      role: data.role,
      category: data.category,
    };
    try {
      localStorage.setItem(
        REG_KEY,
        JSON.stringify({ ...profile, password: data.password }),
      );
    } catch {}
    save(profile);
  };

  const updateProfile = (patch) => save({ ...(user || DEFAULT_USER), ...patch });
  const logout = () => save(null);

  return (
    <AuthCtx.Provider value={{ user, login, signup, logout, updateProfile }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
