"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, Menu, Mail, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { useActiveSection } from "@/hooks/useActiveSection";
import { contactLink, navLinks, profile } from "@/lib/content";
import { cn } from "@/lib/utils";

const SECTION_IDS = [
  "experience",
  "projects",
  "stack",
  "achievements",
  "contact",
];

const allLinks = [...navLinks, contactLink];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const button = buttonRef.current;
    const container = menuRef.current;
    if (!container) return;

    const focusable = Array.from(
      container.querySelectorAll<HTMLAnchorElement>("a[href]"),
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const activeElement = document.activeElement;

      if (
        event.shiftKey &&
        (activeElement === first || activeElement === container)
      ) {
        event.preventDefault();
        last?.focus();
      } else if (
        !event.shiftKey &&
        (activeElement === last || activeElement === container)
      ) {
        event.preventDefault();
        first?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    container.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      button?.focus();
    };
  }, [open]);

  const handleMobileNavigate = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setOpen(false);
    window.history.replaceState(null, "", href);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.setTimeout(() => {
      document.getElementById(href.slice(1))?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }, 20);
  };

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-paper/90 backdrop-blur-sm transition-colors",
          scrolled || open ? "border-line" : "border-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 font-mono text-[13px] text-ink transition-opacity hover:opacity-60"
            aria-label="Putra Setyonugroho — back to top"
          >
            <span className="tracking-tight">PUTRASETYO</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative py-1 text-[13px] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-ink after:transition-transform hover:text-ink hover:after:scale-x-100",
                    isActive
                      ? "text-ink after:scale-x-100"
                      : "text-ink-muted after:scale-x-0",
                  )}
                >
                  {link.label}
                </a>
              );
            })}

            <a
              href={contactLink.href}
              aria-current={active === "contact" ? "true" : undefined}
              className="group inline-flex items-center gap-1.5 border border-line px-3.5 py-2 text-[13px] text-ink transition-colors hover:border-ink"
            >
              {contactLink.label}
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </nav>

          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
            {open ? "Close" : "Menu"}
          </button>
        </Container>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        tabIndex={-1}
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-40 flex-col bg-paper outline-none md:hidden",
          open ? "flex" : "hidden",
        )}
      >
        <Container className="flex h-full flex-col justify-between overflow-y-auto py-8">
          <nav aria-label="Mobile" className="flex flex-col">
            {allLinks.map((link, index) => {
              const isActive = active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleMobileNavigate(event, link.href)}
                  aria-current={isActive ? "true" : undefined}
                  className="flex items-baseline justify-between border-b border-line py-4"
                >
                  <span
                    className={cn(
                      "text-2xl tracking-[-0.02em]",
                      isActive ? "text-ink" : "text-ink-muted",
                    )}
                  >
                    {link.label}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    0{index + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Reach me
            </p>
            <a
              href={profile.links.email}
              className="mt-3 inline-block text-sm text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
            >
              {profile.email}
            </a>
            <div className="mt-6 flex items-center gap-5 text-ink-muted">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-ink"
              >
                <BrandIcon name="github" /> GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-ink"
              >
                <BrandIcon name="linkedin" /> LinkedIn
              </a>
              <a
                href={profile.links.email}
                className="inline-flex items-center gap-2 text-[13px] transition-colors hover:text-ink"
              >
                <Mail className="size-4" /> Email
              </a>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
