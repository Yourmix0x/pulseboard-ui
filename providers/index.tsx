"use client";

import { type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { ScrollProvider } from "./scroll-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProvider>
        {children}
        <Toaster position="bottom-right" richColors />
      </ScrollProvider>
    </MotionConfig>
  );
}
