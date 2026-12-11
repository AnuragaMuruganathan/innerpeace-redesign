import Img from "../Img";
import Kinetic from "../Kinetic";
import Reveal from "../Reveal";
import { wa } from "@/lib/site";
import { Arrow, ArrowUpRight } from "../Icons";

const COURSES = [
  { t: "The Art of Guiding Meditation", d: "Guide others from your own practice" },
  { t: "Reiki Training", d: "Usui Reiki, Level 1, Level 2 and Master" },
  { t: "Learning Tarot", d: "Read the cards as symbolic reflection" },
  { t: "Shamballa Multidimensional Healing", d: "Private training in Bali" },
  { t: "Trauma Healing for Yourself", d: "Somatic, trauma-informed self-care" },
];

export default function Training() {
  return (
    <section id="training" className="frame training">
      <div className="wrap bento">
        <Reveal className="b-photo">
          <Img name="training" alt="Students in white meditating together" sizes="(min-width: 1024px) 108vw, 100vw" />
        </Reveal>
        <div className="b-intro">
          <Kinetic className="h2 h2-xl" text="Facilitator Training" />
          <Reveal>
            <p className="lead">In-depth learning for your own practice and, if you feel called, for guiding others. In Bali and online.</p>
            <a className="link link-light" href={wa("Hi Inner Peace, I’d like to ask about facilitator training")} target="_blank" rel="noopener">
              Ask about training <Arrow />
            </a>
          </Reveal>
        </div>
        <Reveal className="b-still" delay={0.1}>
          <Img name="private-meditation" alt="Three white Buddha statues in meditation" sizes="(min-width: 1024px) 66vw, 100vw" />
        </Reveal>
        <ul className="b-list">
          {COURSES.map((c, i) => (
            <Reveal as="li" key={c.t} delay={0.05 * i}>
              <a href={wa(`Hi Inner Peace, I'm interested in ${c.t}`)} target="_blank" rel="noopener">
                <span className="b-t">{c.t}</span>
                <span className="b-d">{c.d}</span>
                <ArrowUpRight />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
