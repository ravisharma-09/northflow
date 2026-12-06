"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { services } from "@/lib/site";
import { Container, Section } from "./Primitives";
import { SplitText } from "./Motion";

const fill = { lime: "var(--lime)", orange: "var(--orange)", ink: "var(--ink)" } as const;

export default function ServiceList() {
  const [active, setActive] = useState(-1);
  const card = useRef<HTMLDivElement>(null);

  // Card follows the cursor (fine pointers only; it is hidden below lg).
  const follow = (e: React.PointerEvent) => {
    card.current?.style.setProperty("transform", `translate3d(${e.clientX + 24}px, ${e.clientY - 120}px, 0)`);
  };

  const current = services[active];

  return (
    <Section id="services" className="relative">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <SplitText text="Four ways we can help." className="display text-[clamp(3rem,7vw,6.5rem)]" accent={["help."]} />
          <p className="max-w-sm text-sm font-medium leading-7 text-muted">
            One team from first sketch to launch and beyond. Pick a line, or combine them.
          </p>
        </div>

        <ul className="mt-14 border-t border-[var(--ink)]" onPointerMove={follow} onPointerLeave={() => setActive(-1)}>
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-[var(--ink)]">
              <a
                href={`/${s.slug}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                style={{ ["--flood" as string]: fill[s.accent] }}
                className={`flood public-focus group grid gap-4 px-2 py-8 md:grid-cols-[80px_1fr_auto] md:items-center md:px-4 md:py-10 ${
                  s.accent === "ink" ? "hover:text-[var(--lime)] focus-visible:text-[var(--lime)]" : ""
                }`}
              >
                <span className="text-xs font-black">0{i + 1}</span>
                <span>
                  <span className="display block text-[clamp(2.2rem,5.4vw,5rem)] transition-transform duration-500 group-hover:translate-x-3">
                    {s.short}
                  </span>
                  <span className="mt-4 flex flex-wrap gap-2 lg:hidden">
                    {s.tags.map((t) => (
                      <span key={t} className="rounded-full border border-current px-3 py-1 text-[11px] font-bold">
                        {t}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="hidden h-14 w-14 items-center justify-center rounded-full border border-current transition-transform duration-500 group-hover:rotate-45 md:inline-flex">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>

      <div
        ref={card}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[300px] lg:block"
        style={{ transition: "transform 0.25s cubic-bezier(0.16,1,0.3,1)" }}
      >
        <div
          className={`rounded-[22px] border border-[var(--ink)] p-6 shadow-[8px_8px_0_var(--ink)] transition duration-300 ${
            current ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
          style={{
            background: current?.accent === "ink" ? "var(--lime)" : "var(--surface-strong)",
          }}
        >
          <p className="text-[10px] font-black uppercase tracking-[0.18em]">{current ? `0${active + 1} / 04` : ""}</p>
          <ul className="mt-5 grid gap-2">
            {current?.tags.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-bold">
                <span className="h-2 w-2 rounded-full" style={{ background: current.accent === "orange" ? "var(--orange)" : "var(--ink)" }} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
