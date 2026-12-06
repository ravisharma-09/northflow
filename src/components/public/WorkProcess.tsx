"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Container } from "./Primitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  ["Plan", "A free call to understand the goal, the users and the budget. You get a written scope and a fixed quote."],
  ["Design", "Layouts and flows you can click through before any heavy build starts. Changes are cheap here."],
  ["Build", "Weekly updates on a live preview link. Backend, integrations and content, tested on real phones."],
  ["Launch & run", "Go-live, search and analytics setup, then optional monthly care: fixes, SEO and new features."],
];

const tones = ["var(--lime)", "var(--surface-strong)", "var(--orange)", "var(--ink)"];

export default function WorkProcess() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Desktop with motion allowed: pin the section and scroll the cards sideways. Everyone else gets a normal stack.
  useGSAP(
    () => {
      gsap.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        gsap.to(el, {
          x: () => -(el.scrollWidth - el.clientWidth),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${el.scrollWidth - el.clientWidth}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="process" ref={root} className="overflow-hidden border-y border-[var(--ink)] bg-[var(--paper-secondary)] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center">
      <Container>
        <p className="public-eyebrow text-muted">How we work</p>
        <h2 className="display mt-6 text-[clamp(3rem,7vw,6.5rem)]">
          From call to launch, <span className="text-[var(--orange)]">in the open.</span>
        </h2>
      </Container>
      <div ref={track} className="public-container mt-12 grid gap-5 lg:flex lg:w-auto lg:pr-[30vw]">
        {steps.map(([title, text], i) => (
          <article
            key={title}
            className="flex min-h-[300px] shrink-0 flex-col justify-between rounded-[28px] border border-[var(--ink)] p-7 lg:h-[420px] lg:w-[440px] lg:p-9"
            style={{ background: tones[i], color: i === 3 ? "var(--background)" : "var(--ink)" }}
          >
            <span className="display text-[6rem] leading-none">0{i + 1}</span>
            <div>
              <h3 className="display text-4xl">{title}</h3>
              <p className="mt-4 text-sm font-medium leading-7 opacity-80">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
