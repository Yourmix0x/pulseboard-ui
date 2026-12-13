"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useConfetti } from "@/hooks/use-confetti";
import { cn } from "@/lib/utils";

type BoardTab = "overview" | "services" | "incidents";

const TELEMETRY_BARS = [
  { label: "00:00", value: 42 },
  { label: "02:00", value: 58 },
  { label: "04:00", value: 39 },
  { label: "06:00", value: 64 },
  { label: "08:00", value: 78 },
  { label: "10:00", value: 86 },
  { label: "12:00", value: 72 },
  { label: "14:00", value: 91 },
  { label: "16:00", value: 84 },
  { label: "18:00", value: 69 },
  { label: "20:00", value: 77 },
  { label: "22:00", value: 94 },
];

const SERVICES = [
  {
    name: "API Gateway",
    region: "us-east-1",
    latency: "24ms",
    uptime: "99.99%",
    status: "Healthy",
  },
  {
    name: "Event Ingestion",
    region: "eu-west-1",
    latency: "38ms",
    uptime: "99.98%",
    status: "Healthy",
  },
  {
    name: "Edge Workers",
    region: "global",
    latency: "14ms",
    uptime: "100.0%",
    status: "Healthy",
  },
  {
    name: "Postgres Primary",
    region: "us-east-1",
    latency: "47ms",
    uptime: "99.95%",
    status: "Degraded",
  },
];

const INCIDENTS = [
  {
    id: "INC-412",
    title: "Elevated read-replica lag in us-east-1",
    owner: "Platform Core",
    time: "14m ago",
    severity: "Warning",
  },
  {
    id: "INC-411",
    title: "Webhook retry queue drained after spike",
    owner: "Ingestion",
    time: "3h ago",
    severity: "Resolved",
  },
  {
    id: "INC-409",
    title: "TLS certificate auto-rotation completed",
    owner: "Edge Infra",
    time: "Yesterday",
    severity: "Resolved",
  },
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<BoardTab>("overview");
  const [checking, setChecking] = useState(false);
  const [lastChecked, setLastChecked] = useState("Just now");
  const { fireSuccess } = useConfetti();

  const handleRunCheck = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      setLastChecked("Verified 1s ago");
      toast.success("All 4 core services responded within SLA.");
    }, 550);
  };

  const handleLaunchCelebration = () => {
    fireSuccess();
    toast.success("Welcome to Pulseboard — interactive workspace unlocked!");
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      {/* Subtle radial grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] [background-size:24px_24px] opacity-55 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_55%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge
            variant="outline"
            className="mb-5 gap-1.5 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground shadow-2xs"
          >
            <span className="size-1.5 rounded-full bg-success" />
            Pulseboard v2.4 — Real-time Telemetry &amp; Team Pulse
          </Badge>

          <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Every signal your team needs, in one calm board.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Monitor service health, track latency budgets, and coordinate
            engineering pulses without drowning in noisy dashboards. Built for
            fast-moving product teams.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" onClick={handleLaunchCelebration}>
              <Sparkles className="size-4" />
              Try Interactive Pulse
            </Button>
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<a href="#features" />}
            >
              Explore Capabilities
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </motion.div>

        {/* Interactive Workspace Preview */}
        <motion.div
          id="workspace"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
          className="mt-14 scroll-mt-24"
        >
          <Card className="border border-border bg-card shadow-xl shadow-foreground/[0.04] ring-0">
            {/* Window Chrome + Tabs */}
            <div className="flex flex-col gap-3 border-b border-border bg-muted/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-dark-3" />
                  <span className="size-2.5 rounded-full bg-dark-3" />
                  <span className="size-2.5 rounded-full bg-dark-3" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  prod-cluster / pulseboard.app
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-border bg-background p-0.5">
                  {(["overview", "services", "incidents"] as const).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                          "rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors",
                          activeTab === tab
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {tab}
                      </button>
                    ),
                  )}
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleRunCheck}
                  disabled={checking}
                >
                  <RefreshCw
                    className={cn("size-3.5", checking && "animate-spin")}
                  />
                  {checking ? "Checking..." : "Run Check"}
                </Button>
              </div>
            </div>

            <CardContent className="p-4 sm:p-6">
              {/* Top KPI Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                <div className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Global Uptime</span>
                    <ShieldCheck className="size-3.5 text-success" />
                  </div>
                  <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground">
                    99.98%
                  </p>
                  <p className="mt-1 text-[11px] text-success">
                    +0.02% vs last 30d
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>P95 Latency</span>
                    <Zap className="size-3.5 text-info" />
                  </div>
                  <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground">
                    42ms
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Target &lt; 65ms
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Active Streams</span>
                    <Activity className="size-3.5 text-foreground" />
                  </div>
                  <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground">
                    1,284
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    18 regions online
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-background p-3.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Last Probe</span>
                    <Clock className="size-3.5 text-warning" />
                  </div>
                  <p className="mt-2 font-mono text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    {lastChecked}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    15s polling interval
                  </p>
                </div>
              </div>

              {/* Tab Content */}
              {activeTab === "overview" && (
                <div className="mt-6 grid gap-4 lg:grid-cols-5">
                  <Card className="border border-border bg-background ring-0 lg:col-span-3">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium">
                          Event Throughput (24h)
                        </CardTitle>
                        <span className="font-mono text-xs text-muted-foreground">
                          48.2k req/min peak
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mt-2 flex h-40 items-end gap-2">
                        {TELEMETRY_BARS.map((bar) => (
                          <div
                            key={bar.label}
                            className="group flex flex-1 flex-col items-center gap-1.5"
                          >
                            <div className="relative flex h-32 w-full items-end overflow-hidden rounded-sm bg-muted/60">
                              <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${bar.value}%` }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="w-full rounded-sm bg-primary/85 transition-colors group-hover:bg-primary"
                              />
                            </div>
                            <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">
                              {bar.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border border-border bg-background ring-0 lg:col-span-2">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium">
                          Live Service Pulse
                        </CardTitle>
                        <Cpu className="size-4 text-muted-foreground" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2.5">
                      {SERVICES.map((service) => (
                        <button
                          key={service.name}
                          type="button"
                          onClick={() =>
                            toast.info(
                              `${service.name} (${service.region}) — ${service.latency} avg, ${service.uptime} uptime`,
                            )
                          }
                          className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-left transition-colors hover:bg-muted/50"
                        >
                          <div>
                            <p className="text-xs font-medium text-foreground">
                              {service.name}
                            </p>
                            <p className="font-mono text-[11px] text-muted-foreground">
                              {service.region} · {service.latency}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
                              service.status === "Healthy"
                                ? "bg-success/10 text-success"
                                : "bg-warning/15 text-warning",
                            )}
                          >
                            <span
                              className={cn(
                                "size-1.5 rounded-full",
                                service.status === "Healthy"
                                  ? "bg-success"
                                  : "bg-warning",
                              )}
                            />
                            {service.status}
                          </span>
                        </button>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "services" && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {SERVICES.map((service) => (
                    <div
                      key={service.name}
                      className="flex items-center justify-between rounded-lg border border-border bg-background p-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {service.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                          Region: {service.region} · Uptime: {service.uptime}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-sm font-semibold text-foreground">
                          {service.latency}
                        </p>
                        <p
                          className={cn(
                            "text-xs font-medium",
                            service.status === "Healthy"
                              ? "text-success"
                              : "text-warning",
                          )}
                        >
                          {service.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "incidents" && (
                <div className="mt-6 space-y-2.5">
                  {INCIDENTS.map((incident) => (
                    <div
                      key={incident.id}
                      className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-background p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className={cn(
                            "mt-0.5 size-4 shrink-0",
                            incident.severity === "Resolved"
                              ? "text-success"
                              : "text-warning",
                          )}
                        />
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            <span className="mr-2 font-mono text-xs text-muted-foreground">
                              {incident.id}
                            </span>
                            {incident.title}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Owned by {incident.owner} · {incident.time}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          "w-fit",
                          incident.severity === "Resolved"
                            ? "border-success/30 text-success"
                            : "border-warning/40 text-warning",
                        )}
                      >
                        {incident.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
