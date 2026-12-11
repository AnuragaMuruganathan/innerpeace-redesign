"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP } from "../gsap";
import Img from "../Img";
import { wa } from "@/lib/site";
import { Arrow, WhatsApp } from "../Icons";
import { SCENE_MQ } from "./Hero";

type Card = {
  img: "swirl" | "tarot" | "reiki" | "vedic" | "trauma";
  pos: string;
  path: "direct" | "explorative";
  t: string;
  d: string;
  alt: string;
  ask: string;
};

const CARDS: Card[] = [
  { img: "swirl", pos: "55% 50%", path: "direct", t: "Meditation and nonduality", d: "Discover your basic goodness through natural meditation and direct inquiry into awareness. Guidance follows your own questions and experience.", alt: "Painted golden swirl, the banner for nonduality guidance", ask: "Hi Inner Peace, I’d like to explore the Direct Path" },
  { img: "tarot", pos: "50% 50%", path: "explorative", t: "Tarot reading", d: "A symbolic mirror for what matters to you now, and the steps ahead.", alt: "Tarot cards and crystals on grey marble", ask: "Hi Inner Peace, I’d like to ask about tarot reading" },
  { img: "reiki", pos: "38% 70%", path: "explorative", t: "Reiki healing", d: "Universal life force energy that helps body and emotions unwind and release.", alt: "Reiki healing with hands held above a resting woman", ask: "Hi Inner Peace, I’d like to ask about reiki healing" },
  { img: "vedic", pos: "52% 45%", path: "explorative", t: "Vedic astrology", d: "Jyotish, meaning light: your gifts, strengths and the energies shaping your path.", alt: "Milky Way above a mountain reflected in a still lake", ask: "Hi Inner Peace, I’d like to ask about vedic astrology" },
  { img: "trauma", pos: "34% 45%", path: "explorative", t: "Trauma healing", d: "Your body’s own intelligence, gently releasing what has been held inside.", alt: "Hands resting together in a supportive session", ask: "Hi Inner Peace, I’d like to ask about trauma healing" },
];
const N = CARDS.length;
const STEPS = ["Begin with meditation", "Deepen into nonduality", "Live it every day"];
const PATHS = {
  direct: { h: "Direct Path", s: "Private meditation in Bali and online" },
  explorative: { h: "Explorative Path", s: "Energy, symbols, emotions and the body" },
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * Pose of a card at signed distance d from the front (d<0: already turned, d>0: waiting).
 * The front card turns away like a page hinged on its left edge; waiting cards rest
 * to the right, deeper in space and in shade. Everything stays inside the deck box.
 */
function pose(d: number, w: number) {
  if (d < 0) {
    const t = clamp(-d, 0, 1);
    return {
      origin: "0% 50%",
      transform: `translate3d(${-t * w * 0.12}px,0,0) rotateY(${-t * 96}deg)`,
      opacity: clamp(1 - t * 1.25, 0, 1),
      shade: t * 0.5,
      z: 60,
    };
  }
  return {
    origin: "50% 50%",
    transform: `translate3d(${d * w * 0.6}px,0,${-d * 200}px) rotateY(${-d * 8}deg)`,
    opacity: clamp(3 - d, 0, 1),
    shade: clamp(d * 0.32, 0, 0.72),
    z: 50 - Math.round(d * 10),
  };
}

export default function Paths() {
  const root = useRef<HTMLElement>(null);
  const deck = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const onRef = useRef(0);
  const st = useRef<ScrollTrigger | null>(null);
  // While an in-page link is scrolling (menu, "See the paths"), snapping must not pull the page elsewhere.
  const navLock = useRef(0);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href^="#"]')) navLock.current = performance.now() + 2500;
    };
    const end = () => {
      if (navLock.current > performance.now()) navLock.current = performance.now() + 120;
    };
    document.addEventListener("click", click, true);
    window.addEventListener("scrollend", end);
    return () => {
      document.removeEventListener("click", click, true);
      window.removeEventListener("scrollend", end);
    };
  }, []);

  const render = useCallback((p: number) => {
    const el = deck.current;
    if (!el) return;
    const w = el.querySelector<HTMLElement>(".deck-card")?.offsetWidth ?? 400;
    const f = p * (N - 1);
    el.querySelectorAll<HTMLElement>(".deck-card").forEach((c, i) => {
      const s = pose(i - f, w);
      c.style.transformOrigin = s.origin;
      c.style.transform = s.transform;
      c.style.opacity = String(s.opacity);
      c.style.zIndex = String(s.z);
      c.style.setProperty("--shade", s.shade.toFixed(3));
      c.style.visibility = s.opacity < 0.01 ? "hidden" : "visible";
    });
    root.current?.querySelectorAll<HTMLElement>(".paths-bg span").forEach((b, i) => {
      b.style.opacity = String(clamp(1 - Math.abs(i - f), 0, 1));
    });
    const i = Math.round(f);
    if (i !== onRef.current) {
      onRef.current = i;
      setOn(i);
    }
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(SCENE_MQ, () => {
        const state = { p: 0 };
        const tw = gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => render(state.p),
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            snap: {
              // Already on a card (menu link, track click): stay. Otherwise finish the turn in the scroll direction.
              snapTo: (v: number, self?: ScrollTrigger) => {
                const s = 1 / (N - 1);
                if (performance.now() < navLock.current) return v;
                const near = Math.round(v / s) * s;
                if (Math.abs(v - near) < 0.04 || !self) return near;
                return self.direction > 0 ? Math.ceil(v / s) * s : Math.floor(v / s) * s;
              },
              duration: { min: 0.25, max: 0.6 },
              delay: 0.08,
              ease: "power2.inOut",
            },
          },
        });
        st.current = tw.scrollTrigger ?? null;
        render(0);
        return () => {
          st.current = null;
          deck.current?.querySelectorAll<HTMLElement>(".deck-card").forEach((c) => c.removeAttribute("style"));
          root.current?.querySelectorAll<HTMLElement>(".paths-bg span").forEach((b, i) => b.setAttribute("style", `--bg:url(/img/blur-${CARDS[i].img}.avif)`));
        };
      });
    },
    { scope: root }
  );

  // Static layout (phones, short screens, reduced motion): a swipe strip; the visible card drives the copy.
  useEffect(() => {
    const el = deck.current;
    if (!el) return;
    const seen = new Set<number>();
    const io = new IntersectionObserver(
      (ens) => {
        ens.forEach((en) => {
          const i = Number((en.target as HTMLElement).dataset.i);
          if (en.isIntersecting) seen.add(i);
          else seen.delete(i);
        });
        if (st.current || !seen.size) return;
        const i = Math.min(...seen); // the first card fully in the strip
        onRef.current = i;
        setOn(i);
      },
      { root: el, threshold: 0.6 }
    );
    el.querySelectorAll(".deck-card").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const s = st.current;
    if (s) {
      const top = s.start + ((s.end - s.start) * i) / (N - 1);
      window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    } else {
      const c = deck.current?.querySelectorAll<HTMLElement>(".deck-card")[i];
      c?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
      setOn(i);
    }
  };

  const card = CARDS[on];
  const path = PATHS[card.path];

  return (
    <section className="paths" ref={root} aria-labelledby="paths-title">
      {/* Menu targets: Direct lands on the first card, Explorative on the first explorative card */}
      <span id="direct" className="paths-anchor" style={{ "--k": 0 } as React.CSSProperties} />
      <span id="explorative" className="paths-anchor" style={{ "--k": 1 } as React.CSSProperties} />
      <div className="paths-stage">
        <div className="paths-bg" aria-hidden="true">
          {CARDS.map((c, i) => (
            <span key={c.img} className={i === on ? "on" : undefined} style={{ "--bg": `url(/img/blur-${c.img}.avif)` } as React.CSSProperties} />
          ))}
        </div>
        <div className="wrap paths-grid">
          <div className="paths-copy">
            <div className="paths-head">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={card.path}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h2 className="h2 h2-xl" id="paths-title">
                    {path.h}
                  </h2>
                  <p className="sub">{path.s}</p>
                </m.div>
              </AnimatePresence>
            </div>
            <div className="paths-body" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={on}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="h3">{card.t}</h3>
                  <p>{card.d}</p>
                  {card.path === "direct" && (
                    <ul className="paths-steps">
                      {STEPS.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  )}
                  <a className="btn btn-paper" href={wa(card.ask)} target="_blank" rel="noopener">
                    <WhatsApp />
                    {card.path === "direct" ? "Book a private session" : "Ask about this session"}
                  </a>
                </m.div>
              </AnimatePresence>
            </div>
            <div className="paths-track" role="group" aria-label="Choose a path">
              {CARDS.map((c, i) => (
                <button key={c.img} type="button" className={i === on ? "on" : ""} aria-label={`Show ${c.t}`} aria-pressed={i === on} onClick={() => go(i)}>
                  <span />
                </button>
              ))}
            </div>
          </div>

          <div className="deck" ref={deck}>
            {CARDS.map((c, i) => (
              <button
                key={c.img}
                type="button"
                className={`deck-card${i === on ? " on" : ""}`}
                data-i={i}
                aria-label={`Show ${c.t}`}
                aria-pressed={i === on}
                onClick={() => go(i)}
              >
                <Img name={c.img} alt={c.alt} sizes="(min-width: 1024px) 75vw, 170vw" style={{ objectPosition: c.pos }} />
                <span className="deck-shade" aria-hidden="true" />
                <span className="deck-cap" aria-hidden="true">
                  <span>{c.t}</span>
                  <Arrow />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
