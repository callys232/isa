"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Plan = "free" | "premium" | "admin";

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;        // data URL or empty string
  state: string;
  farmName: string;
  farmSize: string;
  joined: string;
}

interface UserContextValue {
  plan: Plan;
  setPlan: (p: Plan) => void;
  isPremium: boolean;
  isAdmin: boolean;
  canAccess: (require: "premium" | "admin") => boolean;
  loggedIn: boolean;
  profile: UserProfile;
  setProfile: (p: Partial<UserProfile>) => void;
  login: (p?: Partial<UserProfile>) => void;
  logout: () => void;
}

const DEFAULT_PROFILE: UserProfile = {
  name: "", email: "", phone: "", avatar: "",
  state: "", farmName: "", farmSize: "", joined: "",
};

const UserContext = createContext<UserContextValue>({
  plan: "free", setPlan: () => {},
  isPremium: false, isAdmin: false, canAccess: () => false,
  loggedIn: false, profile: DEFAULT_PROFILE,
  setProfile: () => {}, login: () => {}, logout: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [plan,     setPlanState]   = useState<Plan>("free");
  const [loggedIn, setLoggedIn]    = useState(false);
  const [profile,  setProfileState] = useState<UserProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    const storedPlan    = localStorage.getItem("isa-plan") as Plan | null;
    const storedLogged  = localStorage.getItem("isa-loggedin");
    const storedProfile = localStorage.getItem("isa-profile");
    const adminFlag     = sessionStorage.getItem("isa-admin");

    if (adminFlag === "true") { setPlanState("admin"); setLoggedIn(true); return; }
    if (storedPlan)    setPlanState(storedPlan);
    if (storedLogged === "1") setLoggedIn(true);
    if (storedProfile) {
      try { setProfileState(JSON.parse(storedProfile)); } catch { /* noop */ }
    }
  }, []);

  const setPlan = (p: Plan) => {
    setPlanState(p);
    localStorage.setItem("isa-plan", p);
  };

  const setProfile = (p: Partial<UserProfile>) => {
    setProfileState(prev => {
      const next = { ...prev, ...p };
      localStorage.setItem("isa-profile", JSON.stringify(next));
      return next;
    });
  };

  const login = (p?: Partial<UserProfile>) => {
    setLoggedIn(true);
    localStorage.setItem("isa-loggedin", "1");
    if (p) setProfile(p);
  };

  const logout = () => {
    setPlanState("free");
    setLoggedIn(false);
    setProfileState(DEFAULT_PROFILE);
    localStorage.removeItem("isa-plan");
    localStorage.removeItem("isa-loggedin");
    localStorage.removeItem("isa-profile");
    sessionStorage.removeItem("isa-admin");
  };

  const isPremium = plan === "premium" || plan === "admin";
  const isAdmin   = plan === "admin";
  const canAccess = (require: "premium" | "admin") =>
    require === "premium" ? isPremium : isAdmin;

  return (
    <UserContext.Provider value={{
      plan, setPlan, isPremium, isAdmin, canAccess,
      loggedIn, profile, setProfile, login, logout,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export const usePlan    = () => useContext(UserContext);
export const useAuth    = () => useContext(UserContext);
export const useProfile = () => useContext(UserContext);
