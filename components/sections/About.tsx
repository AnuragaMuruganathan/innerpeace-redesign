import Img from "../Img";
import Kinetic from "../Kinetic";
import Reveal from "../Reveal";
import TiltCard from "../TiltCard";
import { SOCIAL } from "@/lib/site";
import { ArrowUpRight } from "../Icons";

// Titles verified against each video's own YouTube cover frame.
const VIDEOS = [
  { img: "youtube-1", t: "The Essence of Meditation", href: "https://www.youtube.com/watch?v=yaUkPUQxl_0" },
  { img: "youtube-2", t: "How to Make Meaningful Conversation", href: "https://www.youtube.com/watch?v=7GKi4oRU43s" },
  { img: "youtube-3", t: "Natural Perfume of Pure Awareness", href: "https://www.youtube.com/watch?v=BaXPA9rA2Sw" },
] as const;

const POINTS = [
  { t: "An unfolding journey", d: "A devoted student of the Universe since childhood, learning through Eastern healing, Mahamudra and Maha Ati (Dzogchen), with somatic and trauma work." },
  { t: "Meeting the person", d: "Every person has a fundamentally good true nature and a path of their own. Andreas listens first, then shapes the practice around you." },
  { t: "Sharing the path", d: "Based in Bali with his wife, Winnie, offering meditation, guidance and in-depth learning online and in Bali." },
];

export default function About() {
  return (
    <section id="about" className="frame about">
      <div className="wrap about-grid">
        <Reveal className="a-portrait">
          <Img name="andreas" alt="Andreas Pasolympia, founder of Inner Peace Indonesia" sizes="(min-width: 1024px) 42vw, 100vw" />
        </Reveal>
        <div className="panel-box a-copy">
          <div>
            <Kinetic className="h2" text="Andreas Pasolympia" noTranslate />
            <Reveal>
              <p className="sub sub-dark">Founder of Inner Peace Indonesia</p>
            </Reveal>
          </div>
          <ul className="a-points">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p.t} delay={0.06 * i}>
                <h3 className="h3">{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <blockquote className="a-quote">
              Life is both sacred, yet profoundly human: fragile, yet beautiful; beyond comprehension of thoughts, yet full
              of blessings.
            </blockquote>
          </Reveal>
        </div>
        <div className="a-side">
          {VIDEOS.map((v, i) => (
            <TiltCard key={v.img} delay={0.08 * i} className="video" max={5}>
              <a href={v.href} target="_blank" rel="noopener" aria-label={`Watch on YouTube: ${v.t}`}>
                <Img name={v.img} alt="" sizes="(min-width: 1024px) 30vw, 100vw" />
              </a>
            </TiltCard>
          ))}
          <Reveal className="panel-box a-follow" delay={0.2}>
            <p>Talks, courses and daily reflections from Andreas.</p>
            <div className="a-social">
              {SOCIAL.map((s) => (
                <a key={s.href} className="chip" href={s.href} target="_blank" rel="noopener">
                  {s.label} <ArrowUpRight />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
