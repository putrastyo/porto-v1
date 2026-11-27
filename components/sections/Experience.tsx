import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line">
      <Container className="py-20 md:py-28">
        <SectionHeading
          index="01"
          label="Experience"
          title="Where I've built and shipped."
          description="Full-stack, backend, and infrastructure work across agency and product teams."
          note="03 roles"
        />

        <Reveal>
          <ol className="border-t border-line">
            {experience.map((job) => (
              <li
                key={job.company}
                className="grid gap-5 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    {job.period}
                  </p>
                </div>

                <div className="md:col-span-9">
                  <div className="flex flex-col gap-1 md:flex-row md:flex-wrap md:items-baseline md:justify-between md:gap-x-6">
                    <h3 className="text-xl font-medium tracking-[-0.01em] text-ink">
                      {job.company}
                    </h3>
                    <p className="text-sm text-ink-muted">{job.role}</p>
                  </div>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
                    {job.summary}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {job.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-ink-muted"
                      >
                        <span
                          className="mt-[0.65em] size-[3px] shrink-0 rounded-full bg-ink-muted"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 font-mono text-[11px] leading-relaxed text-ink-muted">
                    {job.stack.join("  /  ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
