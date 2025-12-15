import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "sonner";
import users from "@/data/users.json";

interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  avatar: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Cookie utilities
const setCookie = (name: string, value: string, days: number = 7) => {
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
};

const getCookie = (name: string): string | null => {
  const nameEQ = `${name}=`;
  const ca = document.cookie.split(";");
  for (let c of ca) {
    c = c.trim();
    if (c.indexOf(nameEQ) === 0) {
      return c.substring(nameEQ.length);
    }
  }
  return null;
};

const deleteCookie = (name: string) => {
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

// Clear all storage
const clearAllStorage = () => {
  // Clear localStorage (cart, etc.)
  localStorage.clear();
  
  // Clear sessionStorage (user data)
  sessionStorage.clear();
  
  // Clear auth cookie
  deleteCookie("auth_token");
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for existing session using cookie token and sessionStorage
    const authToken = getCookie("auth_token");
    const savedUser = sessionStorage.getItem("currentUser");
    
    if (authToken && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        // Invalid data, clear everything
        clearAllStorage();
      }
    } else if (authToken || savedUser) {
      // Inconsistent state, clear everything
      clearAllStorage();
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    // Mock authentication - find user by email
    const foundUser = users.find((u) => u.email === email);
    if (foundUser) {
      // Generate mock token (in real app, this comes from backend)
      const mockToken = btoa(`${foundUser.id}:${Date.now()}`);
      
      // Store token in cookie
      setCookie("auth_token", mockToken, 7);
      
      // Store user data in sessionStorage
      sessionStorage.setItem("currentUser", JSON.stringify(foundUser));
      
      setUser(foundUser as User);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    
    // Clear all storage (localStorage, sessionStorage, cookies)
    clearAllStorage();
    
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
