import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Function to check and update auth state
    const checkAuth = () => {
      // Check for development user in localStorage FIRST
      const devUser = localStorage.getItem("__dev_user");
      if (devUser) {
        try {
          const parsed = JSON.parse(devUser);
          console.log("Dev user found:", parsed.email);
          setUser(parsed);
          setLoading(false);
          return;
        } catch (e) {
          console.error("Error parsing dev user:", e);
        }
      }

      // If supabase is not configured, stay in dev mode
      if (!supabase) {
        console.log("Supabase not configured. Running in development mode.");
        setUser({ id: "dev", email: "dev@example.com", name: "Dev User" });
        setLoading(false);
        return;
      }

      // Get initial session from Supabase
      supabase.auth.getSession()
        .then(({ data: { session } }) => {
          setUser(session?.user || null);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error getting session:", error);
          setLoading(false);
        });

      // Listen for auth changes
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user || null);
      });

      return () => subscription?.unsubscribe();
    };

    checkAuth();

    // Listen for storage changes from other tabs
    const handleStorageChange = () => {
      checkAuth();
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const signOut = async () => {
    localStorage.removeItem("__dev_user");
    setUser(null);
    
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.error("Error signing out:", e);
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    return { user: null, loading: false, signOut: async () => {} };
  }
  return context;
};