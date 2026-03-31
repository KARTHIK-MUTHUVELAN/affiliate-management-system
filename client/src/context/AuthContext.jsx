import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api, { setAuthToken } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("ams_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setUser(data.user);
      localStorage.setItem("ams_user", JSON.stringify(data.user));
      setAuthToken(data.token);
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      // ignore
    }
    setUser(null);
    localStorage.removeItem("ams_user");
    setAuthToken(null);
  };

  useEffect(() => {
    const token = localStorage.getItem("ams_token");
    if (!token) return;
    api.get("/auth/me").then(({ data }) => {
      setUser(data);
      localStorage.setItem("ams_user", JSON.stringify(data));
    }).catch(() => {
      logout();
    });
  }, []);

  const value = useMemo(() => ({ user, setUser, login, logout, loading }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
