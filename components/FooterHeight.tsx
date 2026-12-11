"use client";
import { useEffect } from "react";

/** Writes the real footer height into --footer-h so the last section + footer fill exactly one screen. */
export default function FooterHeight() {
  useEffect(() => {
    const f = document.querySelector<HTMLElement>(".site-footer");
    if (!f) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${f.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(f);
    return () => ro.disconnect();
  }, []);
  return null;
}
