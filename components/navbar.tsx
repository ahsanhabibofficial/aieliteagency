"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Services",    href: "/#services" },
  { label: "How It Works",href: "/#how-it-works" },
  { label: "Pricing",     href: "/#pricing" },
  { label: "Results",     href: "/#testimonials" },
  { label: "FAQ",         href: "/#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Sticky outer wrapper ── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
        style={{ pointerEvents: "none" }}
      >
        {/* ── Pill nav container — border-radius: 40px, off-white border ── */}
        <nav
          aria-label="Main navigation"
          style={{
            pointerEvents: "all",
            borderRadius: "40px",
            border: "1px solid rgba(255,255,255,0.12)",
            background: scrolled
              ? "rgba(5,5,5,0.92)"
              : "rgba(5,5,5,0.75)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            transition: "background 280ms ease, box-shadow 280ms ease",
            boxShadow: scrolled
              ? "0 8px 40px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.06) inset"
              : "none",
            maxWidth: "1100px",
            width: "100%",
          }}
        >
          <div
            className="flex items-center justify-between"
            style={{ padding: "13px 32px" }}
          >
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 font-bold text-base"
              style={{ color: "var(--color-text-white)" }}
              aria-label="AI Elite Agency home"
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  background: "var(--gradient-primary)",
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  flexShrink: 0,
                }}
              >
                ⚡
              </span>
              <span>
                AI Elite{" "}
                <span className="text-gradient">Agency</span>
              </span>
            </Link>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center" style={{ gap: 18 }}>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 15,
                      fontWeight: 400,
                      color: "var(--color-text-secondary)",
                      transition: "color 0.3s cubic-bezier(0.44,0,0.56,1)",
                    }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-text-white)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-text-secondary)")
                    }
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* CTA — Let's Talk */}
            <div className="hidden md:flex">
              <LetsTalkButton href="/contact" />
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex items-center justify-center"
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: "rgba(255,255,255,0.06)",
                color: "var(--color-text-primary)",
              }}
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile drawer ── */}
      {open && (
        <div
          className="fixed inset-0 z-40 flex flex-col md:hidden"
          style={{
            background: "rgba(5,5,5,0.97)",
            paddingTop: "calc(72px + 1.5rem)",
            paddingInline: "1.5rem",
            paddingBottom: "2rem",
          }}
        >
          <ul className="flex flex-col gap-5 mb-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{
                    fontSize: 18,
                    fontWeight: 500,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <LetsTalkButton href="/contact" onClick={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}

/* ── Let's Talk Button Component ─────────────────────────── */
export function LetsTalkButton({
  href,
  onClick,
}: {
  href: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} onClick={onClick} className="btn-border-spin">
      <span className="btn-fill" />
      <span className="btn-label">
        Let&apos;s Talk
        {/* Icon flip container */}
        <span className="btn-icon-wrap" aria-hidden="true">
          <svg
            className="btn-icon-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
          <svg
            className="btn-icon-2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
