"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function HomeGateway() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(2);
  const [autoRedirect, setAutoRedirect] = useState(true);
  const [leftDockHovered, setLeftDockHovered] = useState(false);
  const [rightDockHovered, setRightDockHovered] = useState(false);

  // Auto-redirect timer to Idea 1 (Configurable default)
  useEffect(() => {
    if (!autoRedirect) return;

    if (countdown <= 0) {
      router.push("/idea-1");
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, autoRedirect, router]);

  return (
    <div className="min-h-screen bg-[#0a1411] text-[#f2eee5] font-sans antialiased selection:bg-[#b49a68] selection:text-[#172c26] flex flex-col justify-between p-6 sm:p-12 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full blur-[150px] opacity-20"
        style={{
          background: "radial-gradient(circle, #b49a68 0%, #172c26 60%, transparent 80%)",
        }}
      />

      {/* Top Header */}
      <header className="relative z-10 flex items-center justify-between border-b border-white/10 pb-6 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <span className="font-serif text-xl sm:text-2xl text-[#f2eee5] tracking-tight">
            Regal Land Clinic
          </span>
          <span className="text-white/20">|</span>
          <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-[#b49a6818] border border-[#b49a6845] text-[#e1c58e]">
            Executive Gateway &amp; Router
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          {autoRedirect ? (
            <div className="flex items-center gap-2 text-white/60">
              <span className="w-2 h-2 rounded-full bg-[#00e599] animate-pulse" />
              <span>Redirecting to Idea 1 in {countdown}s...</span>
              <button
                type="button"
                onClick={() => setAutoRedirect(false)}
                className="underline hover:text-white ml-1 text-[11px]"
              >
                Pause
              </button>
            </div>
          ) : (
            <span className="text-white/40 text-[11px]">Auto-redirect paused</span>
          )}
        </div>
      </header>

      {/* Center Gateway Selector */}
      <main className="relative z-10 max-w-5xl mx-auto w-full my-auto py-12 space-y-10">
        <div className="space-y-3 text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-widest text-[#b49a68]">
            REGAL Group Digital Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Select Brand Experience
          </h1>
          <p className="text-sm text-[#f2eee5]/70 leading-relaxed">
            Direct routing to the primary prototype experience, the official brand foundation design system, or future direction modules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {/* Card 1: Idea 1 (The Sovereign Authority) */}
          <Link
            href="/idea-1"
            className="group p-8 rounded-3xl border border-[#b49a6860] bg-gradient-to-b from-[#172c26] to-[#0f1d19] hover:border-[#b49a68] transition-all shadow-xl flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-[#b49a6825] text-[#e1c58e] border border-[#b49a6860]">
                  Primary Approved
                </span>
                <span className="text-xs text-[#00e599] font-mono">LIVE PROTOTYPE</span>
              </div>
              <h2 className="text-2xl font-serif text-white group-hover:text-[#e1c58e] transition-colors">
                Idea 1: Sovereign Authority
              </h2>
              <p className="text-xs text-[#f2eee5]/80 leading-relaxed">
                The flagship interactive prototype featuring high-craft aerial video backgrounds, minimal typography, ReactBits spotlight cards, dynamic acreage simulator, and the 5-step sovereign protocol.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#e1c58e] font-bold">
              <span>Launch Experience</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          {/* Card 2: Brand UI Manual (/ui) */}
          <Link
            href="/ui"
            className="group p-8 rounded-3xl border border-white/15 bg-[#12221e]/80 hover:border-white/35 transition-all shadow-xl flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-white/10 text-white/80 border border-white/20">
                  Brand System
                </span>
                <span className="text-xs text-[#e1c58e] font-mono">SPECIFICATION</span>
              </div>
              <h2 className="text-2xl font-serif text-white group-hover:text-[#e1c58e] transition-colors">
                Brand Foundation &amp; UI Manual
              </h2>
              <p className="text-xs text-[#f2eee5]/80 leading-relaxed">
                The three-tier brand architecture (REGAL Group master brand, Regal &ldquo;R&rdquo; monogram crest, Regal Land Clinic), calibrated color tokens, typography scales, and clinical capability specs.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/80 font-bold">
              <span>View Design Manual</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          {/* Card 3: Future Direction Slot (Idea-N) */}
          <div className="p-8 rounded-3xl border border-white/10 bg-[#0d1815]/50 flex flex-col justify-between space-y-6 opacity-75">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-white/5 text-white/50 border border-white/10">
                  Extensible Slot
                </span>
                <span className="text-xs text-white/40 font-mono">PHASE 2</span>
              </div>
              <h2 className="text-2xl font-serif text-white/70">
                Future Ideas &amp; Verticals
              </h2>
              <p className="text-xs text-[#f2eee5]/50 leading-relaxed">
                Reserved modular architecture for expanding into future stakeholder-specific landing experiences, investor portal, and GIS cadastral database integrations.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40 font-mono">
              <span>Modular Architecture Ready</span>
              <span>+</span>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Floating Controls */}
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
            <Link
              href="/ui"
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-[11px] font-bold bg-black/50 text-[#e1c58e] hover:bg-white/20 hover:text-white transition-all"
              aria-label="Brand UI Manual"
              title="Brand UI Manual"
            >
              UI
            </Link>
            <span
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm font-bold bg-[#b49a68] text-[#172c26] shadow-[0_0_14px_rgba(180,154,104,0.6)] cursor-default"
              aria-label="Home Gateway"
              title="Home Gateway (Active)"
            >
              ⌂
            </span>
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
              <Link
                href="/ui"
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition"
              >
                <span>Brand UI Manual</span>
                <span className="text-[10px] text-[#e1c58e] font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded">SPEC</span>
              </Link>
              <div
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium bg-[#b49a68] text-[#172c26] font-bold shadow-md"
              >
                <span>Home Gateway</span>
                <span className="text-[10px] font-mono uppercase bg-[#172c26] text-[#e1c58e] px-1.5 py-0.5 rounded">ACTIVE</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}