import { ArrowUpRight, Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PublicHeader from "@/components/public/PublicHeader";
import PublicFooter from "@/components/public/PublicFooter";
import StrategyCTA from "@/components/public/StrategyCTA";
import { Container, Section } from "@/components/public/Primitives";
import { SplitText } from "@/components/public/Motion";
import { SHOW_GROVER_CASE_STUDY } from "@/lib/site";

// Stays a 404 until the client approves being featured. Only facts of the work, no invented numbers.
export const metadata: Metadata = {
  title: "Case Study: Dr. Namita Grover — Website & Local SEO",
  description:
    "How NorthFlow rebuilt drnamitagrover.com for a Chandigarh gynaecologist and set up technical SEO, Google Business Profile and GA4.",
  alternates: { canonical: "/work/dr-namita-grover" },
};

// TODO(ravi): confirm or extend these bullets with exactly what was delivered before switching the flag on.
const work = [
  ["Website rebuild", ["Rebuilt from scratch with Astro", "Hosted on Vercel", "Designed for patients on mobile"]],
  ["Technical SEO", ["Titles, descriptions and headings", "Structured data, sitemap and robots", "Google Search Console set up"]],
  ["Local presence", ["Google Business Profile set up", "GA4 analytics installed", "Website and profile linked together"]],
] as const;

export default function GroverCaseStudy() {
  if (!SHOW_GROVER_CASE_STUDY) notFound();
  return (
    <div className="public-site min-h-screen">
      <PublicHeader />
      <main>
        <section className="border-b border-border pb-16 pt-14 md:pb-24">
          <Container>
            <p className="public-eyebrow text-muted">Case study · Healthcare · Chandigarh</p>
            <SplitText as="h1" mode="load" text="Dr. Namita Grover" className="display mt-6 text-[clamp(3.4rem,9vw,8.5rem)]" />
            <p className="mt-8 max-w-2xl text-base font-medium leading-8 text-muted md:text-lg">
              A gynaecologist in Chandigarh needed a modern website patients could find on Google and use easily on a phone.
              We rebuilt the site and set up the search and tracking foundations around it.
            </p>
            <a
              href="https://www.drnamitagrover.com"
              target="_blank"
              rel="noopener"
              className="public-focus group mt-9 inline-flex min-h-14 items-center gap-3 rounded-full bg-[var(--ink)] px-7 text-sm font-extrabold text-[var(--background)] hover:bg-[var(--orange)] hover:text-[var(--ink)]"
            >
              Visit drnamitagrover.com <ArrowUpRight className="h-4 w-4" />
            </a>
          </Container>
        </section>
        <Section>
          <Container className="grid gap-5 md:grid-cols-3">
            {work.map(([title, items], i) => (
              <article key={title} className="rounded-[28px] border border-[var(--ink)] p-7" style={{ background: i === 0 ? "var(--lime)" : "var(--surface-strong)" }}>
                <h2 className="display text-3xl">{title}</h2>
                <ul className="mt-6 grid gap-3">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm font-semibold leading-6">
                      <Check className="mt-1 h-4 w-4 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Container>
        </Section>
        <StrategyCTA title="Want the same for your practice?" />
      </main>
      <PublicFooter />
    </div>
  );
}
