import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stack } from "@/lib/content";

export function Stack() {
  return (
    <section id="stack" className="border-t border-line bg-paper-dim/40">
      <Container className="py-20 md:py-28">
        <SectionHeading
          index="03"
          label="Technical stack"
          title="Tools I work with."
          description="Practical familiarity, not a checklist. The depth is in backend and infrastructure."
          note="05 groups"
        />

        <Reveal>
          <dl className="border-t border-line">
            {stack.map((group) => (
              <div
                key={group.category}
                className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-8"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted md:col-span-3 md:pt-0.5">
                  {group.category}
                </dt>
                <dd className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-ink md:col-span-9">
                  {group.items.map((item, index) => (
                    <span key={item} className="inline-flex items-baseline gap-3">
                      <span>{item}</span>
                      {index < group.items.length - 1 ? (
                        <span className="text-ink-soft" aria-hidden="true">
                          /
                        </span>
                      ) : null}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
