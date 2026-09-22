import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { apiGet, apiPost, setUnauthorizedHandler, TOKEN_KEY } from "../api/client";
import { getToken, setToken, deleteToken } from "../api/storage";
import { connectSocket, disconnectSocket } from "../api/socket";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(async () => {
    await deleteToken(TOKEN_KEY);
    disconnectSocket();
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => logout());
  }, [logout]);

  useEffect(() => {
    (async () => {
      const token = await getToken(TOKEN_KEY);
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { user: me } = await apiGet("/auth/me");
        setUser(me);
        connectSocket(token);
      } catch {
        await deleteToken(TOKEN_KEY);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = useCallback(async (email, password) => {
    const { token, user: loggedInUser } = await apiPost("/auth/login", { email, password });
    await setToken(TOKEN_KEY, token);
    connectSocket(token);
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

  const signup = useCallback(async (payload) => {
    const { token, user: newUser } = await apiPost("/auth/signup", payload);
    await setToken(TOKEN_KEY, token);
    connectSocket(token);
    setUser(newUser);
    return newUser;
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
