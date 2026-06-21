import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { UserSession } from "./types";

const LOCAL_STORAGE_KEY = "cinemastream_auth_session";

export default function App() {
  const [session, setSession] = useState<UserSession>({
    email: "",
    isLoggedIn: false
  });

  const [currentPath, setCurrentPath] = useState<string>("/");

  // Determine auth status on mount
  useEffect(() => {
    const savedSession = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedSession) {
      try {
        const parsed: UserSession = JSON.parse(savedSession);
        if (parsed.isLoggedIn && parsed.email) {
          setSession(parsed);
          setCurrentPath("/dashboard");
        }
      } catch (err) {
        console.error("Error reading cached user session:", err);
      }
    }
  }, []);

  const handleLoginSuccess = (email: string) => {
    const newSession = { email, isLoggedIn: true };
    setSession(newSession);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newSession));
    setCurrentPath("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setSession({ email: "", isLoggedIn: false });
    setCurrentPath("/");
  };

  const handleNavigate = (path: string) => {
    // Basic router logic fallback:
    if (path === "/dashboard" && !session.isLoggedIn) {
      setCurrentPath("/");
    } else {
      setCurrentPath(path);
    }
  };

  // Enforce secure redirection logic
  useEffect(() => {
    if (currentPath === "/dashboard" && !session.isLoggedIn) {
      setCurrentPath("/");
    } else if (currentPath === "/" && session.isLoggedIn) {
      setCurrentPath("/dashboard");
    }
  }, [currentPath, session.isLoggedIn]);

  return (
    <div className="min-h-screen bg-black w-full" id="aistudio-app-ctr">
      {currentPath === "/dashboard" && session.isLoggedIn ? (
        <Dashboard 
          userEmail={session.email} 
          onLogout={handleLogout} 
        />
      ) : (
        <Login 
          onLoginSuccess={handleLoginSuccess} 
          onNavigate={handleNavigate} 
        />
      )}
    </div>
  );
}
