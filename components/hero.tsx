"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { LetsTalkButton } from "./navbar";

/* ── Floating tech-pill data ─────────────────────────── */
const PILLS = [
  { label: "Website Built",    icon: "🌐", delay: "0s",    pos: "top-[18%] left-[6%]" },
  { label: "Chatbot Live",     icon: "🤖", delay: "0.4s",  pos: "top-[12%] right-[8%]" },
  { label: "24/7 Automation",  icon: "⚡", delay: "0.8s",  pos: "bottom-[28%] left-[4%]" },
  { label: "Leads Captured",   icon: "📈", delay: "1.2s",  pos: "bottom-[20%] right-[6%]" },
];

/* ── Stat badges ─────────────────────────────────────── */
const STATS = [
  { value: "50+",  label: "Clients" },
  { value: "5 days", label: "Delivery" },
  { value: "100%", label: "Satisfaction" },
];

export function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);

  /* Parallax glow follows mouse */
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!glowRef.current) return;
      const x = (e.clientX / window.innerWidth  - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      glowRef.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section
      className="relative flex flex-col items-center justify-center overflow-hidden"
      style={{
        minHeight: "100vh",
        paddingTop: "calc(var(--nav-height) + 80px)",
        paddingBottom: 100,
        paddingInline: "clamp(1.25rem, 5vw, 2.5rem)",
      }}
      aria-labelledby="hero-heading"
    >
      {/* ── Background grid ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, black 0%, transparent 75%)",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, black 0%, transparent 75%)",
        }}
      />

      {/* ── Parallax glow orb ── */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          top: "38%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 700,
          height: 500,
          background:
            "radial-gradient(ellipse, rgba(99,102,241,0.18) 0%, rgba(158,100,46,0.08) 50%, transparent 70%)",
          transition: "transform 0.15s ease-out",
          willChange: "transform",
        }}
      />

      {/* ── Floating pills (desktop) ── */}
      {PILLS.map((p) => (
        <FloatingPill key={p.label} {...p} />
      ))}

      {/* ── Main content ── */}
      <div
        className="relative z-10 flex flex-col items-center text-center"
        style={{ maxWidth: 780 }}
      >
        {/* Badge */}
        <span
          className="inline-flex items-center gap-2 mb-6"
          style={{
            padding: "6px 16px",
            background: "rgba(99,102,241,0.1)",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: 9999,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#818cf8",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#818cf8",
              animation: "pulse-dot 2s ease-in-out infinite",
            }}
          />
          Affordable AI for Small Businesses
        </span>

        {/* Headline */}
        <h1
          id="hero-heading"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.08,
            color: "var(--color-text-white)",
            marginBottom: "1.5rem",
          }}
        >
          Your business,
          <br />
          <span className="text-gradient">powered by AI.</span>
        </h1>

        {/* Sub-headline */}
        <p
          style={{
            fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
            color: "var(--color-text-secondary)",
            lineHeight: 1.7,
            maxWidth: 560,
            marginBottom: "2.5rem",
          }}
        >
          We build your website, add an AI chatbot, and automate your operations —
          all at a price that actually makes sense for small businesses.
        </p>

        {/* CTA row */}
        <div
          className="flex flex-wrap items-center justify-center"
          style={{ gap: 16, marginBottom: "3.5rem" }}
        >
          <LetsTalkButton href="/contact" />

          <Link
            href="/#services"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 22px",
              borderRadius: 7,
              border: "1px solid rgba(255,255,255,0.1)",
              fontSize: "0.875rem",
              color: "var(--color-text-secondary)",
              background: "rgba(255,255,255,0.04)",
              transition: "all 280ms ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.2)";
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-primary)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-secondary)";
            }}
          >
            See our services
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>

        {/* Stat row */}
        <div
          className="flex items-center justify-center flex-wrap"
          style={{ gap: 0 }}
        >
          {STATS.map((s, i) => (
            <span key={s.label} className="flex items-center">
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "0 24px",
                }}
              >
                <strong
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--color-text-white)",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {s.value}
                </strong>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--color-text-muted)",
                    marginTop: 2,
                  }}
                >
                  {s.label}
                </span>
              </span>
              {i < STATS.length - 1 && (
                <span
                  style={{
                    width: 1,
                    height: 32,
                    background: "rgba(255,255,255,0.1)",
                    flexShrink: 0,
                  }}
                />
              )}
            </span>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2"
        style={{ transform: "translateX(-50%)", animation: "float 2.5s ease-in-out infinite" }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2">
          <path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
}

/* ── Floating pill chip ─────────────────────────────── */
function FloatingPill({
  icon,
  label,
  delay,
  pos,
}: {
  icon: string;
  label: string;
  delay: string;
  pos: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute hidden lg:flex items-center gap-2 pointer-events-none ${pos}`}
      style={{
        padding: "7px 14px",
        background: "rgba(23,23,23,0.9)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 9999,
        fontSize: 12,
        fontWeight: 500,
        color: "var(--color-text-secondary)",
        backdropFilter: "blur(12px)",
        animation: `float 4s ease-in-out ${delay} infinite`,
        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
      }}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </div>
  );
}
