"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

type ScrollProviderProps = {
  children: React.ReactNode;
};

export function ScrollProvider({ children }: ScrollProviderProps) {
  const lenisRef = useRef<Lenis | undefined>(undefined);
  const rafHandleRef = useRef<number | null>(null);

  useEffect(() => {
    //Initialize Lenis on the first render
    if (!lenisRef.current) {
      lenisRef.current = new Lenis({
        anchors: true,
        duration: 1.6,
        easing: function (t: number) {
          return Math.min(1, 1.001 - Math.pow(2, -10 * t));
        },
      });
    }
  });
}
