"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Clock,
  GitCommit,
  Plus,
  Server,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type TimeRange = "1h" | "24h" | "7d";
type ServiceFilter = "All" | "Healthy" | "Degraded";

const KPI_BY_RANGE: Record<
  TimeRange,
  { uptime: string; latency: string; throughput: string; budget: string }
> = {
  "1h": {
    uptime: "100.0%",
    latency: "38ms",
    throughput: "51.4k",
    budget: "99.9%",
  },
  "24h": {
    uptime: "99.98%",
    latency: "42ms",
    throughput: "48.2k",
    budget: "98.4%",
  },
  "7d": {
    uptime: "99.96%",
    latency: "45ms",
    throughput: "44.9k",
    budget: "97.1%",
  },
};

const SERVICES = [
  {
    name: "API Gateway",
    region: "us-east-1",
    latency: "24ms",
    uptime: "99.99%",
    rpm: "18.4k",
    status: "Healthy" as const,
  },
  {
    name: "Event Ingestion",
    region: "eu-west-1",
    latency: "38ms",
    uptime: "99.98%",
    rpm: "14.1k",
    status: "Healthy" as const,
  },
  {
    name: "Edge Workers",
    region: "global",
    latency: "14ms",
    uptime: "100.0%",
    rpm: "11.9k",
    status: "Healthy" as const,
  },
  {
    name: "Postgres Primary",
    region: "us-east-1",
    latency: "47ms",
    uptime: "99.95%",
    rpm: "3.8k",
    status: "Degraded" as const,
  },
  {
    name: "Notification Queue",
    region: "us-west-2",
    latency: "29ms",
    uptime: "99.99%",
    rpm: "2.4k",
    status: "Healthy" as const,
  },
];

const INITIAL_PULSES = [
  {
    id: "p-1",
    author: "Core Infra",
    message: "Deployed edge-router v2.14.3 with 12% lower cold-start.",
    time: "8m ago",
  },
  {
    id: "p-2",
    author: "Data Platform",
    message: "Read-replica lag in us-east-1 stabilized below 15ms.",
    time: "34m ago",
  },
  {
    id: "p-3",
    author: "Release Bot",
    message: "Canary rollout 100% complete for ingestion-worker.",
    time: "2h ago",
  },
];

export default function DashboardPage() {
  const [range, setRange] = useState<TimeRange>("24h");
  const [filter, setFilter] = useState<ServiceFilter>("All");
  const [pulses, setPulses] = useState(INITIAL_PULSES);

  const kpis = KPI_BY_RANGE[range];
  const filteredServices =
    filter === "All"
      ? SERVICES
      : SERVICES.filter((service) => service.status === filter);

  const handleAddPulse = () => {
    const newPulse = {
      id: `p-${Date.now()}`,
      author: "You (Demo)",
      message: "Verified all critical SLOs are green across regions.",
      time: "Just now",
    };
    setPulses((prev) => [newPulse, ...prev]);
    toast.success("Pulse update posted to workspace feed.");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            Operations Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Real-time service telemetry, latency budgets, and team pulse.
          </p>
        </div>

        <div className="inline-flex w-fit rounded-lg border border-border bg-muted/40 p-0.5">
          {(["1h", "24h", "7d"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setRange(item)}
              className={cn(
                "rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors",
                range === item
                  ? "bg-background text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <Card className="border border-border bg-card ring-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Global Uptime</span>
              <ShieldCheck className="size-4 text-success" />
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold tracking-tight">
              {kpis.uptime}
            </p>
            <p className="mt-1 text-xs text-success">Within SLA target</p>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card ring-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>P95 Latency</span>
              <Zap className="size-4 text-info" />
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold tracking-tight">
              {kpis.latency}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Target &lt; 65ms
            </p>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card ring-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Requests / min</span>
              <Activity className="size-4 text-foreground" />
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold tracking-tight">
              {kpis.throughput}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Across 18 regions
            </p>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card ring-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Error Budget</span>
              <Clock className="size-4 text-warning" />
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold tracking-tight">
              {kpis.budget}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Remaining this cycle
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Split */}
      <div className="grid gap-4 lg:grid-cols-5">
        {/* Services Table */}
        <Card className="border border-border bg-card ring-0 lg:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <div className="flex items-center gap-2">
              <Server className="size-4 text-muted-foreground" />
              <CardTitle className="text-base font-semibold">
                Service Health
              </CardTitle>
            </div>
            <div className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5">
              {(["All", "Healthy", "Degraded"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                    filter === item
                      ? "bg-background text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {filteredServices.map((service) => (
              <button
                key={service.name}
                type="button"
                onClick={() =>
                  toast.info(
                    `${service.name} (${service.region}) · ${service.rpm} req/min · ${service.latency} P95`,
                  )
                }
                className="flex w-full items-center justify-between rounded-lg border border-border px-3.5 py-3 text-left transition-colors hover:bg-muted/50"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {service.name}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                    {service.region} · {service.rpm} req/min · {service.uptime}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-medium text-foreground">
                    {service.latency}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn(
                      service.status === "Healthy"
                        ? "border-success/30 bg-success/10 text-success"
                        : "border-warning/40 bg-warning/15 text-warning",
                    )}
                  >
                    {service.status}
                  </Badge>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Team Pulse Feed */}
        <Card className="border border-border bg-card ring-0 lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <div className="flex items-center gap-2">
              <GitCommit className="size-4 text-muted-foreground" />
              <CardTitle className="text-base font-semibold">
                Team Pulse
              </CardTitle>
            </div>
            <Button size="xs" variant="outline" onClick={handleAddPulse}>
              <Plus className="size-3.5" />
              Post Pulse
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {pulses.map((pulse) => (
              <motion.div
                key={pulse.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-border bg-muted/25 p-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                    <CheckCircle2 className="size-3.5 text-success" />
                    {pulse.author}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {pulse.time}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {pulse.message}
                </p>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
