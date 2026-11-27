import Image from "next/image";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import face from "@/app/face.webp";
import { Container } from "@/components/ui/Container";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <div id="top">
      <Container className="pb-16 pt-14 md:pb-24 md:pt-24">
        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 lg:col-span-8">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Software Engineering Student
              </span>
            </div>

            <h1 className="mt-7 text-[clamp(2.4rem,5.2vw,4.2rem)] font-medium leading-[1.03] tracking-[-0.045em]">
              {profile.headline.map((line, index) => (
                <span
                  key={line}
                  className={
                    profile.headline.length > 1 &&
                    index === profile.headline.length - 1
                      ? "block text-ink-muted"
                      : "block"
                  }
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted">
              {profile.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-ink/85"
              >
                View projects
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.cv}
                download
                className="group inline-flex items-center gap-2 border border-line px-5 py-3 text-sm text-ink transition-colors hover:border-ink"
              >
                Download CV
                <ArrowDownToLine className="size-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-ink-muted">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-ink"
              >
                <BrandIcon name="github" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-ink"
              >
                <BrandIcon name="linkedin" />
                LinkedIn
              </a>
              <span
                className="hidden h-3 w-px bg-line sm:block"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                North Jakarta, Indonesia
              </span>
            </div>
          </div>

          <div className="order-first md:order-none md:col-span-5 md:self-stretch lg:col-span-4">
            <figure className="w-full">
              <div className="relative aspect-square overflow-hidden bg-paper">
                <Image
                  src={face}
                  alt="Portrait of Putra Setyonugroho"
                  fill
                  priority
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 280px, 100vw"
                  className="object-cover object-center mix-blend-multiply"
                />
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </div>
  );
}
