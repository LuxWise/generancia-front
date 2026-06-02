import { create } from "zustand";
import type { SystemHealth } from "@/types/api";

interface AppState {
  activePage: string;
  systemHealth: SystemHealth;
  lastSyncTime: string;
  isOnline: boolean;
  setActivePage: (page: string) => void;
  setSystemHealth: (health: SystemHealth) => void;
  setLastSyncTime: (time: string) => void;
  setIsOnline: (online: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activePage: "facturacion",
  systemHealth: { uptime: "99.97%", precision: 97.3 },
  lastSyncTime: "hace 2 min",
  isOnline: true,
  setActivePage: (page) => set({ activePage: page }),
  setSystemHealth: (health) => set({ systemHealth: health }),
  setLastSyncTime: (time) => set({ lastSyncTime: time }),
  setIsOnline: (online) => set({ isOnline: online }),
}));
