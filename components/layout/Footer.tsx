import { Container } from "@/components/ui/Container";
import { LocalTime } from "@/components/ui/LocalTime";

export function Footer() {
  return (
    <footer className="border-t border-night-line bg-night text-night-muted">
      <Container className="flex flex-col gap-3 py-7 font-mono text-[10px] uppercase tracking-[0.16em] md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Putra Setyonugroho</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span>North Jakarta, ID</span>
          <span className="hidden text-night-line sm:inline" aria-hidden="true">
            /
          </span>
          <LocalTime />
          <span className="hidden text-night-line sm:inline" aria-hidden="true">
            /
          </span>
          <a
            href="#top"
            className="transition-colors hover:text-night-text"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
