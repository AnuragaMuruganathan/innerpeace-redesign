import Kinetic from "../Kinetic";
import Reveal from "../Reveal";
import TiltCard from "../TiltCard";
import { REVIEWS, REVIEW_LINKS } from "@/lib/site";
import { ArrowUpRight, Star } from "../Icons";

const Stars = () => (
  <span className="stars" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} />
    ))}
  </span>
);

export default function Reviews() {
  return (
    <section id="reviews" className="frame reviews">
      <div className="wrap reviews-grid">
        <div className="r-head">
          <div>
            <Kinetic className="h2 h2-xl" text="Kind words from our guests" />
            <Reveal>
              <p className="lead">Voices from people who have meditated, learned and healed with us.</p>
            </Reveal>
          </div>
          <div className="r-scores">
            <div className="score">
              <a href={REVIEW_LINKS.google} target="_blank" rel="noopener">
                <span className="score-n">5.0</span>
                <span className="score-t">
                  <Stars />
                  Google, 117 reviews
                </span>
                <ArrowUpRight />
              </a>
            </div>
            <div className="score">
              <a href={REVIEW_LINKS.tripadvisor} target="_blank" rel="noopener">
                <span className="score-n">5.0</span>
                <span className="score-t">
                  <Stars />
                  Tripadvisor, 11 reviews
                </span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
        <div className="r-cards">
          {REVIEWS.map((r, i) => (
            <TiltCard as="figure" key={r.n} className="card" delay={0.06 * i} max={4}>
              <blockquote>&ldquo;{r.q}&rdquo;</blockquote>
              <figcaption>
                <strong>{r.n}</strong>
                <span>{r.s} review</span>
              </figcaption>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
