"use client";

import Link from "next/link";
import { Activity, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Workspace", href: "/#workspace" },
  { label: "Status", href: "/status" },
  { label: "Dashboard", href: "/dashboard" },
];

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-heading text-base font-semibold tracking-tight text-foreground"
        >
          <span className="relative flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
            <Activity className="size-4" />
            <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-background bg-success" />
          </span>
          <span>Pulseboard</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/status" />}
          >
            System Status
          </Button>
          <Button
            size="sm"
            nativeButton={false}
            render={<Link href="/dashboard" />}
          >
            Live Demo
            <ArrowUpRight className="size-3.5" />
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                render={
                  <Link href="/status" onClick={() => setMobileOpen(false)} />
                }
              >
                System Status
              </Button>
              <Button
                size="sm"
                nativeButton={false}
                render={
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)} />
                }
              >
                Live Demo
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
