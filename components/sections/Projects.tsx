import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line">
      <Container className="py-20 md:py-28">
        <SectionHeading
          index="02"
          label="Selected work"
          title="Selected engineering work."
          description="Four systems, chosen for the problem they solve rather than the stack they use."
          note="04 projects"
        />

        <div className="border-t border-line">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={Math.min(index * 60, 180)}>
              <article className="grid gap-6 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-12">
                <div className="md:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {project.index}
                    </span>
                    <h3 className="text-xl font-medium tracking-[-0.02em] text-ink md:text-2xl">
                      {project.name}
                    </h3>
                  </div>

                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
                    {project.tagline}
                  </p>

                  <dl className="mt-4 space-y-1 font-mono text-[11px]">
                    <div className="flex gap-2">
                      <dt className="text-ink-muted">context</dt>
                      <dd className="text-ink">{project.context}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-ink-muted">role</dt>
                      <dd className="text-ink">{project.role}</dd>
                    </div>
                  </dl>

                  {project.links.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:text-ink-muted"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="md:col-span-8 md:border-l md:border-line md:pl-8">
                  <p className="text-sm leading-relaxed text-ink">
                    {project.description}
                  </p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <MonoLabel>Challenge</MonoLabel>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
                        {project.challenge}
                      </p>
                    </div>
                    <div>
                      <MonoLabel>Contribution</MonoLabel>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">
                        {project.contribution}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 font-mono text-[11px] leading-relaxed text-ink-muted">
                    {project.stack.join("  /  ")}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
