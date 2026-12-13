"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useConfetti } from "@/hooks/use-confetti";

export function CtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { fireSuccess } = useConfetti();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      toast.error("Please enter a work email address.");
      return;
    }
    setSubmitted(true);
    fireSuccess();
    toast.success(`You're on the early access list (${trimmed}).`);
    setEmail("");
  };

  return (
    <section
      id="cta"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-24 sm:px-6"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-primary px-6 py-14 text-primary-foreground shadow-lg sm:px-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to bring calm to your stack?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
            Join engineering teams using Pulseboard to unify uptime, latency,
            and team pulse in a single workspace.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="you@company.com"
              aria-label="Work email address"
              className="h-10 flex-1 rounded-lg border border-primary-foreground/20 bg-primary-foreground/10 px-3.5 text-sm text-primary-foreground placeholder:text-primary-foreground/60 focus:border-primary-foreground/50 focus:outline-none"
            />
            <Button
              type="submit"
              size="lg"
              variant="secondary"
              className="h-10 shrink-0 px-5 font-medium"
            >
              {submitted ? (
                <>
                  <Check className="size-4" />
                  Requested
                </>
              ) : (
                <>
                  Request Access
                  <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
