"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { NAV, wa } from "@/lib/site";
import { WhatsApp } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  // Mobile menu: lock page scroll, move focus in, keep Tab inside, Escape closes, focus returns.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const t = requestAnimationFrame(() => sheet.current?.querySelector<HTMLElement>("a")?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !sheet.current) return;
      const items = [burger.current, ...sheet.current.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(t);
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    document.documentElement.style.overflow = "";
    requestAnimationFrame(() => {
      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        history.replaceState(null, "", location.pathname);
        return;
      }
      const el = document.querySelector<HTMLElement>(href);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", href);
    });
  };

  return (
    <header className="site-header">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="hdr">
        <a href="#top" className="brand" aria-label="Inner Peace Indonesia, back to top" onClick={(e) => go(e, "#top")}>
          <img src="/img/logo.webp" alt="Inner Peace Indonesia" width={320} height={250} />
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={(e) => go(e, n.href)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-green hdr-cta" href={wa("Hi Inner Peace, I would like to book a session")} target="_blank" rel="noopener">
          <WhatsApp />
          Book a session
        </a>
        <button
          ref={burger}
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mnav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={open ? "x" : ""} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            ref={sheet}
            id="mnav"
            className="mnav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile">
              {NAV.map((n, i) => (
                <m.a
                  key={n.href}
                  href={n.href}
                  onClick={(e) => go(e, n.href)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  {n.label}
                </m.a>
              ))}
            </nav>
            <a className="btn btn-green" href={wa()} target="_blank" rel="noopener">
              <WhatsApp />
              Message on WhatsApp
            </a>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
