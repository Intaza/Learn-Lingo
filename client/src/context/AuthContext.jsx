// client/src/context/AuthContext.jsx
import { createContext, useState, useEffect } from "react";
import API from "../api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setProgress(null);
  };

  // Decode JWT helper
  const decodeToken = (token) => {
    try {
      return JSON.parse(atob(token.split(".")[1]));
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      const decoded = decodeToken(token);
      if (!decoded || decoded.exp * 1000 < Date.now()) {
        logout();
        return;
      }

      try {
        // fetch user
        const resUser = await API.get("/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(resUser.data.user);

        // fetch progress
        const resProgress = await API.get("/progress/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProgress(resProgress.data.progress);

        // Auto logout when token expires
        const timeout = decoded.exp * 1000 - Date.now();
        setTimeout(logout, timeout);
      } catch (err) {
        console.error("Auth check failed:", err.response?.data || err.message);
        logout();
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, logout, progress, setProgress }}>
      {children}
    </AuthContext.Provider>
  );
};
