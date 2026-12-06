"use client";

import { ArrowUp, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { AREAS, EMAIL, PHONE, phoneHref, services, whatsappHref } from "@/lib/site";
import { Container } from "./Primitives";

const columns = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.short, href: `/${s.slug}` })),
  },
  {
    title: "Explore",
    links: [
      { label: "Automation systems", href: "/systems/automation" },
      { label: "CRM & dashboards", href: "/systems/dashboards" },
      { label: "Concept demos", href: "/demos" },
      { label: "How we work", href: "/#process" },
    ],
  },
];

export default function PublicFooter() {
  return (
    <footer className="public-site overflow-hidden bg-[var(--ink)] pt-16 text-[var(--background)] md:pt-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="text-sm font-medium leading-7 opacity-70">
              Web, app & AI development for {AREAS.join(", ")} and clients across India.
            </p>
            <div className="mt-8 grid gap-3 text-sm font-black">
              <a href={`mailto:${EMAIL}`} className="public-focus inline-flex items-center gap-2 hover:text-[var(--lime)]">
                <Mail className="h-4 w-4" /> {EMAIL}
              </a>
              {PHONE ? (
                <>
                  <a href={phoneHref} className="public-focus inline-flex items-center gap-2 hover:text-[var(--lime)]">
                    <Phone className="h-4 w-4" /> +{PHONE}
                  </a>
                  <a href={whatsappHref} className="public-focus inline-flex items-center gap-2 hover:text-[var(--lime)]">
                    <MessageCircle className="h-4 w-4" /> WhatsApp us
                  </a>
                </>
              ) : null}
            </div>
            <a
              href="/start"
              className="public-focus mt-10 inline-flex min-h-14 items-center gap-3 rounded-full bg-[var(--lime)] px-7 text-sm font-extrabold text-[var(--ink)] transition-colors hover:bg-[var(--orange)]"
            >
              Book a free call <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-9 sm:grid-cols-2">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[11px] font-black uppercase tracking-[0.16em] opacity-60">{column.title}</h2>
                <div className="mt-5 grid gap-3">
                  {column.links.map((link) => (
                    <a key={link.href} href={link.href} className="public-focus text-sm font-bold transition-colors hover:text-[var(--lime)]">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <p aria-hidden="true" className="display mt-16 select-none whitespace-nowrap text-center text-[23vw] leading-[0.78] text-[var(--lime)]">
        NorthFlow
      </p>

      <Container>
        <div className="flex flex-col gap-5 border-t border-white/15 py-7 text-xs font-bold opacity-70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NorthFlow. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="public-focus inline-flex items-center gap-2 self-start hover:text-[var(--lime)]"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
