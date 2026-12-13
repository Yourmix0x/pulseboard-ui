"use client";

import { motion } from "framer-motion";
import {
  BellRing,
  GitBranch,
  Layers,
  LineChart,
  Radio,
  Shield,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Radio,
    title: "Live Telemetry Streams",
    description:
      "Ingest traces, heartbeats, and custom metrics in real time without sampling away the edge cases.",
  },
  {
    icon: BellRing,
    title: "Calm Incident Routing",
    description:
      "Group noisy alerts into a single actionable pulse and route only what needs human attention.",
  },
  {
    icon: LineChart,
    title: "Latency & Error Budgets",
    description:
      "Track P95/P99 latency and SLO burn rates at a glance so shipping velocity stays predictable.",
  },
  {
    icon: GitBranch,
    title: "Deploy Correlation",
    description:
      "Overlay every production deploy onto your live board to pinpoint regressions in seconds.",
  },
  {
    icon: Layers,
    title: "Team Pulse Boards",
    description:
      "Share clean, read-only status views with product, support, and leadership—no login friction.",
  },
  {
    icon: Shield,
    title: "Zero-Noise Security",
    description:
      "Role-based access, scoped API tokens, and immutable audit trails built into every workspace.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Capabilities
        </p>
        <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Built for clarity under pressure
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          Everything you need to observe production health and keep your team in
          sync—without the clutter of legacy observability suites.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <Card className="h-full border border-border bg-card ring-0 transition-colors hover:border-foreground/20">
                <CardHeader className="pb-2">
                  <div className="mb-2 flex size-9 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground">
                    <Icon className="size-4" />
                  </div>
                  <CardTitle className="text-base font-semibold">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
