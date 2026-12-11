import Img from "../Img";
import Kinetic from "../Kinetic";
import Reveal from "../Reveal";
import TiltCard from "../TiltCard";
import { Arrow } from "../Icons";

const VALUES = [
  { img: "wayang-genuine", t: "Genuine and authentic", d: "A trusted companion on your journey, sharing wisdom with transparency and sincerity.", alt: "Wayang shadow puppet framed by a carved mandala" },
  { img: "wayang-heart", t: "Heart-centered learning", d: "Learning that is deeply felt, embodied and lived every day.", alt: "Gunungan shadow puppet, the Javanese tree of life" },
  { img: "wayang-universal", t: "Customized and universal", d: "Shaped around you, and open to everyone.", alt: "Wayang figure casting its shadow on a pale screen" },
] as const;

export default function Approach() {
  return (
    <section id="approach" className="frame approach">
      <div className="wrap approach-grid">
        <div className="approach-copy">
          <div className="panel-box approach-head">
            <Kinetic className="h2" text="Would you like to explore?" />
          </div>
          <Reveal className="panel-box approach-text">
            <p className="lead">
              Inner peace can be explored in more than one way: directly through awareness, or through the body, emotions,
              energy and everyday life.
            </p>
            <p className="body">
              Both are held within a conversation where we listen, reflect, and let what is useful emerge.
            </p>
            <a className="link" href="#direct">
              See the paths <Arrow />
            </a>
          </Reveal>
        </div>
        <div className="mosaic">
          {VALUES.map((v, i) => (
            <TiltCard key={v.img} as="article" className={`tile tile-${i}`} delay={i * 0.08}>
              <div className="tile-img">
                <Img name={v.img} alt={v.alt} sizes="(min-width: 1024px) 56vw, 100vw" />
              </div>
              <div className="tile-cap">
                <h3 className="h3">{v.t}</h3>
                <p>{v.d}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
