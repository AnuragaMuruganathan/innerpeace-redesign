"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "../gsap";
import Img from "../Img";
import Kinetic from "../Kinetic";
import Ripple from "../Ripple";
import { DIVE_QUOTE, wa } from "@/lib/site";
import { ArrowUpRight, WhatsApp } from "../Icons";

const BLINDS = 7;
/** Same query as the CSS that makes the hero a pinned scene. */
export const SCENE_MQ = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Aperture: the mandala opens from its centre, like attention widening.
        gsap.fromTo(
          ".hero-media",
          { clipPath: "circle(18% at 70% 52%)" },
          { clipPath: "circle(125% at 70% 52%)", duration: 1.5, ease: "expo.inOut" }
        );
        gsap.fromTo(".hero-zoom", { scale: 1.18 }, { scale: 1.04, duration: 2.2, ease: "power3.out" });
      });

      // Dive: the camera pushes into the mandala, blinds close over it and open on stillness.
      mm.add(SCENE_MQ, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.7 },
        });
        tl.to(".hero-media", { scale: 1.55, duration: 0.6 }, 0)
          .to(".hero-zoom", { opacity: 0.45, duration: 0.5 }, 0)
          .to(".hero-body", { y: -90, opacity: 0, duration: 0.3 }, 0)
          .fromTo(
            ".blind",
            { scaleY: 0 },
            { scaleY: 1, duration: 0.28, stagger: { each: 0.035, from: "center" }, ease: "power2.inOut" },
            0.24
          )
          .fromTo(".blind-in", { scale: 1.25 }, { scale: 1, duration: 0.45 }, 0.24)
          .fromTo(".dive-word", { opacity: 0, y: 26, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.12, stagger: 0.02 }, 0.56)
          .fromTo(".dive-quote figcaption", { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.84)
          .to({}, { duration: 0.1 });
      });
    },
    { scope: root }
  );

  return (
    <section id="top" className="hero" ref={root}>
      <div className="hero-stage" data-ripple-zone>
        <div className="hero-media">
          <div className="hero-zoom">
            <Img
              name="hero"
              mobile="hero-mobile"
              priority
              sizes="100vw"
              className="hero-img"
              alt="Gold mandala hand-painted on dark leather"
            />
            <Ripple pos={[0.6, 0.5]} auto={[0.7, 0.52]} />
          </div>
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-body">
          <Kinetic as="h1" className="h1" text="Inner peace is your true nature." delay={0.5} />
          <p className="hero-line">
            Private meditation and nonduality guidance in Bali and online with <span translate="no">Andreas Pasolympia</span>.
          </p>
          <div className="ctas">
            <a className="btn btn-paper" href="#sessions">
              Explore private sessions
              <ArrowUpRight />
            </a>
            <a className="btn btn-line" href={wa()} target="_blank" rel="noopener">
              <WhatsApp />
              Start a conversation
            </a>
          </div>
        </div>

        <div className="dive" aria-hidden="true">
          {Array.from({ length: BLINDS }, (_, i) => (
            <span key={i} className="blind" style={{ "--i": i, "--n": BLINDS } as React.CSSProperties}>
              <span className="blind-in" />
            </span>
          ))}
        </div>
        <figure className="dive-quote">
          <blockquote>
            {DIVE_QUOTE.split(". ").map((line, li, arr) => (
              <span key={li} className="dive-line">
                {(line + (li < arr.length - 1 ? "." : "")).split(" ").map((w, wi) => (
                  <span key={wi} className="dive-word">
                    {w}{" "}
                  </span>
                ))}
              </span>
            ))}
          </blockquote>
          <figcaption translate="no">Andreas Pasolympia</figcaption>
        </figure>
      </div>
    </section>
  );
}
