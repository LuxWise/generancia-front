import { DashboardLayout } from "@/components/layout/DashboardLayout";

function Bone({ className }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-bg-surface ${className}`} />;
}

function KpiCardSkeleton() {
  return (
    <div className="flex flex-1 flex-col gap-3 rounded-md border border-border-default bg-bg-card p-4">
      <div className="flex items-center justify-between">
        <Bone className="h-3 w-24" />
        <Bone className="h-5 w-5 rounded-sm" />
      </div>
      <Bone className="h-7 w-20" />
      <Bone className="h-2.5 w-32" />
    </div>
  );
}

function InvoiceRowSkeleton() {
  return (
    <div className="flex h-[42px] items-center border-b border-border-subtle px-4 gap-2">
      <Bone className="h-3 w-[88px] shrink-0" />
      <Bone className="h-3 flex-1" />
      <Bone className="h-3 w-[120px] shrink-0" />
      <Bone className="h-5 w-[80px] rounded-sm shrink-0" />
      <Bone className="h-3 w-[90px] shrink-0" />
    </div>
  );
}

export default function FacturacionLoading() {
  return (
    <DashboardLayout>
      {/* Header */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border-default bg-bg-card px-6">
        <div className="flex items-center gap-4">
          <Bone className="h-3.5 w-52" />
          <Bone className="h-2.5 w-28" />
        </div>
        <div className="flex items-center gap-4">
          <Bone className="h-4 w-4 rounded-sm" />
          <Bone className="h-4 w-4 rounded-sm" />
          <Bone className="h-7 w-7 rounded-full" />
        </div>
      </header>

      {/* KPI strip */}
      <div className="flex gap-4 px-6 py-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <KpiCardSkeleton key={i} />
        ))}
      </div>

      {/* Main content */}
      <div className="flex flex-1 gap-4 overflow-hidden px-6 pb-6">
        {/* Left: filters + table */}
        <div className="flex flex-1 flex-col gap-3">
          {/* Filters */}
          <div className="flex items-center gap-4">
            <Bone className="h-8 w-48 rounded-md" />
            <Bone className="h-8 w-32 rounded-md" />
          </div>

          {/* Table */}
          <div className="flex flex-1 flex-col overflow-hidden rounded-md border border-border-default bg-bg-card">
            {/* Header row */}
            <div className="flex h-10 items-center gap-2 px-4 bg-bg-surface">
              <Bone className="h-2.5 w-16 shrink-0" />
              <Bone className="h-2.5 flex-1" />
              <Bone className="h-2.5 w-24 shrink-0" />
              <Bone className="h-2.5 w-20 shrink-0" />
              <Bone className="h-2.5 w-20 shrink-0" />
            </div>
            {Array.from({ length: 7 }).map((_, i) => (
              <InvoiceRowSkeleton key={i} />
            ))}
          </div>
        </div>

        {/* Right: DIAN panel */}
        <div className="flex w-[394px] shrink-0 flex-col gap-4 rounded-md border border-border-default bg-bg-card p-4">
          <Bone className="h-3.5 w-32" />

          {/* Invoice summary */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-bg-surface animate-pulse" />
              <Bone className="h-3 w-48" />
            </div>
            <Bone className="h-6 w-36" />
            <Bone className="h-2.5 w-52" />
          </div>

          <div className="h-px bg-border-subtle" />

          {/* Validation steps */}
          <div className="flex flex-col gap-2">
            <Bone className="h-3 w-28" />
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <Bone className="h-4 w-4 rounded-full shrink-0" />
                <Bone className="h-2.5 flex-1" />
                <Bone className="h-2.5 w-8 shrink-0" />
              </div>
            ))}
          </div>

          <div className="h-px bg-border-subtle" />

          {/* Progress bar */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Bone className="h-2.5 w-28" />
              <Bone className="h-2.5 w-20" />
            </div>
            <Bone className="h-2 w-full rounded-full" />
          </div>

          <div className="h-px bg-border-subtle" />

          {/* CUFE */}
          <div className="flex flex-col gap-2">
            <Bone className="h-2.5 w-10" />
            <Bone className="h-9 w-full rounded" />
          </div>

          <div className="h-px bg-border-subtle" />

          {/* Log */}
          <div className="flex flex-col gap-2">
            <Bone className="h-2.5 w-20" />
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <Bone className="h-2.5 w-8 shrink-0" />
                <Bone className="h-2.5 flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
