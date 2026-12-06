"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cx } from "./Primitives";

/** Splits a heading into words that rise into place. "load" runs on page load via CSS; "view" waits until scrolled into view. */
export function SplitText({
  text,
  as: Tag = "h2",
  mode = "view",
  className,
  accent,
}: {
  text: string;
  as?: ElementType;
  mode?: "load" | "view";
  className?: string;
  /** Words (exact match) to paint in the accent colour. */
  accent?: string[];
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (mode !== "view" || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("split-armed");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("split-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mode]);

  const words = text.split(" ");
  return (
    <Tag ref={ref} className={cx(mode === "load" && "split-load", className)}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="split-word">
            <span style={{ ["--i" as string]: i }} className={accent?.includes(word) ? "text-[var(--orange)]" : undefined}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Pulls its child toward the cursor on fine pointers. */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const leave = () => (el.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <span ref={ref} className={cx("inline-flex transition-transform duration-300 ease-out", className)}>
      {children}
    </span>
  );
}
