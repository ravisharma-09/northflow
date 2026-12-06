"use client";

import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site";
import { Container } from "./Primitives";
import { Magnetic, SplitText } from "./Motion";

// three.js loads after hydration, in its own chunk; the fixed-size box below means no layout shift.
const HeroObject = dynamic(() => import("./HeroObject"), { ssr: false });

export default function AgencyHero() {
  return (
    <section className="relative overflow-hidden border-b border-border pb-14 pt-10 md:pb-20 md:pt-14">
      <Container className="grid items-center gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-0">
        <div className="relative z-10">
          <p className="public-eyebrow text-muted">Web · App · AI studio — Chandigarh, Mohali, Panchkula</p>
          <SplitText
            as="h1"
            mode="load"
            text="Websites, apps & AI tools, built end to end."
            accent={["apps", "AI"]}
            className="display mt-7 text-[clamp(3.4rem,9.2vw,9.25rem)] text-foreground"
          />
        </div>

        <div className="group relative mx-auto aspect-square w-full max-w-[240px] sm:max-w-[380px] lg:max-w-none">
          <span aria-hidden="true" className="display absolute inset-0 flex items-center justify-center text-[clamp(10rem,22vw,20rem)] text-[var(--orange)] transition-opacity duration-700 group-data-[ready]:opacity-0">N</span>
          <HeroObject />
        </div>

        <div className="relative z-10 grid gap-8 lg:col-span-2 lg:mt-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-2xl text-base font-medium leading-8 text-muted md:text-lg">
            NorthFlow designs, builds and runs websites, custom apps and AI tools for individuals and companies — and
            can be your on-demand developer team when you need one.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <a
                href="/start"
                className="public-focus group inline-flex min-h-14 items-center gap-3 rounded-full bg-[var(--ink)] px-7 text-sm font-extrabold text-[var(--background)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--ink)]"
              >
                Book a free call
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#services"
                className="public-focus inline-flex min-h-14 items-center gap-3 rounded-full border border-[var(--ink)] px-7 text-sm font-extrabold transition-colors hover:bg-[var(--lime)]"
              >
                What we build
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </div>
      </Container>

      <Container className="relative z-10 mt-12 flex flex-wrap gap-2">
        {services.map((s) => (
          <a
            key={s.slug}
            href={`/${s.slug}`}
            className="public-focus rounded-full border border-border bg-[var(--surface)] px-4 py-2 text-xs font-bold transition-colors hover:border-[var(--ink)] hover:bg-[var(--lime)]"
          >
            {s.short}
          </a>
        ))}
      </Container>
    </section>
  );
}
