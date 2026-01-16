import React, { createContext, useEffect, useMemo, useState } from "react";

export const AuthContext = createContext(null);

// Backend base URL (Flask)
const API_BASE_URL = "http://127.0.0.1:5001";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("access_token") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("auth_user");
    return raw ? JSON.parse(raw) : null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isAuthenticated = Boolean(token);

  // Load current user if token exists
  useEffect(() => {
    async function fetchCurrentUser() {
      if (!token) return;

      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          setToken("");
          setUser(null);
          localStorage.removeItem("access_token");
          localStorage.removeItem("auth_user");
          return;
        }

        const me = await response.json();
        setUser(me);
        localStorage.setItem("auth_user", JSON.stringify(me));
      } catch (err) {
        console.error("Failed to fetch current user:", err);
      }
    }

    fetchCurrentUser();
  }, [token]);

  // Backend expects email/password
  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || data?.error || "Invalid credentials");
      }

      const newToken = data.access_token || data.token;
      if (!newToken) throw new Error("No token returned from server");

      setToken(newToken);
      setUser(data.user || null);

      localStorage.setItem("access_token", newToken);
      localStorage.setItem("auth_user", JSON.stringify(data.user || null));

      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken("");
    setUser(null);
    setError(null);
    localStorage.removeItem("access_token");
    localStorage.removeItem("auth_user");
  };

  const value = useMemo(
    () => ({ user, token, loading, error, isAuthenticated, login, logout }),
    [user, token, loading, error, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
