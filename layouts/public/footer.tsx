import Link from "next/link";
import { Activity } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Activity className="size-3.5" />
          </span>
          <div>
            <p className="font-heading text-sm font-semibold text-foreground">
              Pulseboard
            </p>
            <p className="text-xs text-muted-foreground">
              Real-time operational telemetry &amp; team pulse.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
          <Link
            href="/#features"
            className="transition-colors hover:text-foreground"
          >
            Features
          </Link>
          <Link
            href="/dashboard"
            className="transition-colors hover:text-foreground"
          >
            Dashboard
          </Link>
          <Link
            href="/status"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:bg-muted/50"
          >
            <span className="size-1.5 rounded-full bg-success" />
            All systems operational
          </Link>
        </div>
      </div>
    </footer>
  );
}
