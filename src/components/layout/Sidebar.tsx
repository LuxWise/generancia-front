"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReceiptText, Calculator, FileSearch, Activity } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

const NAV_ITEMS = [
  { href: "/facturacion", label: "Facturación", icon: ReceiptText },
  { href: "/cotizacion", label: "Cotización", icon: Calculator },
  { href: "/documentos", label: "Documentos", icon: FileSearch },
  { href: "/seguimiento", label: "Seguimiento", icon: Activity },
];

export function Sidebar() {
  const pathname = usePathname();
  const { systemHealth } = useAppStore();

  return (
    <aside className="flex w-[220px] shrink-0 flex-col bg-bg-card border-r border-border-default">
      <div className="flex items-center gap-2 px-4 py-5 pb-8">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent-blue">
          <span className="font-display text-[10px] font-bold text-text-on-accent">T+</span>
        </div>
        <span className="font-display text-[15px] font-bold text-text-primary">TicketPlus</span>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-4">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2.5 rounded-md px-3 py-2.5 text-[13px] transition-colors ${
                active
                  ? "bg-bg-surface text-text-primary border-l-[3px] border-accent-blue"
                  : "text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-2 border-t border-border-default p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent-green" />
            <span className="font-display text-xs text-text-secondary">Uptime</span>
          </div>
          <span className="font-display text-xs font-semibold text-accent-green">
            {systemHealth.uptime}
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs text-text-secondary">Precisión Sistema</span>
            <span className="font-display text-xs font-semibold text-accent-blue">
              {systemHealth.precision}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-bg-surface">
            <div
              className="h-1.5 rounded-full bg-accent-blue transition-all"
              style={{ width: `${systemHealth.precision}%` }}
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
