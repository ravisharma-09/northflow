"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Container, Section } from "./Primitives";

export default function PublicFAQ({ items, title = "Straight answers." }: { items: Array<[string, string]>; title?: string }) {
  const [open, setOpen] = useState(0);

  return (
    <Section>
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="display text-[clamp(2.8rem,5.2vw,4.8rem)]">{title}</h2>
          <div className="border-t border-[var(--ink)]">
            {items.map(([question, answer], index) => {
              const expanded = open === index;
              return (
                <div key={question} className="border-b border-[var(--ink)]">
                  <button
                    type="button"
                    className="public-focus flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? -1 : index)}
                  >
                    <span className="text-lg font-black leading-tight md:text-xl">{question}</span>
                    <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--ink)] transition-colors ${expanded ? "bg-[var(--lime)]" : ""}`}>
                      <Plus className={`h-4 w-4 transition-transform ${expanded ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                  {/* Kept in the DOM (hidden) so every answer is crawlable. */}
                  <p hidden={!expanded} className="max-w-2xl pb-7 text-sm font-medium leading-7 text-muted">{answer}</p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
