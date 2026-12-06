import { ArrowUpRight } from "lucide-react";
import { SHOW_GROVER_CASE_STUDY } from "@/lib/site";
import { Container, Section } from "./Primitives";

// Hidden until Dr. Namita Grover approves being featured (see SHOW_GROVER_CASE_STUDY).
export default function CaseStudyTeaser() {
  if (!SHOW_GROVER_CASE_STUDY) return null;
  return (
    <Section>
      <Container>
        <a
          href="/work/dr-namita-grover"
          className="public-focus group grid gap-8 rounded-[32px] border border-[var(--ink)] bg-[var(--surface-strong)] p-8 transition-colors hover:bg-[var(--lime)] md:grid-cols-[1fr_auto] md:items-end md:p-12"
        >
          <div>
            <p className="public-eyebrow text-muted">Client work · Healthcare · Chandigarh</p>
            <h2 className="display mt-6 text-[clamp(2.6rem,6vw,5.5rem)]">Dr. Namita Grover</h2>
            <p className="mt-5 max-w-xl text-base font-medium leading-8 text-muted">
              Website rebuild, technical SEO, Google Business Profile and GA4 for a Chandigarh gynaecologist.
            </p>
          </div>
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--ink)] transition-transform group-hover:rotate-45">
            <ArrowUpRight className="h-6 w-6" />
          </span>
        </a>
      </Container>
    </Section>
  );
}
