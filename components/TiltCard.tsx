"use client";
import { useRef } from "react";
import { m, useReducedMotion, useSpring } from "framer-motion";

type Tag = "div" | "article" | "figure" | "a";

/**
 * Card that rises into place in 3D on entry, then tilts toward a fine pointer with a soft
 * light. Touch and reduced-motion users get a still card. Transform-only, so layout never moves.
 */
export default function TiltCard({
  as = "div",
  className,
  children,
  delay = 0,
  max = 6,
  href,
  target,
  rel,
  ariaLabel,
}: {
  as?: Tag;
  className?: string;
  children: React.ReactNode;
  delay?: number;
  max?: number;
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}) {
  const M = m[as];
  const reduce = useReducedMotion();
  const fine = useRef<boolean | null>(null);
  const rx = useSpring(0, { stiffness: 160, damping: 18, mass: 0.6 });
  const ry = useSpring(0, { stiffness: 160, damping: 18, mass: 0.6 });

  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    if (fine.current === null) fine.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    e.currentTarget.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <M
      className={`tilt ${className ?? ""}`}
      {...(href ? { href, target, rel } : {})}
      aria-label={ariaLabel}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      initial={{ opacity: 0, y: 46, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </M>
  );
}
