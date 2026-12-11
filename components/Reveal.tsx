"use client";
import { m } from "framer-motion";

/** Fade/rise once on entry. Final layout is reserved from the start (transform + opacity only). */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  as = "div",
  href,
  target,
  rel,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article" | "figure" | "a";
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}) {
  const M = m[as];
  return (
    <M
      className={className}
      {...(href ? { href, target, rel } : {})}
      aria-label={ariaLabel}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}
