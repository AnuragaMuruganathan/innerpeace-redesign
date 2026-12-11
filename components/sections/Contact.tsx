"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Img from "../Img";
import Kinetic from "../Kinetic";
import Reveal from "../Reveal";
import Ripple from "../Ripple";
import { CONTACT, ROTATING_QUOTES as QUOTES, wa } from "@/lib/site";
import { Mail, Phone, Pin, WhatsApp } from "../Icons";

/** Crossfading quotes. No numbers or buttons (per brief); pauses on hover/focus, static under reduced motion. */
function QuoteFade() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (hold || reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % QUOTES.length), 7000);
    return () => clearInterval(t);
  }, [hold, reduce]);
  return (
    <div
      className="quote-band"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <Img name="texture-quote" alt="" sizes="(max-width: 1023px) 300vw, 160vw" className="bg" />
      <Ripple />
      <div className="quote-stage" aria-live="off">
        <AnimatePresence mode="wait">
          <m.blockquote
            key={i}
            className="quote"
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            &ldquo;{QUOTES[i]}&rdquo;
          </m.blockquote>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <QuoteFade />
      <div className="wrap contact-grid">
        <div className="panel-box c-copy">
          <Kinetic className="h2" text="Get in touch with us" />
          <Reveal>
            <p className="lead">Sessions are by appointment. Message us on WhatsApp to share what you would like to explore.</p>
          </Reveal>
        </div>
        <Reveal className="c-card">
          <Pin />
          <span className="c-k">Address</span>
          <span className="c-v">{CONTACT.address}</span>
        </Reveal>
        <Reveal as="a" className="c-card" href={`mailto:${CONTACT.email}`} delay={0.06}>
          <Mail />
          <span className="c-k">Email</span>
          <span className="c-v">{CONTACT.email}</span>
        </Reveal>
        <Reveal as="a" className="c-card" href={CONTACT.phoneHref} delay={0.12}>
          <Phone />
          <span className="c-k">Phone</span>
          <span className="c-v">{CONTACT.phone}</span>
        </Reveal>
        <Reveal as="a" className="c-cta" href={wa()} target="_blank" rel="noopener" delay={0.15}>
          <WhatsApp />
          <span>Start a conversation</span>
        </Reveal>
      </div>
    </section>
  );
}
