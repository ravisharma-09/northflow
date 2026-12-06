import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import { faqSchema, getService, services, SHOW_GROVER_CASE_STUDY, SITE_URL } from "@/lib/site";
import PublicHeader from "./PublicHeader";
import PublicFooter from "./PublicFooter";
import PublicFAQ from "./PublicFAQ";
import StrategyCTA from "./StrategyCTA";
import { Container, Section } from "./Primitives";
import { SplitText } from "./Motion";

export function serviceMetadata(slug: string): Metadata {
  const s = getService(slug);
  return {
    title: { absolute: `${s.title} | NorthFlow` },
    description: s.description,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: s.title, description: s.description, url: `/${slug}`, type: "website" },
  };
}

const accentBg = { lime: "var(--lime)", orange: "var(--orange)", ink: "var(--ink)" } as const;

// Extra internal links per service, beyond the sibling services.
const related: Record<string, Array<{ label: string; href: string }>> = {
  "web-development": [{ label: "See the concept demos", href: "/demos" }],
  "app-development": [
    { label: "Automation systems", href: "/systems/automation" },
    { label: "CRM & dashboards", href: "/systems/dashboards" },
    { label: "Interactive concept demos", href: "/demos" },
  ],
  "ai-solutions": [{ label: "Automation systems", href: "/systems/automation" }],
  "hire-developer": [{ label: "Custom app development", href: "/app-development" }],
};

export default function ServicePage({ slug }: { slug: string }) {
  const s = getService(slug);
  const index = services.indexOf(s);
  const onInk = s.accent === "ink";
  const links = [
    ...(related[slug] ?? []),
    ...(slug === "web-development" && SHOW_GROVER_CASE_STUDY ? [{ label: "Case study: Dr. Namita Grover", href: "/work/dr-namita-grover" }] : []),
  ];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      serviceType: s.short,
      description: s.description,
      url: `${SITE_URL}/${slug}`,
      provider: { "@id": `${SITE_URL}/#org` },
      areaServed: ["Chandigarh", "Mohali", "Panchkula", "India"],
    },
    faqSchema(s.faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: s.short, item: `${SITE_URL}/${slug}` },
      ],
    },
  ];

  return (
    <div className="public-site min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PublicHeader />
      <main>
        <section className="border-b border-border pb-16 pt-10 md:pb-24 md:pt-14">
          <Container>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-bold text-muted">
              <a href="/" className="public-focus inline-flex items-center gap-1 hover:text-foreground">
                <ArrowLeft className="h-3.5 w-3.5" /> Home
              </a>
              <span>/</span>
              <span aria-current="page" className="text-foreground">{s.short}</span>
            </nav>
            <p className="public-eyebrow mt-12 text-muted">0{index + 1} — {s.short}</p>
            <SplitText as="h1" mode="load" text={s.h1} className="display mt-6 max-w-[1100px] text-[clamp(3.2rem,8.4vw,8rem)]" />
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <p className="max-w-2xl text-base font-medium leading-8 text-muted md:text-lg">{s.intro}</p>
              <a
                href="/start"
                className="public-focus group inline-flex min-h-14 items-center gap-3 self-start rounded-full bg-[var(--ink)] px-7 text-sm font-extrabold text-[var(--background)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--ink)]"
              >
                Book a free call
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <li key={t} className="rounded-full border border-[var(--ink)] px-4 py-2 text-xs font-bold">{t}</li>
              ))}
            </ul>
          </Container>
        </section>

        <Section>
          <Container>
            <h2 className="display max-w-3xl text-[clamp(2.6rem,5vw,4.5rem)]">What&apos;s included</h2>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {s.blocks.map((b, i) => (
                <article
                  key={b.title}
                  className="rounded-[28px] border border-[var(--ink)] p-7 md:p-8"
                  style={i === 0 ? { background: accentBg[s.accent], color: onInk ? "var(--lime)" : "var(--ink)" } : { background: "var(--surface-strong)" }}
                >
                  <h3 className="display text-3xl">{b.title}</h3>
                  <ul className="mt-7 grid gap-3">
                    {b.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm font-semibold leading-6">
                        <Check className="mt-1 h-4 w-4 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Container>
        </Section>

        <section className="border-y border-[var(--ink)] bg-[var(--paper-secondary)] py-16 md:py-20">
          <Container className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="display text-[clamp(2.4rem,4.4vw,4rem)]">A good fit for</h2>
              <ul className="mt-8 grid gap-3">
                {s.fit.map((f) => (
                  <li key={f} className="flex items-center gap-3 border-b border-border pb-3 text-lg font-bold">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--orange)]" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="display text-[clamp(2.4rem,4.4vw,4rem)]">Also see</h2>
              <ul className="mt-8 grid gap-3">
                {[...links, ...services.filter((o) => o.slug !== slug && !links.some((l) => l.href === `/${o.slug}`)).map((o) => ({ label: o.short, href: `/${o.slug}` }))].map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="public-focus group flex items-center justify-between border-b border-border pb-3 text-lg font-bold hover:text-[var(--orange)]">
                      {l.label}
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <PublicFAQ items={s.faqs} title={`${s.short}: questions`} />
        <StrategyCTA />
      </main>
      <PublicFooter />
    </div>
  );
}
