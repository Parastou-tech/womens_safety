import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type Member = {
  id: string;
  name: string;
  email: string;
  location: string;
  status: string;
  battery: number;
  lastSeenISO: string;
  canSeeMe: boolean;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  ts: string;
  read: boolean;
  tone?: "info" | "alert";
};

export type Settings = {
  safeword: string;
  stallMinutes: number;
  etaBufferMinutes: number;
  locationSharing: "Always" | "While Using" | "Off";
  notifications: boolean;
  autoAlerts: { stall: boolean; etaMiss: boolean; safeword: boolean };
  privacy: { analytics: boolean; shareWithCircle: boolean };
};

export type SafeMode = {
  active: boolean;
  destination: string;
  startedAt: string | null;
  etaMinutes: number;
};

export type Profile = { name: string; email: string };

export type AppState = {
  profile: Profile;
  members: Member[];
  settings: Settings;
  safeMode: SafeMode;
  notifications: Notification[];
};

const STORAGE_KEY = "safecircle:v1";

const DEFAULT_STATE: AppState = {
  profile: { name: "Sarah Johnson", email: "sarah@email.com" },
  members: [
    {
      id: "m1",
      name: "Mom",
      email: "mom@email.com",
      location: "123 Main St, Home",
      status: "At Home",
      battery: 85,
      lastSeenISO: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      canSeeMe: true,
    },
    {
      id: "m2",
      name: "Sarah",
      email: "sarah.f@email.com",
      location: "456 Office Blvd",
      status: "At Work",
      battery: 62,
      lastSeenISO: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      canSeeMe: true,
    },
    {
      id: "m3",
      name: "Jessica",
      email: "jessica@email.com",
      location: "789 Fitness Ave",
      status: "At Gym",
      battery: 45,
      lastSeenISO: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
      canSeeMe: true,
    },
  ],
  settings: {
    safeword: "emergency",
    stallMinutes: 5,
    etaBufferMinutes: 15,
    locationSharing: "Always",
    notifications: true,
    autoAlerts: { stall: true, etaMiss: true, safeword: true },
    privacy: { analytics: false, shareWithCircle: true },
  },
  safeMode: { active: false, destination: "", startedAt: null, etaMinutes: 25 },
  notifications: [],
};

function loadState(): AppState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile ?? {}) },
      members: parsed.members ?? DEFAULT_STATE.members,
      settings: {
        ...DEFAULT_STATE.settings,
        ...(parsed.settings ?? {}),
        autoAlerts: {
          ...DEFAULT_STATE.settings.autoAlerts,
          ...((parsed.settings?.autoAlerts ?? {}) as Settings["autoAlerts"]),
        },
        privacy: {
          ...DEFAULT_STATE.settings.privacy,
          ...((parsed.settings?.privacy ?? {}) as Settings["privacy"]),
        },
      },
      safeMode: { ...DEFAULT_STATE.safeMode, ...(parsed.safeMode ?? {}) },
      notifications: parsed.notifications ?? DEFAULT_STATE.notifications,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function genId() {
  return Math.random().toString(36).slice(2, 10);
}

type Actions = {
  addMember: (m: Omit<Member, "id" | "lastSeenISO" | "canSeeMe" | "battery"> & Partial<Pick<Member, "battery">>) => void;
  updateMember: (id: string, patch: Partial<Member>) => void;
  removeMember: (id: string) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  activateSafeMode: (args: { destination: string; etaMinutes?: number }) => void;
  deactivateSafeMode: () => void;
  pushNotification: (n: Omit<Notification, "id" | "ts" | "read">) => void;
  markAllNotificationsRead: () => void;
  resetAll: () => void;
};

const AppStateContext = createContext<{ state: AppState; actions: Actions } | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // quota / privacy mode — silently ignore for prototype
    }
  }, [state]);

  const actions = useMemo<Actions>(
    () => ({
      addMember: (m) =>
        setState((s) => ({
          ...s,
          members: [
            ...s.members,
            {
              id: genId(),
              name: m.name,
              email: m.email,
              location: m.location || "Unknown",
              status: m.status || "Active",
              battery: m.battery ?? 80,
              lastSeenISO: new Date().toISOString(),
              canSeeMe: true,
            },
          ],
        })),
      updateMember: (id, patch) =>
        setState((s) => ({
          ...s,
          members: s.members.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        })),
      removeMember: (id) =>
        setState((s) => ({ ...s, members: s.members.filter((m) => m.id !== id) })),
      updateProfile: (patch) =>
        setState((s) => ({ ...s, profile: { ...s.profile, ...patch } })),
      updateSettings: (patch) =>
        setState((s) => ({ ...s, settings: { ...s.settings, ...patch } })),
      activateSafeMode: ({ destination, etaMinutes = 25 }) =>
        setState((s) => ({
          ...s,
          safeMode: {
            active: true,
            destination,
            startedAt: new Date().toISOString(),
            etaMinutes,
          },
        })),
      deactivateSafeMode: () =>
        setState((s) => ({
          ...s,
          safeMode: { ...s.safeMode, active: false, destination: "", startedAt: null },
        })),
      pushNotification: (n) =>
        setState((s) => ({
          ...s,
          notifications: [
            {
              id: genId(),
              ts: new Date().toISOString(),
              read: false,
              tone: n.tone ?? "info",
              title: n.title,
              body: n.body,
            },
            ...s.notifications,
          ].slice(0, 50),
        })),
      markAllNotificationsRead: () =>
        setState((s) => ({
          ...s,
          notifications: s.notifications.map((n) => ({ ...n, read: true })),
        })),
      resetAll: () => {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        setState(DEFAULT_STATE);
      },
    }),
    [],
  );

  const value = useMemo(() => ({ state, actions }), [state, actions]);
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useApp must be used inside <AppStateProvider>");
  return ctx;
}

export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min${mins === 1 ? "" : "s"} ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hr${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}
