"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "../gsap";
import Img from "../Img";
import Kinetic from "../Kinetic";
import Reveal from "../Reveal";
import TiltCard from "../TiltCard";
import { wa } from "@/lib/site";
import { WhatsApp } from "../Icons";

export default function Sessions() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".s-photo img",
          { yPercent: -7 },
          { yPercent: 7, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="sessions" className="frame sessions" ref={root}>
      <div className="wrap sessions-grid">
        <div className="s-photo">
          <Img name="gold-lace" alt="Gold lace mandala painted on deep brown" sizes="(min-width: 1024px) 48vw, 100vw" />
        </div>
        <div className="panel-box s-copy">
          <div>
            <Kinetic className="h2 h2-xl" text="Explore with us" />
            <Reveal>
              <p className="sub sub-dark">Let’s learn, meditate and heal together.</p>
            </Reveal>
          </div>
          <Reveal>
            <p className="lead">
              Every session begins with a conversation about what you would like to explore. Then we choose a practice
              together, at your own pace.
            </p>
            <ul className="s-steps">
              <li>
                <h3 className="h3">Talk first</h3>
                <p>Share what you would like to explore.</p>
              </li>
              <li>
                <h3 className="h3">Choose a practice</h3>
                <p>Meditation, inquiry or healing, together.</p>
              </li>
              <li>
                <h3 className="h3">Your own pace</h3>
                <p>Room for questions and reflection.</p>
              </li>
            </ul>
            <a className="btn btn-green" href={wa("Hi Inner Peace, I’d like to arrange a session")} target="_blank" rel="noopener">
              <WhatsApp />
              Arrange a session
            </a>
          </Reveal>
        </div>
        <TiltCard className="choice" delay={0.05}>
          <h3 className="h3">Private sessions in Bali</h3>
          <p>At your hotel or villa around Seminyak, Kuta and Renon. Canggu and Dalung by prior arrangement.</p>
        </TiltCard>
        <TiltCard className="choice choice-green" delay={0.12}>
          <h3 className="h3">Online sessions</h3>
          <p>Meditation and nonduality guidance, wherever you are in the world.</p>
        </TiltCard>
      </div>
    </section>
  );
}
