import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-night-line bg-night text-night-text"
    >
      <Container className="py-20 md:py-28">
        <SectionHeading
          dark
          index="05"
          label="Contact"
          title="Have a project or engineering opportunity in mind?"
          description="For internships, backend roles, or infrastructure work, email is the fastest way to reach me."
          note="Open to opportunities"
        />

        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-8">
            <a
              href={profile.links.email}
              className="group inline-flex items-start gap-3 text-[clamp(1.4rem,3.2vw,2.4rem)] leading-tight tracking-[-0.02em] text-night-text"
            >
              <span className="break-words underline decoration-night-line decoration-1 underline-offset-[6px] transition-colors group-hover:decoration-night-text">
                {profile.email}
              </span>
              <ArrowUpRight className="mt-1 size-5 shrink-0 text-night-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:size-6" />
            </a>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-night-muted">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-night-text"
              >
                <BrandIcon name="github" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-night-text"
              >
                <BrandIcon name="linkedin" />
                LinkedIn
              </a>
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-night-text"
              >
                <ArrowDownToLine className="size-4" />
                Download CV
              </a>
            </div>
          </div>

          <div className="md:col-span-4 md:border-l md:border-night-line md:pl-8">
            <dl className="space-y-5 font-mono text-[11px] uppercase tracking-[0.16em]">
              <div>
                <dt className="text-night-muted/70">Location</dt>
                <dd className="mt-1 normal-case tracking-normal text-night-text">
                  North Jakarta, Indonesia
                </dd>
              </div>
              <div>
                <dt className="text-night-muted/70">Status</dt>
                <dd className="mt-1 normal-case tracking-normal text-night-text">
                  Building &amp; open to work
                </dd>
              </div>
              <div>
                <dt className="text-night-muted/70">Focus</dt>
                <dd className="mt-1 normal-case tracking-normal text-night-text">
                  Backend · Infrastructure
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
