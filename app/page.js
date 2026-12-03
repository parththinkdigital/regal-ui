"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Home,
  Layers,
  Palette,
  Play,
  Sparkles,
} from "lucide-react";

const WEBSITE_IDEAS = [
  {
    id: 1,
    href: "/idea-1",
    badge: "Idea 01",
    tag: "LIVE PROTOTYPE",
    title: "Sovereign Authority Portal",
    subtitle: "Immersive Aerial Video & Clinical HUD",
    summary:
      "Cinematic full-bleed aerial video portal featuring ReactBits spotlight capability cards, interactive acreage and risk simulator, and a 5-step sovereign protocol.",
    highlights: ["Aerial Video Canvas", "Acreage Simulator", "2 Preloader Modes"],
    featured: false,
  },
  {
    id: 2,
    href: "/idea-2",
    badge: "Idea 02",
    tag: "CLINIC ATELIER",
    title: "Diagnostic Land Atelier",
    subtitle: "Architectural Blueprints & Title Trace",
    summary:
      "Diagnostic parcel SVG diagrams contrasting blocked vs. cleared chains, 30-year sub-registrar title inspection, and single-window clearance tracks for Nashik and Thane.",
    highlights: ["Animated Parcel SVGs", "30-Yr Title Audit", "Sticky Services"],
    featured: false,
  },
  {
    id: 3,
    href: "/idea-3",
    badge: "Idea 03",
    tag: "EDITORIAL",
    title: "Editorial Corridor Suite",
    subtitle: "Fluid Docks & Bento Gallery",
    summary:
      "Editorial dual-column manifesto paired with pinned horizontal corridor plates, synchronized SVG deliverable diagrams, and morphing corner navigation docks.",
    highlights: ["Split Manifesto", "Corridor Plates", "Morphing Docks"],
    featured: false,
  },
  {
    id: 4,
    href: "/idea-4",
    badge: "Idea 04",
    tag: "FEATURED · LATEST",
    title: "Awwwards Monolith & Lab",
    subtitle: "Live Hero HUD, Animated SVGs & 4 Preloaders",
    summary:
      "Flagship dark forest editorial experience combining an interactive 4-tier hero cockpit, live SVG discipline diagrams, smooth accordion slices, and all 4 custom preloaders.",
    highlights: ["Interactive Hero UI", "Live Service SVGs", "4 Preloader Modes"],
    featured: false,
  },
  {
    id: 5,
    href: "/idea-5",
    badge: "Idea 05",
    tag: "ARCHITECTURAL DOSSIER",
    title: "Minimalist Land Workspace",
    subtitle: "Warm Bone Canvas, Instrument Serif & Live Audit Bento",
    summary:
      "Modern utilitarian document workspace built on warm #F7F6F3 stone with Instrument Serif headlines, interactive pre-escrow checklist bento, statutory NOC selector, and hairline accordions.",
    highlights: ["Instrument Serif + Geist", "Interactive Audit Sheet", "SVG Plot Unification"],
    featured: true,
    fullWidth: true,
  },
];

const WEBSITE_COLORS = [
  {
    name: "Sovereign Forest",
    hex: "#172C26",
    token: "--color-forest",
    pantone: "PMS 5535 C",
    role: "Signature Brand Green Canvas & Gate Base",
    textClass: "text-[#F5F1E8]",
    subClass: "text-[#C7D0C7]",
    chipBg: "bg-[#091410]/70 text-[#E1C58E] border-[#B49A68]/40",
  },
  {
    name: "Muted Sage",
    hex: "#9AA99A",
    token: "--color-sage",
    pantone: "PMS 5625 C",
    role: "Secondary Metadata, Labels & Axis Text",
    textClass: "text-[#172C26]",
    subClass: "text-[#172C26]/80",
    chipBg: "bg-[#172C26] text-[#F2EEE5] border-[#172C26]/20",
  },
  {
    name: "Obsidian Emerald",
    hex: "#0D1B17",
    token: "--color-obsidian",
    pantone: "PMS 553 C",
    role: "Elevated Card Shells, Navbars & Panels",
    textClass: "text-[#F5F1E8]",
    subClass: "text-[#C7D0C7]",
    chipBg: "bg-[#172C26] text-[#E1C58E] border-white/15",
  },
  {
    name: "Imperial Brass",
    hex: "#B49A68",
    token: "--color-brass",
    pantone: "PMS 465 C",
    role: "Primary CTA Fills, Active Pills & Rule Hairlines",
    textClass: "text-[#172C26]",
    subClass: "text-[#172C26]/80",
    chipBg: "bg-[#172C26] text-[#F2EEE5] border-[#172C26]/20",
  },
  {
    name: "Champagne Gold",
    hex: "#E1C58E",
    token: "--color-gold",
    pantone: "PMS 468 C",
    role: "REGAL Monogram Ink, Italic Headlines & Tags",
    textClass: "text-[#172C26]",
    subClass: "text-[#172C26]/80",
    chipBg: "bg-[#172C26] text-[#E1C58E] border-[#172C26]/20",
  },
  {
    name: "Warm Limestone Ivory",
    hex: "#F2EEE5",
    token: "--color-ivory",
    pantone: "PMS 7527 C",
    role: "High-Contrast Headlines & Primary Prose",
    textClass: "text-[#172C26]",
    subClass: "text-[#2A423A]",
    chipBg: "bg-[#172C26] text-[#F2EEE5] border-[#172C26]/20",
  },
];

const PRELOADERS = [
  {
    id: 1,
    href: "/idea-4?preloader=1",
    code: "01",
    name: "Parcel Facet Assembly",
    tag: "NEW ASSEMBLY",
    subtitle: "6-Plate Monogram Lock & Column Lift",
    description:
      "Starts with the 6 geometric facets of the canonical REGAL monogram scattered across an architectural reticle before locking tight and lifting 5 vertical slate curtains.",
    bgClass: "from-[#0D1E18] to-[#060E0B]",
  },
  {
    id: 2,
    href: "/idea-4?preloader=2",
    code: "02",
    name: "Land Disciplines",
    tag: "CORE LOCKUP",
    subtitle: "Land: Advisory, Approvals, Planning",
    description:
      "Fast vertical slot-machine reveal pairing anchored 'Land' serif typography with rotating core practices, brass hairline divider, and navbar FLIP handoff.",
    bgClass: "from-[#12261F] to-[#091410]",
  },
  {
    id: 3,
    href: "/idea-4?preloader=3",
    code: "03",
    name: "Sovereign Anthem",
    tag: "EXPRESSIVE CUT",
    subtitle: "Strike-Through Drama & Halo Pulse",
    description:
      "Opens with 'Fragmented Land.' sliced by a luminous brass strike-through cut, beats through 'Cleared. Unified. Bankable.', and draws the REGAL crest.",
    bgClass: "from-[#1A332B] to-[#07100D]",
  },
  {
    id: 4,
    href: "/idea-4?preloader=4",
    code: "04",
    name: "Forest Parchment",
    tag: "DARK GREEN SEAL",
    subtitle: "Dark REGAL Green Seal & Split Gates",
    description:
      "Centered brass medallion drafting the canonical REGAL monogram atop dark forest green parchment (#172C26) before horizontal symmetrical gates part open.",
    bgClass: "from-[#172C26] to-[#091410]",
  },
];

const RIGHT_DOCK_ROUTES = [
  { id: "1", href: "/idea-1", badge: "1", label: "Idea 1 (Portal)", status: "LIVE" },
  { id: "2", href: "/idea-2", badge: "2", label: "Idea 2 (Clinic)", status: "LIVE" },
  { id: "3", href: "/idea-3", badge: "3", label: "Idea 3 (Editorial)", status: "LIVE" },
  { id: "4", href: "/idea-4", badge: "4", label: "Idea 4 (Awwwards)", status: "LIVE" },
  { id: "5", href: "/idea-5", badge: "5", label: "Idea 5 (Hallmark)", status: "NEW" },
  { id: "ui", href: "/ui", badge: "UI", label: "Brand UI Manual", status: "SPEC" },
];

function RegalCrestLogo({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="100 95 560 580" className={className} fill="none" aria-hidden="true">
      <g
        stroke="#E1C58E"
        strokeWidth="12"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="rgba(225,197,142,0.18)"
      >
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

export default function HomeGateway() {
  const [copiedHex, setCopiedHex] = useState(null);
  const [leftDockExpanded, setLeftDockExpanded] = useState(false);
  const [rightDockExpanded, setRightDockExpanded] = useState(false);
  const leftTimerRef = useRef(null);
  const rightTimerRef = useRef(null);

  const handleCopyHex = (hex) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  const openLeftDock = () => {
    if (leftTimerRef.current) clearTimeout(leftTimerRef.current);
    setLeftDockExpanded(true);
  };
  const closeLeftDock = () => {
    if (leftTimerRef.current) clearTimeout(leftTimerRef.current);
    leftTimerRef.current = setTimeout(() => setLeftDockExpanded(false), 120);
  };
  const openRightDock = () => {
    if (rightTimerRef.current) clearTimeout(rightTimerRef.current);
    setRightDockExpanded(true);
  };
  const closeRightDock = () => {
    if (rightTimerRef.current) clearTimeout(rightTimerRef.current);
    rightTimerRef.current = setTimeout(() => setRightDockExpanded(false), 120);
  };

  return (
    <div className="min-h-screen bg-[#091410] text-[#F2EEE5] font-sans antialiased selection:bg-[#B49A68] selection:text-[#172C26] relative overflow-x-clip">
      {/* Subtle Radial Forest Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(23,44,38,0.68) 0%, rgba(9,20,16,0) 70%)",
        }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#091410]/85 backdrop-blur-xl px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <RegalCrestLogo className="w-7 h-7 flex-shrink-0" />
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-serif text-lg sm:text-xl text-[#F5F1E8] tracking-tight truncate">
                Regal Land Clinic
              </span>
              <span className="hidden md:inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#B49A68]/15 border border-[#B49A68]/40 text-[#E1C58E]">
                REGAL Group · Hub
              </span>
            </div>
          </div>

          <nav aria-label="Home sections" className="hidden sm:flex items-center gap-6 text-xs text-[#C7D0C7]">
            <a href="#ideas" className="hover:text-[#E1C58E] transition-colors">
              All 5 Ideas
            </a>
            <a href="#colors" className="hover:text-[#E1C58E] transition-colors">
              Website Colors
            </a>
            <a href="#preloaders" className="hover:text-[#E1C58E] transition-colors">
              4 Preloaders
            </a>
          </nav>

          <Link
            href="/ui"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#B49A68]/50 bg-[#172C26]/70 text-xs font-semibold text-[#E1C58E] hover:bg-[#B49A68] hover:text-[#172C26] transition-colors flex-shrink-0"
          >
            <span>UI Manual</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-10 pb-28 space-y-16 sm:space-y-20">
        {/* Gateway Intro Banner */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#172C26] border border-[#B49A68]/35 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1C58E]">
            <span>Est. 1994 · Nashik &amp; Thane</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#F5F1E8] tracking-tight leading-[1.08]">
            Sovereign Land Experience Suite
          </h1>
          <p className="text-sm sm:text-base text-[#C7D0C7] leading-relaxed">
            Direct gateway to all five architectural website concepts, the calibrated brand color system chosen for Regal Land Clinic, and all four launch preloaders.
          </p>
        </section>

        {/* SECTION 1: ALL 5 WEBSITE IDEAS */}
        <section id="ideas" className="space-y-6 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1C58E]">
                <Layers className="w-3.5 h-3.5" />
                <span>01 · Website Directions</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F1E8]">
                All 5 Website Ideas
              </h2>
            </div>
            <span className="text-xs font-mono text-[#C7D0C7]">
              Select any route to inspect full interactive flow
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WEBSITE_IDEAS.map((idea) => (
              <Link
                key={idea.id}
                href={idea.href}
                className={`group p-6 sm:p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between gap-6 ${
                  idea.fullWidth ? "md:col-span-2" : ""
                } ${
                  idea.featured
                    ? "border-[#B49A68] bg-gradient-to-br from-[#172C26] via-[#11221D] to-[#0A1411] shadow-[0_18px_50px_rgba(0,0,0,0.5)] hover:border-[#E1C58E]"
                    : "border-white/12 bg-[#0D1B17]/85 hover:border-[#B49A68]/65 hover:bg-[#12241F]"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#B49A68]/20 text-[#E1C58E] border border-[#B49A68]/45">
                      {idea.badge}
                    </span>
                    <span
                      className={`text-[11px] font-mono uppercase tracking-wider ${
                        idea.featured ? "text-[#E1C58E]" : "text-[#C7D0C7]"
                      }`}
                    >
                      {idea.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-[#F5F1E8] group-hover:text-[#E1C58E] transition-colors">
                      {idea.title}
                    </h3>
                    <p className="text-xs font-mono text-[#B49A68] mt-1">{idea.subtitle}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#F2EEE5]/80 leading-relaxed">
                    {idea.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {idea.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="px-2.5 py-1 rounded-lg text-[11px] bg-[#091410]/80 border border-white/10 text-[#C7D0C7]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#E1C58E]">
                  <span>Open {idea.href}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          {/* Secondary Strip: Brand Foundation & UI Manual (/ui) */}
          <Link
            href="/ui"
            className="group p-5 sm:p-6 rounded-2xl border border-white/12 bg-[#0D1B17]/75 hover:border-[#B49A68]/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#172C26] border border-[#B49A68]/40 flex items-center justify-center flex-shrink-0">
                <RegalCrestLogo className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg sm:text-xl text-[#F5F1E8] group-hover:text-[#E1C58E] transition-colors">
                    Brand Foundation &amp; UI Manual (/ui)
                  </h3>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-white/10 text-[#E1C58E]">
                    Design Spec
                  </span>
                </div>
                <p className="text-xs text-[#C7D0C7] mt-0.5">
                  Canonical REGAL &ldquo;R&rdquo; monogram geometry, typography scales, Pantone chips, and spacing rules.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E1C58E] flex-shrink-0">
              <span>Inspect Spec</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </Link>
        </section>

        {/* SECTION 2: CHOSEN WEBSITE COLOR PALETTE */}
        <section id="colors" className="space-y-6 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1C58E]">
                <Palette className="w-3.5 h-3.5" />
                <span>02 · Website Color Palette</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F1E8]">
                Selected Brand Colors
              </h2>
            </div>
            <span className="text-xs font-mono text-[#C7D0C7]">
              Click any swatch to copy its HEX token
            </span>
          </div>

          {/* Balanced Palette Proportion Strip */}
          <div className="p-4 rounded-2xl border border-white/12 bg-[#0D1B17]/80 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#C7D0C7]">
              <span>Surface-to-Accent Proportion</span>
              <span>Forest Canvas · Brass Highlights · Ivory Prose</span>
            </div>
            <div className="h-5 w-full rounded-lg overflow-hidden flex border border-white/10">
              <div className="h-full bg-[#172C26]" style={{ width: "34%" }} title="Sovereign Forest #172C26" />
              <div className="h-full bg-[#0D1B17]" style={{ width: "26%" }} title="Obsidian Emerald #0D1B17" />
              <div className="h-full bg-[#F2EEE5]" style={{ width: "16%" }} title="Warm Limestone Ivory #F2EEE5" />
              <div className="h-full bg-[#9AA99A]" style={{ width: "10%" }} title="Muted Sage #9AA99A" />
              <div className="h-full bg-[#B49A68]" style={{ width: "8%" }} title="Imperial Brass #B49A68" />
              <div className="h-full bg-[#E1C58E]" style={{ width: "6%" }} title="Champagne Gold #E1C58E" />
            </div>
          </div>

          {/* 6 Swatch Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WEBSITE_COLORS.map((color) => {
              const isCopied = copiedHex === color.hex;
              return (
                <button
                  key={color.hex}
                  type="button"
                  onClick={() => handleCopyHex(color.hex)}
                  aria-label={`Copy ${color.name} color ${color.hex}`}
                  className="group text-left rounded-2xl border border-white/12 bg-[#0D1B17]/90 overflow-hidden hover:border-[#B49A68]/70 transition-all flex flex-col"
                >
                  <div
                    className="h-24 w-full p-4 flex flex-col justify-between border-b border-black/15"
                    style={{ backgroundColor: color.hex }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${color.chipBg}`}>
                        {color.pantone}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold border ${color.chipBg}`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>{color.hex}</span>
                          </>
                        )}
                      </span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className={`font-serif text-lg ${color.textClass}`}>
                        {color.name}
                      </span>
                      <span className={`text-[10px] font-mono ${color.subClass}`}>
                        {color.token}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex items-center justify-between gap-3">
                    <p className="text-xs text-[#C7D0C7] leading-relaxed">{color.role}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: ALL 4 PRELOADER EXPERIENCES */}
        <section id="preloaders" className="space-y-6 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E1C58E]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>03 · Opening Preloaders</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F1E8]">
                All 4 Preloader Experiences
              </h2>
            </div>
            <span className="text-xs font-mono text-[#C7D0C7]">
              Launches directly inside Idea 4 with FLIP navbar handoff
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRELOADERS.map((loader) => (
              <Link
                key={loader.id}
                href={loader.href}
                className={`group rounded-2xl border border-[#B49A68]/35 bg-gradient-to-b ${loader.bgClass} p-5 hover:border-[#E1C58E] transition-all flex flex-col justify-between gap-5 shadow-lg`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-full bg-[#B49A68] text-[#172C26] font-mono text-xs font-bold flex items-center justify-center">
                      {loader.code}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#E1C58E] bg-[#091410]/70 px-2 py-0.5 rounded border border-white/10">
                      {loader.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl text-[#F5F1E8] group-hover:text-[#E1C58E] transition-colors">
                      {loader.name}
                    </h3>
                    <p className="text-[11px] font-mono text-[#B49A68] mt-0.5">
                      {loader.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-[#C7D0C7] leading-relaxed">
                    {loader.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 min-h-[44px] flex items-center justify-between text-xs font-semibold text-[#E1C58E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5" />
                    <span>Launch Mode {loader.id}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* BOTTOM-LEFT DOCK: LAUNCH ALL 4 PRELOADERS ON IDEA 4 */}
      <div
        className="hidden md:block fixed bottom-5 left-5 z-40"
        onMouseEnter={openLeftDock}
        onMouseLeave={closeLeftDock}
      >
        <div
          className={`flex border backdrop-blur-2xl transition-all duration-300 ${
            leftDockExpanded
              ? "flex-col items-start p-3 rounded-[22px] bg-[#0C1B16]/95 border-[#B49A68]/50 shadow-2xl gap-1.5"
              : "flex-row items-center p-1.5 rounded-full bg-[#0A1713]/95 border-[#B49A68]/45 shadow-lg gap-1"
          }`}
        >
          {leftDockExpanded && (
            <div className="w-full px-1 pb-2 mb-1 border-b border-white/15">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E1C58E] whitespace-nowrap">
                Launch Preloader (4 Modes)
              </span>
            </div>
          )}

          {PRELOADERS.map((m) => (
            <Link
              key={m.id}
              href={m.href}
              onFocus={openLeftDock}
              aria-label={`Launch Preloader ${m.id}: ${m.name}`}
              title={`${m.code} · ${m.name}`}
              className={`group flex items-center min-h-[40px] min-w-[40px] p-0.5 rounded-xl hover:bg-white/[0.08] transition-all ${
                leftDockExpanded ? "w-full p-1 pr-2.5" : "justify-center rounded-full"
              }`}
            >
              <span className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 bg-[#12241E] text-[#E1C58E] border border-white/10 group-hover:bg-[#B49A68] group-hover:text-[#172C26] transition-colors">
                {m.id}
              </span>
              {leftDockExpanded && (
                <span className="flex flex-col text-left pl-3 min-w-[180px] whitespace-nowrap">
                  <span className="text-xs font-semibold text-[#F2EEE5]">{m.name}</span>
                  <span className="text-[11px] text-[#C7D0C7]">{m.subtitle}</span>
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* BOTTOM-RIGHT DOCK: ALL 4 IDEAS, UI MANUAL & HOME */}
      <div
        className="hidden md:block fixed bottom-5 right-5 z-40"
        onMouseEnter={openRightDock}
        onMouseLeave={closeRightDock}
      >
        <div
          className={`flex flex-col items-end border backdrop-blur-2xl transition-all duration-300 ${
            rightDockExpanded
              ? "p-3 rounded-[22px] bg-[#0C1B16]/95 border-[#B49A68]/50 shadow-2xl gap-1.5"
              : "p-1.5 rounded-[28px] bg-[#0A1713]/92 border-[#B49A68]/35 shadow-lg gap-1.5"
          }`}
        >
          {rightDockExpanded && (
            <div className="w-full px-1 pb-2 mb-1 border-b border-white/15">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E1C58E] whitespace-nowrap">
                Explore Directions
              </span>
            </div>
          )}

          {RIGHT_DOCK_ROUTES.map((r) => (
            <Link
              key={r.id}
              href={r.href}
              onFocus={openRightDock}
              aria-label={r.label}
              title={r.label}
              className={`group flex items-center justify-end min-h-[44px] min-w-[44px] p-1 rounded-xl hover:bg-white/[0.08] transition-all ${
                rightDockExpanded ? "w-full pl-2.5" : "justify-center"
              }`}
            >
              {rightDockExpanded && (
                <span className="flex items-center justify-between gap-3 pr-3 min-w-[176px] whitespace-nowrap">
                  <span className="text-xs font-semibold text-[#F2EEE5]">{r.label}</span>
                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/10 text-[#E1C58E]">
                    {r.status}
                  </span>
                </span>
              )}
              <span className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 bg-[#12241E] text-[#E1C58E] border border-white/10 group-hover:bg-[#B49A68] group-hover:text-[#172C26] transition-colors">
                {r.badge}
              </span>
            </Link>
          ))}

          <span
            aria-label="Home Gateway (Active)"
            title="Home Gateway (Active)"
            className={`flex items-center justify-end min-h-[44px] min-w-[44px] p-1 rounded-xl ${
              rightDockExpanded ? "w-full pl-2.5 bg-[#152B23] border border-[#B49A68]/45" : "justify-center"
            }`}
          >
            {rightDockExpanded && (
              <span className="flex items-center justify-between gap-3 pr-3 min-w-[176px] whitespace-nowrap">
                <span className="text-xs font-semibold text-[#E1C58E]">Home Gateway</span>
                <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#B49A68]/20 text-[#E1C58E]">
                  ACTIVE
                </span>
              </span>
            )}
            <span className="w-9 h-9 rounded-full flex items-center justify-center bg-[#B49A68] text-[#172C26] flex-shrink-0">
              <Home className="w-4 h-4" />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
