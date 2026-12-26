import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "fitpulse_users";
const SESSION_KEY = "fitpulse_session";

const readUsers = () => {
  try {
    const u = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(u) ? u : [];
  } catch {
    return [];
  }
};

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(readUsers);
  const [user, setUser] = useState(() => {
    const email = localStorage.getItem(SESSION_KEY);
    if (!email) return null;
    return readUsers().find((u) => u.email === email) || null;
  });

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  const signup = ({ name, email, password }) => {
    const cleanName = (name || "").trim();
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!cleanName) throw new Error("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(cleanEmail))
      throw new Error("Please enter a valid email address.");
    if (!password || password.length < 6)
      throw new Error("Password must be at least 6 characters.");
    if (users.some((u) => u.email === cleanEmail))
      throw new Error("An account with this email already exists.");

    const account = { name: cleanName, email: cleanEmail, password };
    setUsers((prev) => [...prev, account]);
    localStorage.setItem(SESSION_KEY, cleanEmail);
    setUser(account);
    return account;
  };

  const login = ({ email, password }) => {
    const cleanEmail = (email || "").trim().toLowerCase();
    const found = users.find((u) => u.email === cleanEmail);
    if (!found || found.password !== password)
      throw new Error("Incorrect email or password.");
    localStorage.setItem(SESSION_KEY, cleanEmail);
    setUser(found);
    return found;
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
