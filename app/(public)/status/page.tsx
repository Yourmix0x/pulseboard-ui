import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "System Status",
};

const STATUS_SERVICES = [
  {
    name: "API Gateway",
    uptime: "99.99%",
    status: "Operational",
    bars: Array.from({ length: 30 }, (_, i) => (i === 18 ? "warn" : "ok")),
  },
  {
    name: "Event Ingestion Pipeline",
    uptime: "99.98%",
    status: "Operational",
    bars: Array.from({ length: 30 }, (_, i) => (i === 11 ? "warn" : "ok")),
  },
  {
    name: "Edge Telemetry Workers",
    uptime: "100.00%",
    status: "Operational",
    bars: Array.from({ length: 30 }, () => "ok"),
  },
  {
    name: "Alerting & Webhook Dispatch",
    uptime: "99.97%",
    status: "Operational",
    bars: Array.from({ length: 30 }, (_, i) => (i === 24 ? "warn" : "ok")),
  },
];

const RECENT_UPDATES = [
  {
    date: "Dec 13, 2026",
    title: "Scheduled edge router upgrade completed",
    detail: "Zero-downtime rollout across all 18 PoPs completed in 4 minutes.",
    badge: "Completed",
  },
  {
    date: "Dec 10, 2026",
    title: "Brief latency spike in us-east-1 ingestion",
    detail:
      "Auto-scaled worker pool mitigated queue backlog within 6 minutes.",
    badge: "Resolved",
  },
];

export default function StatusPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 sm:py-20">
      {/* Top Status Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
            <ShieldCheck className="size-5" />
          </span>
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              All Systems Operational
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Live status across Pulseboard API, ingestion, and edge regions.
            </p>
          </div>
        </div>

        <Button
          size="sm"
          variant="outline"
          nativeButton={false}
          render={<Link href="/dashboard" />}
        >
          Open Live Dashboard
          <ArrowRight className="size-3.5" />
        </Button>
      </div>

      {/* 30-Day Uptime Bars */}
      <Card className="border border-border bg-card ring-0">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="text-base font-semibold">
            Core Services (30-day history)
          </CardTitle>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <Globe2 className="size-3.5" />
            18 Regions
          </span>
        </CardHeader>
        <CardContent className="space-y-5">
          {STATUS_SERVICES.map((service) => (
            <div key={service.name} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">
                  {service.name}
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted-foreground">
                    {service.uptime}
                  </span>
                  <span className="text-xs font-medium text-success">
                    {service.status}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-30 gap-1">
                {service.bars.map((state, idx) => (
                  <span
                    key={idx}
                    className={`h-6 rounded-[2px] ${
                      state === "ok" ? "bg-success/85" : "bg-warning/85"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Incident History */}
      <div className="space-y-4">
        <h2 className="font-heading text-lg font-semibold text-foreground">
          Recent Updates
        </h2>
        <div className="space-y-3">
          {RECENT_UPDATES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between gap-2 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:shrink-0">
                <span className="font-mono text-xs text-muted-foreground">
                  {item.date}
                </span>
                <Badge
                  variant="outline"
                  className="border-success/30 text-success"
                >
                  {item.badge}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
