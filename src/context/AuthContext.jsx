import React, { createContext, useContext, useEffect, useState } from "react";
import { mockApi } from "../services/mockApi";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("culturaapp_auth");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("culturaapp_token"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem("culturaapp_auth", JSON.stringify(user));
    else localStorage.removeItem("culturaapp_auth");
    if (token) localStorage.setItem("culturaapp_token", token);
    else localStorage.removeItem("culturaapp_token");
  }, [user, token]);

  async function login(username, password) {
    setLoading(true);
    try {
      const res = await mockApi.login(username, password);
      setUser(res.user);
      setToken(res.token);
      setLoading(false);
      return { ok: true };
    } catch (err) {
      setLoading(false);
      return { ok: false, error: err.message || "Error en login" };
    }
  }

  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem("culturaapp_token");
    localStorage.removeItem("culturaapp_auth");
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() { return useContext(AuthContext); }
