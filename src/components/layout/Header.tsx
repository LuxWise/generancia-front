"use client";

import { Search, Bell, User } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

interface HeaderProps {
  title: string;
  badge?: { label: string; color: "green" | "orange" | "red" | "blue" };
}

export function Header({ title, badge }: HeaderProps) {
  const { lastSyncTime } = useAppStore();

  const badgeColors = {
    green: "bg-accent-green",
    orange: "bg-accent-orange",
    red: "bg-accent-red",
    blue: "bg-accent-blue",
  };

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border-default bg-bg-card px-6">
      <div className="flex items-center gap-4">
        <h1 className="font-display text-sm text-text-primary">{title}</h1>
        {badge && (
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold text-text-on-accent ${badgeColors[badge.color]}`}
          >
            {badge.label}
          </span>
        )}
        <span className="font-display text-[10px] text-text-muted">
          Last sync · {lastSyncTime}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <Search size={16} className="text-text-muted cursor-pointer hover:text-text-secondary" />
        <Bell size={16} className="text-text-muted cursor-pointer hover:text-text-secondary" />
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-bg-surface">
          <User size={14} className="text-text-secondary" />
        </div>
      </div>
    </header>
  );
}
