const METRICS = [
  { value: "< 50ms", label: "Global ingestion latency" },
  { value: "99.99%", label: "Multi-region SLA" },
  { value: "120+", label: "Zero-config integrations" },
  { value: "SOC 2", label: "Type II security ready" },
];

export function MetricsStrip() {
  return (
    <section className="border-b border-border bg-muted/30">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {METRICS.map((metric) => (
          <div key={metric.label} className="px-6 py-8 text-center">
            <p className="font-mono text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
