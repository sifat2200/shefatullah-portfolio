"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp, Check } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Show a short message in the bottom toast. Usable from any client component. */
export function showToast(message: string) {
  window.dispatchEvent(new CustomEvent("toast", { detail: message }));
}

export function openPalette() {
  window.dispatchEvent(new Event("open-palette"));
}

/** Honour the visitor's "reduce motion" setting for every Framer animation. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

/** A soft light that follows the pointer, plus a spotlight inside cards. */
function PointerLight() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const glow = glowRef.current;
        if (glow) {
          glow.style.opacity = "1";
          glow.style.transform = `translate(${event.clientX - 200}px, ${
            event.clientY - 200
          }px)`;
        }

        const card = (event.target as Element | null)?.closest?.(
          ".glass-card"
        ) as HTMLElement | null;
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
          card.style.setProperty("--my", `${event.clientY - rect.top}px`);
        }
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={glowRef} className="pointer-light" aria-hidden="true" />;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          className="back-to-top"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowUp size={18} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

function Toast() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const onToast = (event: Event) => {
      setMessage((event as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 2400);
    };
    window.addEventListener("toast", onToast);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("toast", onToast);
    };
  }, []);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
          >
            <Check size={15} />
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Effects() {
  return (
    <>
      <ScrollProgress />
      <PointerLight />
      <BackToTop />
      <Toast />
    </>
  );
}
