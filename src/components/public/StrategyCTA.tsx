import { ArrowUpRight } from "lucide-react";
import { Container } from "./Primitives";
import { Magnetic, SplitText } from "./Motion";

export default function StrategyCTA({ title = "Got a project? Let's build it." }: { title?: string }) {
  return (
    <section className="bg-[var(--lime)] py-20 text-[var(--ink)] md:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <SplitText text={title} className="display max-w-5xl text-[clamp(3.2rem,8vw,7.5rem)]" />
        <div>
          <p className="max-w-sm text-sm font-semibold leading-7">
            Tell us what you need. A free call, then a clear scope and quote — no obligation.
          </p>
          <Magnetic className="mt-7">
            <a
              href="/start"
              className="public-focus group inline-flex min-h-16 items-center gap-3 rounded-full bg-[var(--ink)] px-8 text-base font-extrabold text-[var(--lime)] transition-colors hover:bg-[var(--orange)] hover:text-[var(--ink)]"
            >
              Book a free call
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
            </a>
          </Magnetic>
        </div>
      </Container>
    </section>
  );
}
