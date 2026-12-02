"use client";

import Link from "next/link";
import { useState } from "react";

// Precision SVG Monogram
function RegalMonogramSymbol({ size = 56, color = "#B49A68" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="100 95 560 580"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g fill={color} stroke={color} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
        <path d="M168 163H322V345L168 467Z" />
        <path d="M168 495L322 380V606H168Z" />
        <path d="M347 163H430C520 163 580 215 580 298H347Z" />
        <path d="M347 322H582C582 400 548 462 492 488L347 388Z" />
        <path d="M347 402L475 505H347Z" />
        <path d="M347 527H495L592 606H347Z" />
      </g>
    </svg>
  );
}

export default function BrandFoundationPage() {
  const [copiedToken, setCopiedToken] = useState(null);
  const [leftDockHovered, setLeftDockHovered] = useState(false);
  const [rightDockHovered, setRightDockHovered] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text);
    setCopiedToken(text);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const COLOR_TOKENS = [
    {
      name: "Sovereign Forest",
      hex: "#172C26",
      role: "Primary Canvas",
      usage: "Deep background atmosphere, authority cards, and foundational grounding",
      pantone: "PMS 5535 C",
    },
    {
      name: "Imperial Brass",
      hex: "#B49A68",
      role: "Primary Accent & Monogram",
      usage: "Regal 'R' symbol, primary interactive CTA buttons, and luxury borders",
      pantone: "PMS 465 C",
    },
    {
      name: "Champagne Glow",
      hex: "#E1C58E",
      role: "Highlight & Emphasis",
      usage: "Editorial title highlights, active states, and glowing micro-indicators",
      pantone: "PMS 468 C",
    },
    {
      name: "Warm Ivory",
      hex: "#F2EEE5",
      role: "High-Contrast Typography",
      usage: "H1 headlines, primary body prose, and high-readability text",
      pantone: "PMS 7527 C",
    },
    {
      name: "Obsidian Emerald",
      hex: "#0D1B17",
      role: "Card Shell & Elevation",
      usage: "Double-bezel outer frames, fixed navbar backdrop, and dialog modals",
      pantone: "PMS 553 C",
    },
    {
      name: "Muted Sage",
      hex: "#9AA99A",
      role: "Secondary Metadata",
      usage: "Eyebrow subtitles, timestamp badges, and quiet captions",
      pantone: "PMS 5625 C",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0d1b17] text-[#f2eee5] font-sans antialiased selection:bg-[#b49a68] selection:text-[#172c26]">
      {/* Sticky Header Nav */}
      <header className="sticky top-0 z-50 bg-[#0d1b17e6] border-b border-white/10 backdrop-blur-xl px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-[#e1c58e] hover:text-white font-medium text-xs flex items-center gap-1.5 transition"
            >
              <span>←</span>
              <span>Back to Prototype</span>
            </Link>
            <span className="text-white/20">|</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#b49a6820] border border-[#b49a6860] text-[#e1c58e] font-semibold text-[10px] uppercase tracking-wider">
              REGAL Group Brand System
            </span>
            <span className="text-xs text-white/70 hidden sm:inline">
              Foundation &amp; Design Language
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="px-3 py-1 rounded-full border border-white/20 text-white hover:bg-white/10 transition text-xs font-medium"
            >
              Main Prototype (Page 1)
            </Link>
            <Link
              href="/idea-1"
              className="px-3 py-1 rounded-full bg-[#b49a68] text-[#172c26] hover:bg-[#c5ad7b] transition text-xs font-bold"
            >
              Alternative Landing (Idea 1) →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-20">
        {/* Hero Banner */}
        <section className="text-center max-w-3xl mx-auto space-y-4 pt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#b49a6818] border border-[#b49a6850] text-[#e1c58e] text-xs uppercase tracking-widest font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e1c58e] animate-pulse" />
            <span>Official Brand Foundation • Phase 1 Milestone</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#f2eee5] tracking-tight leading-tight">
            The Sovereign Standard for Indian Land Governance
          </h1>

          <p className="text-base sm:text-lg text-[#f2eee5b8] font-light leading-relaxed">
            A comprehensive design manual establishing REGAL Group as the master institutional entity, the Regal &ldquo;R&rdquo; as the hallmark of legal immunity, and Regal Land Clinic (RLC) as the operating advisory practice.
          </p>
        </section>

        {/* Master Brand Architecture Hierarchy */}
        <section className="space-y-8">
          <div className="border-b border-white/10 pb-4 flex items-end justify-between flex-wrap gap-2">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#b49a68]">
                Module 01
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#f2eee5] mt-1">
                Brand Architecture Hierarchy
              </h2>
            </div>
            <span className="text-xs text-white/50">Three-Tier Institutional Model</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Master Brand */}
            <div className="p-7 rounded-3xl border border-white/10 bg-[#12221e] flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="space-y-4">
                <span className="inline-block text-[11px] font-bold text-[#b49a68] uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#b49a6815] border border-[#b49a6840]">
                  Tier 01 • Master Holding Brand
                </span>
                <h3 className="font-serif text-2xl text-white">REGAL Group</h3>
                <p className="text-xs text-[#f2eee5a8] leading-relaxed">
                  The sovereign parent holding company. Represents 30 years of generational trust, cross-vertical capital assurance, and bedrock authority across Nashik and Thane, Maharashtra.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs text-[#e1c58e] font-mono">
                Scope: Corporate Governance &amp; Capital
              </div>
            </div>

            {/* Primary Brand Symbol */}
            <div className="p-7 rounded-3xl border border-[#b49a6850] bg-gradient-to-b from-[#172c26] to-[#0f1d19] flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden">
              <div className="space-y-4">
                <span className="inline-block text-[11px] font-bold text-[#e1c58e] uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#b49a6825] border border-[#b49a6860]">
                  Tier 02 • Sovereign Symbol
                </span>
                <div className="flex items-center gap-4">
                  <RegalMonogramSymbol size={48} color="#E1C58E" />
                  <div>
                    <h3 className="font-serif text-2xl text-white">Regal &ldquo;R&rdquo; Monogram</h3>
                    <span className="text-[11px] text-[#b49a68]">Architectural Shield Crest</span>
                  </div>
                </div>
                <p className="text-xs text-[#f2eee5c0] leading-relaxed">
                  Architectural serif crest with hexagonal perimeter fortification and sovereign notch. Serves as the official legal stamp and mark of indisputable title immunity.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs text-[#e1c58e] font-mono">
                Scope: Statutory Seal &amp; Digital Monogram
              </div>
            </div>

            {/* Operating Practice */}
            <div className="p-7 rounded-3xl border border-white/10 bg-[#12221e] flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="space-y-4">
                <span className="inline-block text-[11px] font-bold text-[#b49a68] uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#b49a6815] border border-[#b49a6840]">
                  Tier 03 • Operating Identity
                </span>
                <h3 className="font-serif text-2xl text-white">Regal Land Clinic (RLC)</h3>
                <p className="text-xs text-[#f2eee5a8] leading-relaxed">
                  The clinical advisory practice executing forensic due diligence, fast-track regulatory clearances, strategic aggregation, and master planning for institutional capital.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 text-xs text-[#e1c58e] font-mono">
                Scope: Client Services &amp; Single Window
              </div>
            </div>
          </div>
        </section>

        {/* Calibrated Color Token Architecture */}
        <section className="space-y-8">
          <div className="border-b border-white/10 pb-4 flex items-end justify-between flex-wrap gap-2">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#b49a68]">
                Module 02
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#f2eee5] mt-1">
                Calibrated Color Tokens
              </h2>
            </div>
            <span className="text-xs text-white/50">WCAG AAA Contrast Validated</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLOR_TOKENS.map((token) => (
              <div
                key={token.hex}
                className="p-5 rounded-2xl border border-white/10 bg-[#12221e] space-y-4 hover:border-white/25 transition-all group"
              >
                <div
                  className="h-28 rounded-xl border border-white/15 flex items-end justify-between p-3.5 shadow-inner transition-transform group-hover:scale-[1.01]"
                  style={{ backgroundColor: token.hex }}
                >
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-black/40 text-white backdrop-blur-sm">
                    {token.pantone}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(token.hex)}
                    className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-black/50 text-[#e1c58e] hover:bg-black/70 transition"
                  >
                    {copiedToken === token.hex ? "Copied!" : token.hex}
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-white text-base">{token.name}</h4>
                    <span className="text-[11px] font-medium text-[#b49a68] uppercase tracking-wider">
                      {token.role}
                    </span>
                  </div>
                  <p className="text-xs text-[#f2eee580] leading-relaxed pt-1">
                    {token.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typographic System & Hierarchy */}
        <section className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs uppercase font-bold tracking-widest text-[#b49a68]">
              Module 03
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#f2eee5] mt-1">
              Typographic Hierarchy &amp; Pairing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Display Font */}
            <div className="p-7 rounded-3xl border border-white/10 bg-[#12221e] space-y-4">
              <span className="text-xs font-mono font-bold text-[#b49a68] uppercase tracking-wider">
                Display &amp; Headline Face: DM Serif Display
              </span>
              <div className="text-4xl sm:text-5xl font-serif text-white leading-tight">
                Sovereign Authority Over Complex Land.
              </div>
              <p className="text-xs text-[#f2eee590] leading-relaxed">
                Used for all primary headings, stat figures, and editorial statements. Its sharp architectural brackets convey institutional pedigree, legal gravity, and heritage.
              </p>
            </div>

            {/* Sans Font */}
            <div className="p-7 rounded-3xl border border-white/10 bg-[#12221e] space-y-4">
              <span className="text-xs font-mono font-bold text-[#b49a68] uppercase tracking-wider">
                Interface &amp; Body Face: DM Sans / Inter
              </span>
              <div className="text-lg font-sans text-[#f2eee5] leading-relaxed">
                Regal Land Clinic simplifies high-stakes land acquisition, statutory regulatory clearances, and master planning with absolute transparency.
              </div>
              <p className="text-xs text-[#f2eee590] leading-relaxed">
                Clean geometric grotesk designed for dense data readability, technical due diligence matrices, tabular metrics, and smooth cross-device legibility.
              </p>
            </div>
          </div>
        </section>

        {/* 4 Clinical Disciplines Matrix */}
        <section className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs uppercase font-bold tracking-widest text-[#b49a68]">
              Module 04
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#f2eee5] mt-1">
              Clinical Capability Architecture
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                code: "DISCIPLINE 01",
                title: "Forensic Due Diligence",
                desc: "30-year archival revenue tracing, encumbrance auditing, and litigation immunity before capital commitment.",
              },
              {
                code: "DISCIPLINE 02",
                title: "Fast-Track Clearances",
                desc: "Direct navigation of master-plan zoning conversions, environmental NOCs, MahaRERA compliance, and statutory approvals.",
              },
              {
                code: "DISCIPLINE 03",
                title: "Strategic Aggregation",
                desc: "Over 500+ contiguous acres consolidated into institutional corridors for logistics, manufacturing, and townships.",
              },
              {
                code: "DISCIPLINE 04",
                title: "Yield Master-Planning",
                desc: "Highest-and-best-use (HBU) valuation modeling and FAR optimization to monetize sovereign land assets.",
              },
            ].map((d) => (
              <div
                key={d.code}
                className="p-6 rounded-2xl border border-white/10 bg-[#12221e] space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[10px] font-mono font-bold text-[#b49a68] tracking-widest">
                    {d.code}
                  </div>
                  <h4 className="font-serif text-lg text-white mt-1">{d.title}</h4>
                  <p className="text-xs text-[#f2eee590] leading-relaxed mt-2">{d.desc}</p>
                </div>
                <div className="pt-4 border-t border-white/10 text-[11px] text-[#e1c58e] font-medium flex items-center justify-between">
                  <span>Standard Protocol</span>
                  <span>✓</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* =========================================================================
          FLOATING WIDGET 1 (BOTTOM-LEFT): STACKED PRELOADER RELOADERS (1, 2)
          Idle state: ONLY the circular number bubbles (1, 2) are visible!
          Hover state: Spreads out smoothly to reveal full titles & details!
          ========================================================================= */}
      <div
        className="fixed bottom-6 left-6 z-40"
        onMouseEnter={() => setLeftDockHovered(true)}
      >
        {!leftDockHovered ? (
          /* IDLE COMPACT STATE: ONLY CIRCULAR NUMBER BUBBLES */
          <div className="flex flex-col gap-2 p-1.5 rounded-full bg-[#0a1512]/90 backdrop-blur-xl border border-white/15 shadow-2xl transition-all duration-300">
            {[
              { id: 1, label: "1", title: "01 • Sovereign Crest" },
              { id: 2, label: "2", title: "02 • Core Disciplines" },
            ].map((m) => (
              <Link
                key={m.id}
                href={`/idea-1?preloader=${m.id}`}
                className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-black/50 text-[#e1c58e] hover:bg-white/20 hover:text-white transition-all"
                aria-label={`Launch Preloader ${m.id}`}
                title={m.title}
              >
                {m.label}
              </Link>
            ))}
          </div>
        ) : (
          /* EXPANDED HOVER STATE: SPREADS OUT WITH FULL TITLES */
          <div
            onMouseLeave={() => setLeftDockHovered(false)}
            className="flex flex-col gap-3 p-4 rounded-3xl bg-[#0d1b17]/95 backdrop-blur-2xl border border-[#b49a68]/40 shadow-[0_24px_60px_rgba(0,0,0,0.85)] min-w-[280px] max-w-xs transition-all duration-300 animate-in fade-in zoom-in-95"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#e1c58e]">
                Launch Preloader:
              </span>
              <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-black/40 text-white/50">
                Select 1 of 2
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {[
                { id: 1, name: "01 • Sovereign Crest", subtitle: "Crest Monogram Film & Title Immunity" },
                { id: 2, name: "02 • Land Disciplines", subtitle: "Land — Advisory • Approvals • Planning" },
              ].map((m) => (
                <Link
                  key={m.id}
                  href={`/idea-1?preloader=${m.id}`}
                  className="flex items-center gap-3 p-2.5 rounded-2xl text-xs transition-all text-left text-white/80 hover:text-white hover:bg-white/10"
                >
                  <span className="w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 bg-black/50 text-[#e1c58e]">
                    {m.id}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="truncate font-semibold">{m.name}</span>
                    <span className="text-[10px] truncate text-[#e1c58e]/80">
                      {m.subtitle}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          FLOATING WIDGET 2 (BOTTOM-RIGHT): NAVIGATION DOCK (IDEAS & UI)
          Idle state: ONLY the circular destination bubbles (1, UI, ⌂) are visible!
          Hover state: Spreads out smoothly to reveal full routes and status badges!
          ========================================================================= */}
      <div
        className="fixed bottom-6 right-6 z-40"
        onMouseEnter={() => setRightDockHovered(true)}
      >
        {!rightDockHovered ? (
          /* IDLE COMPACT STATE: ONLY CIRCULAR DESTINATION BUBBLES */
          <div className="flex flex-col gap-2 p-1.5 rounded-full bg-[#0a1512]/90 backdrop-blur-xl border border-white/15 shadow-2xl transition-all duration-300">
            <Link
              href="/idea-1"
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-black/50 text-[#e1c58e] hover:bg-white/20 hover:text-white transition-all"
              aria-label="Idea 1 (Prototype)"
              title="Idea 1 (Prototype)"
            >
              1
            </Link>
            <Link
              href="/idea-2"
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-black/50 text-[#e1c58e] hover:bg-white/20 hover:text-white transition-all"
              aria-label="Idea 2 (Atelier)"
              title="Idea 2 (Atelier)"
            >
              2
            </Link>
            <Link
              href="/idea-3"
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-black/50 text-[#e1c58e] hover:bg-white/20 hover:text-white transition-all"
              aria-label="Idea 3 (Editorial)"
              title="Idea 3 (Editorial)"
            >
              3
            </Link>
            <Link
              href="/idea-4"
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-black/50 text-[#e1c58e] hover:bg-white/20 hover:text-white transition-all"
              aria-label="Idea 4 (Broadsheet)"
              title="Idea 4 (Broadsheet)"
            >
              4
            </Link>
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-[11px] font-bold bg-[#b49a68] text-[#172c26] shadow-[0_0_14px_rgba(180,154,104,0.6)] cursor-default"
              aria-label="Brand UI Manual"
              title="Brand UI Manual (Active)"
            >
              UI
            </span>
            <Link
              href="/"
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm font-bold bg-black/50 text-[#e1c58e] hover:bg-white/20 hover:text-white transition-all"
              aria-label="Home Gateway"
              title="Home Gateway"
            >
              ⌂
            </Link>
          </div>
        ) : (
          /* EXPANDED HOVER STATE: SPREADS OUT WITH FULL TITLES */
          <div
            onMouseLeave={() => setRightDockHovered(false)}
            className="flex flex-col gap-2.5 p-4 rounded-3xl bg-[#0d1b17]/95 backdrop-blur-2xl border border-[#b49a68]/40 shadow-[0_24px_60px_rgba(0,0,0,0.85)] min-w-[220px] transition-all duration-300 animate-in fade-in zoom-in-95"
          >
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#e1c58e] border-b border-white/10 pb-2">
              Explore Directions:
            </span>
            <div className="flex flex-col gap-1.5">
              <Link
                href="/idea-1"
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition"
              >
                <span>Idea 1 (Prototype)</span>
                <span className="text-[10px] text-[#e1c58e] font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded">LIVE</span>
              </Link>
              <Link
                href="/idea-2"
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition"
              >
                <span>Idea 2 (Atelier)</span>
                <span className="text-[10px] text-[#e1c58e] font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded">LIVE</span>
              </Link>
              <Link
                href="/idea-3"
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition"
              >
                <span>Idea 3 (Editorial)</span>
                <span className="text-[10px] text-[#e1c58e] font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded">LIVE</span>
              </Link>
              <Link
                href="/idea-4"
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition"
              >
                <span>Idea 4 (Broadsheet)</span>
                <span className="text-[10px] text-[#e1c58e] font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded">NEW</span>
              </Link>
              <div
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium bg-[#b49a68] text-[#172c26] font-bold shadow-md"
              >
                <span>Brand UI Manual</span>
                <span className="text-[10px] font-mono uppercase bg-[#172c26] text-[#e1c58e] px-1.5 py-0.5 rounded">ACTIVE</span>
              </div>
              <Link
                href="/"
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition"
              >
                <span>Home Gateway</span>
                <span className="text-[10px] text-white/50 font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded">HUB</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}