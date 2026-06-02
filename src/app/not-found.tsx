import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 bg-bg-base">
      <span className="font-display text-6xl font-bold text-text-muted">404</span>
      <span className="font-body text-lg text-text-secondary">Página no encontrada</span>
      <Link
        href="/facturacion"
        className="rounded-md bg-accent-blue px-4 py-2 font-body text-sm font-medium text-text-on-accent transition-opacity hover:opacity-90"
      >
        Volver al Dashboard
      </Link>
    </div>
  );
}
