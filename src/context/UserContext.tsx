"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  UserStandpoint,
  StandpointDefinition,
  DEFAULT_STANDPOINT,
  STANDPOINTS,
} from "@/src/config/standpoints";
import { Locale, TRANSLATIONS } from "@/src/config/i18n";

export type Plan = "free" | "premium" | "admin";
export type { UserStandpoint, Locale };

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;        // data URL or empty string
  state: string;
  farmName: string;
  farmSize: string;
  joined: string;
  role?: UserStandpoint;
}

interface UserContextValue {
  plan: Plan;
  setPlan: (p: Plan) => void;
  role: UserStandpoint;
  setRole: (r: UserStandpoint) => void;
  standpoint: StandpointDefinition;
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (typeof TRANSLATIONS)["en"];
  isPremium: boolean;
  isAdmin: boolean;
  canAccess: (require: "premium" | "admin") => boolean;
  loggedIn: boolean;
  profile: UserProfile;
  setProfile: (p: Partial<UserProfile>) => void;
  login: (p?: Partial<UserProfile>, skipSessionPost?: boolean) => void;
  logout: () => void;
}

const DEFAULT_PROFILE: UserProfile = {
  name: "", email: "", phone: "", avatar: "",
  state: "", farmName: "", farmSize: "", joined: "",
  role: DEFAULT_STANDPOINT,
};

const UserContext = createContext<UserContextValue>({
  plan: "free", setPlan: () => {},
  role: DEFAULT_STANDPOINT, setRole: () => {},
  standpoint: STANDPOINTS[DEFAULT_STANDPOINT],
  locale: "en", setLocale: () => {},
  t: TRANSLATIONS.en,
  isPremium: false, isAdmin: false, canAccess: () => false,
  loggedIn: false, profile: DEFAULT_PROFILE,
  setProfile: () => {}, login: () => {}, logout: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [plan,     setPlanState]    = useState<Plan>("free");
  const [role,     setRoleState]    = useState<UserStandpoint>(DEFAULT_STANDPOINT);
  const [locale,   setLocaleState]  = useState<Locale>("en");
  const [loggedIn, setLoggedIn]     = useState(false);
  const [profile,  setProfileState] = useState<UserProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    const storedPlan    = localStorage.getItem("isa-plan") as Plan | null;
    const storedRole    = localStorage.getItem("isa-role") as UserStandpoint | null;
    const storedLocale  = localStorage.getItem("isa-locale") as Locale | null;
    const storedLogged  = localStorage.getItem("isa-loggedin");
    const storedProfile = localStorage.getItem("isa-profile");
    const adminFlag     = sessionStorage.getItem("isa-admin");

    if (storedRole && STANDPOINTS[storedRole]) setRoleState(storedRole);
    if (storedLocale && TRANSLATIONS[storedLocale]) setLocaleState(storedLocale);
    if (adminFlag === "true") { setPlanState("admin"); setLoggedIn(true); return; }
    if (storedPlan)    setPlanState(storedPlan);
    if (storedLogged === "1") setLoggedIn(true);
    if (storedProfile) {
      try {
        const parsed = JSON.parse(storedProfile) as Partial<UserProfile>;
        setProfileState(prev => ({ ...prev, ...parsed }));
        if (parsed.role && STANDPOINTS[parsed.role]) setRoleState(parsed.role);
      } catch { /* noop */ }
    }

    // Hydrate authoritative plan & role from HMAC-signed server session cookie
    fetch("/api/auth/session")
      .then(r => r.json())
      .then(data => {
        if (data?.authenticated && data.session) {
          setPlanState(data.session.plan);
          if (data.session.role && STANDPOINTS[data.session.role as UserStandpoint]) {
            setRoleState(data.session.role as UserStandpoint);
          }
          setLoggedIn(true);
        }
      })
      .catch(() => {});
  }, []);

  const setPlan = (p: Plan) => {
    setPlanState(p);
    localStorage.setItem("isa-plan", p);
  };

  const setRole = (r: UserStandpoint) => {
    setRoleState(r);
    localStorage.setItem("isa-role", r);
    setProfileState(prev => {
      const next = { ...prev, role: r };
      localStorage.setItem("isa-profile", JSON.stringify(next));
      return next;
    });
    void fetch("/api/auth/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "role_switch", role: r }),
    }).catch(() => {});
  };

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("isa-locale", l);
  };

  const setProfile = (p: Partial<UserProfile>) => {
    if (p.role && STANDPOINTS[p.role]) {
      setRoleState(p.role);
      localStorage.setItem("isa-role", p.role);
    }
    setProfileState(prev => {
      const next = { ...prev, ...p };
      localStorage.setItem("isa-profile", JSON.stringify(next));
      return next;
    });
  };

  const login = (p?: Partial<UserProfile>, skipSessionPost = false) => {
    setLoggedIn(true);
    localStorage.setItem("isa-loggedin", "1");
    if (p) setProfile(p);
    if (!skipSessionPost) {
      void fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "demo",
          name: p?.name ?? profile.name,
          email: p?.email ?? profile.email,
          phone: p?.phone ?? profile.phone,
          role: p?.role ?? role,
        }),
      }).catch(() => {});
    }
  };

  const logout = () => {
    setPlanState("free");
    setRoleState(DEFAULT_STANDPOINT);
    setLoggedIn(false);
    setProfileState(DEFAULT_PROFILE);
    localStorage.removeItem("isa-plan");
    localStorage.removeItem("isa-role");
    localStorage.removeItem("isa-loggedin");
    localStorage.removeItem("isa-profile");
    sessionStorage.removeItem("isa-admin");
    void fetch("/api/auth/session", { method: "DELETE" }).catch(() => {});
  };

  const isPremium = plan === "premium" || plan === "admin";
  const isAdmin   = plan === "admin";
  const canAccess = (require: "premium" | "admin") =>
    require === "premium" ? isPremium : isAdmin;
  const standpoint = STANDPOINTS[role] ?? STANDPOINTS[DEFAULT_STANDPOINT];
  const t = TRANSLATIONS[locale] ?? TRANSLATIONS.en;

  return (
    <UserContext.Provider value={{
      plan, setPlan, role, setRole, standpoint, locale, setLocale, t, isPremium, isAdmin, canAccess,
      loggedIn, profile, setProfile, login, logout,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export const usePlan       = () => useContext(UserContext);
export const useAuth       = () => useContext(UserContext);
export const useProfile    = () => useContext(UserContext);
export const useStandpoint = () => {
  const { role, setRole, standpoint } = useContext(UserContext);
  return { role, setRole, standpoint };
};
export const useLocale     = () => {
  const { locale, setLocale, t } = useContext(UserContext);
  return { locale, setLocale, t };
};
