"use client";
import { useEffect } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { ScrollTrigger } from "./gsap";

/**
 * LazyMotion loads only the DOM animation features we use (lighter than the full motion bundle).
 * MotionConfig honours reduced motion; GSAP triggers re-measure once fonts and images settle.
 */
export default function MotionRoot({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
