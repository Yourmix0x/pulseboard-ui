"use client";

import Link from "next/link";
import { Activity, ExternalLink, RefreshCw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DashboardNavbar() {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success("Telemetry snapshot refreshed across 18 edge regions.");
    }, 500);
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/85 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-sm font-semibold md:hidden"
        >
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Activity className="size-3.5" />
          </span>
          <span>Pulseboard</span>
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground">
            <span className="size-1.5 rounded-full bg-success" />
            Live UI Demo
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            15s polling · No auth required
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={handleRefresh}
          disabled={refreshing}
        >
          <RefreshCw className={cn("size-3.5", refreshing && "animate-spin")} />
          {refreshing ? "Syncing..." : "Sync Pulse"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          nativeButton={false}
          render={<Link href="/status" />}
        >
          Status Page
          <ExternalLink className="size-3.5" />
        </Button>
      </div>
    </header>
  );
}
