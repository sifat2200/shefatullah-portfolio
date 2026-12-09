"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { eventsOrganized, profile, projects } from "../data";

const ease = [0.22, 1, 0.36, 1] as const;

/** Letters slide up one by one; words stay whole so lines never break mid-word. */
function AnimatedLine({ text, delay }: { text: string; delay: number }) {
  let index = 0;
  return (
    <span className="hero-line" aria-hidden="true">
      {text.split(" ").map((word, w) => (
        <span key={w}>
          {w > 0 && " "}
          <span className="hero-word">
            {word.split("").map((char) => {
              const i = index++;
              return (
                <motion.span
                  key={i}
                  className="hero-char"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: delay + i * 0.035, ease }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        </span>
      ))}
    </span>
  );
}

function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % profile.roles.length),
      2600
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="role-rotator">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[index]}
          initial={{ y: 18, opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -18, opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45 }}
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function TiltPhoto() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 18,
  });

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="hero-photo-wrapper"
      onMouseMove={onMove}
      onMouseLeave={reset}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.3, ease }}
    >
      <div className="photo-glow" />

      <motion.div
        className="photo-frame"
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
      >
        <div className="photo-ring" />
        <Image
          src="/profile.jpg"
          alt="Portrait of Md. Shefatullah Bin Sadik"
          width={878}
          height={1280}
          priority
          sizes="(max-width: 650px) 80vw, 420px"
          className="hero-photo"
        />
      </motion.div>

      <motion.div
        className="floating-card card-one"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <strong>Vice President</strong>
        <span>NSU Computer &amp; Engineering Club</span>
      </motion.div>

      <motion.div
        className="floating-card card-two"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <strong>
          {projects.length} projects · {eventsOrganized} events
        </strong>
        <span>built &amp; organized</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <div className="hero-text">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="status-dot" />
            Available for opportunities
          </motion.div>

          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            CSE Undergraduate <span>•</span> <RotatingRole />
          </motion.p>

          <h1 aria-label={profile.name}>
            <AnimatedLine text={profile.firstLine} delay={0.2} />
            <span className="accent">
              <AnimatedLine text={profile.secondLine} delay={0.65} />
            </span>
          </h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            Computer Science &amp; Engineering undergraduate at North South
            University. I build machine-learning and LLM projects and
            full-stack web apps, and I lead tech events and workshops at the
            NSU Computer &amp; Engineering Club.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.6 }}
          >
            <motion.a
              href="#projects"
              className="primary-button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              View My Projects
              <ArrowUpRight size={16} />
            </motion.a>

            <motion.a
              href="#contact"
              className="secondary-button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div
            className="quick-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            <a href={`mailto:${profile.email}`}>
              <Mail size={14} /> Email
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={14} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={14} /> LinkedIn
            </a>
            <a href={profile.cv} download>
              <Download size={14} /> CV
            </a>
          </motion.div>
        </div>

        <TiltPhoto />
      </div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="mouse">
          <span className="wheel" />
        </span>
        Scroll to explore
      </motion.a>
    </section>
  );
}
