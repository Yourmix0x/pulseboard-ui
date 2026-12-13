import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/providers";
import { cn } from "@/lib/utils";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pulseboard | Operational Telemetry & Team Pulse",
    template: "%s | Pulseboard",
  },
  description:
    "Monitor service health, track latency budgets, and coordinate engineering pulses in one calm workspace.",
  applicationName: "Pulseboard",
  openGraph: {
    title: "Pulseboard — Operational Telemetry & Team Pulse",
    description:
      "Monitor service health, track latency budgets, and coordinate engineering pulses in one calm workspace.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Pulseboard — Operational Telemetry & Team Pulse",
    description:
      "Monitor service health, track latency budgets, and coordinate engineering pulses in one calm workspace.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(geistSans.variable, geistMono.variable, "h-full")}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
