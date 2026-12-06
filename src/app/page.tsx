import type { Metadata } from "next";
import PublicHeader from "@/components/public/PublicHeader";
import AgencyHero from "@/components/public/AgencyHero";
import ServiceList from "@/components/public/ServiceList";
import WorkProcess from "@/components/public/WorkProcess";
import CaseStudyTeaser from "@/components/public/CaseStudyTeaser";
import DemoPreview from "@/components/public/DemoPreview";
import PublicFAQ from "@/components/public/PublicFAQ";
import StrategyCTA from "@/components/public/StrategyCTA";
import PublicFooter from "@/components/public/PublicFooter";
import { Container, Section } from "@/components/public/Primitives";
import { SplitText } from "@/components/public/Motion";
import { faqSchema, homeFaqs } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const marquee = ["Websites", "Web apps", "Mobile apps", "AI chatbots", "WhatsApp automation", "CRMs", "Dashboards", "Local SEO", "Code audits", "Project takeover"];

const audiences = [
  ["Individuals", "Doctors, consultants, coaches and creators who need a credible site that brings in enquiries."],
  ["Clinics & local businesses", "Bookings, reminders, follow-ups and Google visibility, without juggling five tools."],
  ["Startups & companies", "Custom apps, internal tools and AI features, built properly and handed over cleanly."],
  ["Agencies & teams", "Extra development hands on a monthly retainer, or a rescue for a stuck project."],
];

export default function Home() {
  return (
    <div className="public-site min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(homeFaqs)) }} />
      <PublicHeader />
      <main>
        <AgencyHero />

        <div className="-rotate-1 overflow-hidden border-y border-[var(--ink)] bg-[var(--lime)] py-5" aria-hidden="true">
          <div className="public-marquee">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {marquee.map((m) => (
                  <span key={m} className="display flex items-center px-6 text-[clamp(1.8rem,4vw,3.25rem)] leading-none">
                    {m}
                    <span className="ml-12 inline-block h-4 w-4 rotate-45 bg-[var(--orange)]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <ServiceList />

        <Section className="border-t border-border">
          <Container>
            <SplitText
              text="For one person or a whole company."
              accent={["company."]}
              className="display max-w-5xl text-[clamp(2.8rem,6.4vw,6rem)]"
            />
            <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-[var(--ink)] bg-[var(--ink)] sm:grid-cols-2 lg:grid-cols-4">
              {audiences.map(([title, text]) => (
                <div key={title} className="group bg-[var(--surface-strong)] p-7 transition-colors duration-500 hover:bg-[var(--orange)]">
                  <h3 className="display text-3xl">{title}</h3>
                  <p className="mt-5 text-sm font-medium leading-7 text-muted group-hover:text-[var(--ink)]">{text}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <WorkProcess />
        <CaseStudyTeaser />
        <DemoPreview />
        <PublicFAQ items={homeFaqs} />
        <StrategyCTA />
      </main>
      <PublicFooter />
    </div>
  );
}
