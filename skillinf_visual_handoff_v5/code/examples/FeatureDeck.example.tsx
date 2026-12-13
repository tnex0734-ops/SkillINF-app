import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type Feature = { title: string; description: string; duration?: string; image: string; label: string };
const features: Feature[] = [
  { title: "Internships", description: "Structured programs. Real-world briefs.", image: "/assets/feature-cards/internships.svg", label: "01 / 05" },
  { title: "Learning Tracks", description: "Build skills with a clear path.", image: "/assets/feature-cards/learning-tracks.svg", label: "02 / 05" },
  { title: "Projects", description: "Turn learning into something real.", image: "/assets/feature-cards/projects.svg", label: "03 / 05" },
  { title: "Events & Hackathons", description: "Meet challenges. Build with others.", image: "/assets/feature-cards/events.svg", label: "04 / 05" },
  { title: "Certificates", description: "Make your progress visible.", image: "/assets/feature-cards/certificates.svg", label: "05 / 05" },
];

export function FeatureDeck() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const count = features.length;
  const wrap = (i: number) => (i + count) % count;
  const positions = useMemo(() => [-1, 0, 1].map((offset) => ({ offset, item: features[wrap(active + offset)] })), [active]);
  const move = (delta: number) => setActive((v) => wrap(v + delta));

  return (
    <section className="si-feature-deck" aria-roledescription="carousel" aria-label="What you can do with Skillinf">
      <div className="si-feature-deck__stage">
        {positions.map(({ offset, item }) => {
          const focused = offset === 0;
          return (
            <motion.article
              key={`${active}-${offset}`}
              className={`si-feature-card ${focused ? "is-active" : "is-side"}`}
              drag={focused && !reduceMotion ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55 || info.velocity.x < -400) move(1);
                if (info.offset.x > 55 || info.velocity.x > 400) move(-1);
              }}
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{
                x: `${offset * 46}%`,
                y: Math.abs(offset) * 14,
                scale: focused ? 1 : 0.9,
                rotate: reduceMotion ? 0 : offset * -4,
                opacity: 1,
                zIndex: focused ? 3 : 2,
              }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 28, mass: 0.8 }}
              aria-hidden={!focused}
            >
              <img src={item.image} alt="" className="si-feature-card__art" />
              <span className="si-feature-card__index">{item.label}</span>
              <div className="si-feature-card__copy">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
      <div className="si-feature-deck__controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous feature">←</button>
        <div className="si-feature-deck__dots" aria-label={`Slide ${active + 1} of ${count}`}>
          {features.map((f, i) => <button key={f.title} type="button" aria-label={`Show ${f.title}`} aria-current={i === active ? "true" : undefined} onClick={() => setActive(i)} />)}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next feature">→</button>
      </div>
    </section>
  );
}

/* Visual implementation note:
   - Set .si-feature-deck__stage { position:relative; overflow:hidden; min-height:300px; }
   - Cards use position:absolute and width:min(82%, 320px).
   - Rear cards should peek from both edges without causing document overflow.
   - Add focus-visible styles and ensure controls meet platform touch target guidance.
   - Keep CTA buttons outside this component so the welcome screen can control the viewport budget.
*/
