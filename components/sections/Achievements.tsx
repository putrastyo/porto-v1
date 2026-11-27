import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/lib/content";

const half = Math.ceil(achievements.length / 2);
const columns = [achievements.slice(0, half), achievements.slice(half)];

export function Achievements() {
  return (
    <section id="achievements" className="border-t border-line">
      <Container className="py-20 md:py-28">
        <SectionHeading
          index="04"
          label="Achievements"
          title="Selected recognition."
          description="Competitive programming and web development, from city level to national competitions."
          note="2022 — 2026"
        />

        <Reveal>
          <div className="grid gap-x-12 border-t border-line md:grid-cols-2">
            {columns.map((column, columnIndex) => (
              <ul key={columnIndex}>
                {column.map((item) => (
                  <li
                    key={`${item.year}-${item.competition}-${item.result}`}
                    className="flex gap-4 border-b border-line py-4"
                  >
                    <span className="w-10 shrink-0 pt-0.5 font-mono text-[11px] text-ink-muted">
                      {item.year}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {item.result}
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-ink-muted">
                        {item.competition}
                        {item.organizer ? (
                          <span className="text-ink-muted">
                            {" "}
                            · {item.organizer}
                          </span>
                        ) : null}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
