
import { createContext, useCallback, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "undeiesim_users";
const SESSION_KEY = "undeiesim_session";

async function hashPassword(password) {
  const enc = new TextEncoder().encode(password);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const email = localStorage.getItem(SESSION_KEY);
    if (email) {
      const found = loadUsers().find((u) => u.email === email);
      if (found) setCurrentUser(found);
    }
    setLoading(false);
  }, []);

  const register = useCallback(async (name, email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = loadUsers();

    if (!name.trim()) throw new Error("Introdu numele tău.");
    if (!normalizedEmail) throw new Error("Introdu o adresă de email.");
    if (password.length < 6) throw new Error("Parola trebuie să aibă minim 6 caractere.");
    if (users.some((u) => u.email === normalizedEmail)) {
      throw new Error("Există deja un cont cu acest email.");
    }

    const passwordHash = await hashPassword(password);
    const newUser = {
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      liked: [],
      visited: [],
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, newUser]);
    localStorage.setItem(SESSION_KEY, normalizedEmail);
    setCurrentUser(newUser);
    return newUser;
  }, []);

  const login = useCallback(async (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const found = loadUsers().find((u) => u.email === normalizedEmail);
    if (!found) throw new Error("Nu există niciun cont cu acest email.");

    const passwordHash = await hashPassword(password);
    if (found.passwordHash !== passwordHash) throw new Error("Parolă incorectă.");

    localStorage.setItem(SESSION_KEY, normalizedEmail);
    setCurrentUser(found);
    return found;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  }, []);

  const updateCurrentUser = useCallback((updater) => {
    setCurrentUser((prev) => {
      if (!prev) return prev;
      const updated = updater(prev);
      const users = loadUsers().map((u) => (u.email === updated.email ? updated : u));
      saveUsers(users);
      return updated;
    });
  }, []);

  const toggleLiked = useCallback(
    (placeId) => {
      updateCurrentUser((user) => {
        const liked = user.liked.includes(placeId)
          ? user.liked.filter((id) => id !== placeId)
          : [...user.liked, placeId];
        return { ...user, liked };
      });
    },
    [updateCurrentUser]
  );

  const toggleVisited = useCallback(
    (placeId) => {
      updateCurrentUser((user) => {
        const visited = user.visited.includes(placeId)
          ? user.visited.filter((id) => id !== placeId)
          : [...user.visited, placeId];
        return { ...user, visited };
      });
    },
    [updateCurrentUser]
  );

  const value = {
    currentUser,
    loading,
    register,
    login,
    logout,
    toggleLiked,
    toggleVisited,
    isLiked: (id) => !!currentUser?.liked?.includes(id),
    isVisited: (id) => !!currentUser?.visited?.includes(id),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}