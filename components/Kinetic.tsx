"use client";
import { Fragment } from "react";
import { m, type Variants } from "framer-motion";

type Tag = "h1" | "h2" | "h3" | "p";

const word: Variants = {
  hide: { y: "105%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.75, delay: i * 0.055, ease: [0.22, 1, 0.36, 1] },
  }),
};

/**
 * Word-by-word rise. The in-view trigger sits on the heading itself (each word starts
 * clipped by its own line box, so it can't be observed directly). Words never leave their line.
 */
export default function Kinetic({
  text,
  as = "h2",
  className,
  delay = 0,
  noTranslate,
  id,
}: {
  noTranslate?: boolean;
  id?: string;
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
}) {
  const M = m[as];
  const words = text.split(" ");
  return (
    <M
      className={className}
      id={id}
      aria-label={text}
      translate={noTranslate ? "no" : undefined}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delayChildren: delay }}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="kw" aria-hidden="true">
            <m.span className="kw-in" variants={word} custom={i + delay / 0.055}>
              {w}
            </m.span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </M>
  );
}
