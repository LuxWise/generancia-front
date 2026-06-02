"use client";

import { ZoomIn, ZoomOut, ChevronLeft, ChevronRight, TriangleAlert, CircleAlert } from "lucide-react";
import type { DocumentosData } from "@/types/api";

interface DocumentViewerProps {
  documentName: string;
  status: string;
  currentPage: number;
  totalPages: number;
  inlineAlerts: DocumentosData["inlineAlerts"];
}

export function DocumentViewer({
  documentName,
  status,
  currentPage,
  totalPages,
  inlineAlerts,
}: DocumentViewerProps) {
  return (
    <div className="flex w-[720px] shrink-0 flex-col gap-4 bg-bg-base p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display text-[13px] font-semibold text-text-primary">
            {documentName}
          </span>
          <span className="rounded-full bg-accent-orange px-2 py-0.5 text-[10px] font-semibold text-text-on-accent">
            {status}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-text-muted hover:text-text-secondary"><ZoomIn size={16} /></button>
          <button className="text-text-muted hover:text-text-secondary"><ZoomOut size={16} /></button>
          <span className="font-display text-[11px] text-text-secondary">
            Pág {currentPage}/{totalPages}
          </span>
          <button className="text-text-muted hover:text-text-secondary"><ChevronLeft size={16} /></button>
          <button className="text-text-muted hover:text-text-secondary"><ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto rounded-md bg-white p-10">
        <div className="h-8 w-full rounded bg-gray-200" />
        <div className="h-3 w-full rounded-sm bg-gray-200" />
        <div className="h-3 w-[500px] rounded-sm bg-gray-200" />
        <div className="h-3 w-full rounded-sm bg-gray-200" />
        <div className="h-4" />
        <div className="h-3 w-full rounded-sm bg-gray-200" />
        <div className="h-3 w-[460px] rounded-sm bg-gray-200" />
        <div className="h-3 w-full rounded-sm bg-gray-200" />
        <div className="h-3 w-[380px] rounded-sm bg-gray-200" />

        {inlineAlerts.map((alert, i) => (
          <div
            key={i}
            className={`flex h-12 items-center gap-2 rounded px-4 ${
              alert.type === "critical"
                ? "border border-accent-red bg-accent-red/10"
                : "border border-accent-orange bg-accent-orange/10"
            }`}
          >
            {alert.type === "critical" ? (
              <TriangleAlert size={16} className="shrink-0 text-accent-red" />
            ) : (
              <CircleAlert size={16} className="shrink-0 text-accent-orange" />
            )}
            <span
              className={`font-body text-xs font-medium ${
                alert.type === "critical" ? "text-accent-red" : "text-accent-orange"
              }`}
            >
              {alert.message}
            </span>
          </div>
        ))}

        <div className="h-3 w-full rounded-sm bg-gray-200" />
        <div className="h-3 w-[520px] rounded-sm bg-gray-200" />
        <div className="h-3 w-full rounded-sm bg-gray-200" />
        <div className="h-3 w-[400px] rounded-sm bg-gray-200" />
      </div>
    </div>
  );
}
