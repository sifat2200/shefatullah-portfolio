"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experiences } from "../data";

/** Experience timeline whose line draws itself as you scroll past it. */
export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <div className="timeline" ref={ref}>
      <motion.div className="timeline-progress" style={{ scaleY }} />

      {experiences.map((experience, index) => (
        <motion.article
          className="timeline-item"
          key={experience.company}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: index * 0.05 }}
        >
          <div className="timeline-marker" />

          <div className="timeline-content glass-card">
            <div className="timeline-date">{experience.year}</div>
            <h3>{experience.title}</h3>
            <h4>{experience.company}</h4>

            <ul>
              {experience.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
