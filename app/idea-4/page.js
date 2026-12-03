"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Home, Pause, Play, Plus, X } from "lucide-react";
import { RegalCrestSVG, MasterPreloader, PreloaderDock } from "@/components/PreloaderSuite";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// =========================================================================
// VERIFIED BRAND & NASHIK / THANE ARCHIVE
// =========================================================================

const RIGHT_DOCK_ROUTES = [
  { id: "idea-1", href: "/idea-1", badge: "1", label: "Idea 1 (Portal)", status: "Live" },
  { id: "idea-2", href: "/idea-2", badge: "2", label: "Idea 2 (Clinic)", status: "Live" },
  { id: "idea-3", href: "/idea-3", badge: "3", label: "Idea 3 (Editorial)", status: "Live" },
  { id: "idea-4", href: "/idea-4", badge: "4", label: "Idea 4 (Awwwards)", status: "Active", current: true },
  { id: "idea-5", href: "/idea-5", badge: "5", label: "Idea 5 (Dossier)", status: "New" },
  { id: "ui", href: "/ui", badge: "UI", label: "Brand UI Manual", status: "Spec" },
  { id: "home", href: "/", badge: "home", label: "Home Gateway", status: "Hub" },
];

const DISCIPLINE_SLICES = [
  {
    num: "01",
    id: "forensics",
    title: "Forensic Title Tracing",
    summary: "30-year physical sub-registrar Index II reconstruction, 7/12 (Satbara) & Ferfar audits, and Tribal Sec. 36A / BTAL vetting.",
    points: [
      "Continuous 30-year Index II & Search Report chain",
      "MLRC Class I/II, BTAL Sec. 63 & Sec. 36A compliance",
      "Civil court lis pendens & genealogical clearance",
    ],
  },
  {
    num: "02",
    id: "clearances",
    title: "Parallel NA & Statutory Sanctions",
    summary: "Unified filing across District Collector NA, MMRDA, TMC, NMC, NMRDA, MPCB environmental consents, and MahaRERA.",
    points: [
      "Collector Section 44 Non-Agricultural (NA) Sanad",
      "MMRDA / NMRDA / UDCPR layout & zoning approvals",
      "MPCB CTE/CTO & SEIAA Maharashtra clearances",
    ],
  },
  {
    num: "03",
    id: "aggregation",
    title: "Contiguous Corridor Assembly",
    summary: "Discreet consolidation of fragmented rural strips into 500+ acre sovereign footprints with verified DGPS & TILR Mojni bounds.",
    points: [
      "Coordinated multi-owner escrow closing without price spikes",
      "Centimeter DGPS survey & TILR Mojni boundary lock",
      "Deeded NHAI / MSRDC statutory approach road frontage",
    ],
  },
  {
    num: "04",
    id: "yield",
    title: "FSI Yield & SPV Structuring",
    summary: "Engineering Highest-and-Best-Use capacity through UDCPR FSI, TDR optimization, and clean institutional SPV transfer.",
    points: [
      "UDCPR Highest-and-Best-Use (HBU) zoning strategy",
      "Allowable FSI, TDR & setback density optimization",
      "Turnkey SPV vesting & joint-development readiness",
    ],
  },
];

// Mathematically verified 3-plate gapless bento (Plate 1 spans 2 cols, Plates 2 & 3 sit side-by-side)
const CORRIDOR_PLATES = [
  {
    id: "mumbai-nashik",
    span: "md:col-span-2",
    aspect: "aspect-[16/9]",
    isVideo: true,
    media: "/video/opt/land-720.mp4",
    poster: "/video/opt/land-poster.webp",
    corridor: "Mumbai-Nashik & Bhiwandi Logistics Belt",
    scale: "50 to 500+ Acres",
    scope: "Collector NA · NH-160 Access NOC · MPCB Consent · MMRDA / UDCPR",
  },
  {
    id: "nashik-sinnar",
    span: "md:col-span-1",
    aspect: "aspect-[4/3]",
    isVideo: false,
    media: "/video/opt/earth-poster.webp",
    poster: "/video/opt/earth-poster.webp",
    corridor: "Nashik-Sinnar Industrial Corridor",
    scale: "150 to 250 Acres",
    scope: "MIDC Liaison · SEIAA EIA · Consolidated TILR Mojni",
  },
  {
    id: "thane-kalyan",
    span: "md:col-span-1",
    aspect: "aspect-[4/3]",
    isVideo: false,
    media: "/video/opt/land-poster.webp",
    poster: "/video/opt/land-poster.webp",
    corridor: "Thane-Kalyan Metropolitan Belt",
    scale: "300 to 450 Acres",
    scope: "UDCPR Regional Plan · Buffer NOC · Phased MahaRERA",
  },
];

const MANIFESTO_WORDS = [
  "Since",
  "1994,",
  "Regal",
  "Land",
  "Clinic",
  "has",
  "governed",
  "8,000+",
  "acres",
  "across",
  "200+",
  "projects",
  "for",
  "institutional",
  "capital",
  "in",
  "Nashik",
  "and",
  "Thane.",
];

const AUDIT_ROWS = [
  {
    axis: "Accountability",
    conventional: "Four separate brokers, surveyors, and local firms operating without shared timelines.",
    regal: "Single-window mandate uniting revenue counsel, TILR engineers, and statutory planners.",
  },
  {
    axis: "Title Depth",
    conventional: "Surface 13-year Index II scan missing prior family partitions and BTAL restrictions.",
    regal: "30-year physical tehsil and sub-registrar trace across 7/12, Ferfar, and court dockets.",
  },
  {
    axis: "Boundaries",
    conventional: "Paper deeds executed without verifying fences, orphan strips, or road width.",
    regal: "DGPS telemetry locked to TILR Mojni certificates and deeded public approach covenants.",
  },
];

const SEQUENCE_STEPS = [
  { num: "01", title: "30-Year Forensic Trace" },
  { num: "02", title: "DGPS & Mojni Survey" },
  { num: "03", title: "Parallel NA & NOCs" },
  { num: "04", title: "Contiguous Assembly" },
  { num: "05", title: "SPV Conveyance" },
];

// =========================================================================
// LIVE ARCHITECTURAL SERVICE SVG EXPLAINERS (#disciplines)
// =========================================================================
function DisciplineLiveDiagram({ id, shouldReduceMotion }) {
  const staticMode = Boolean(shouldReduceMotion);

  return (
    <div className="w-full rounded-xl border border-[#E1C58E]/25 bg-[#0A1713] p-3 sm:p-4 overflow-hidden" aria-hidden="true">
      {id === "forensics" && (
        <svg viewBox="0 0 380 120" className="w-full h-28 sm:h-32 block" fill="none">
          {/* Connecting Archival Timeline Pulse */}
          <line x1="68" y1="54" x2="312" y2="54" stroke="#E1C58E" strokeOpacity="0.25" strokeWidth="1.5" />
          <motion.line
            x1="68"
            y1="54"
            x2="312"
            y2="54"
            stroke="#E1C58E"
            strokeWidth="2"
            strokeDasharray="6 8"
            animate={staticMode ? undefined : { strokeDashoffset: [28, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
          {/* Three Historical Ledger Volumes: 1994 -> 2009 -> 2026 */}
          {[
            { x: 24, yr: "1994", tag: "DEED" },
            { x: 154, yr: "7/12", tag: "FERFAR" },
            { x: 284, yr: "CLEAN", tag: "SEC 36A" },
          ].map((node, idx) => (
            <g key={node.yr}>
              <rect
                x={node.x}
                y="26"
                width="72"
                height="58"
                rx="4"
                fill="#13251F"
                stroke={idx === 2 ? "#E1C58E" : "#C7D0C7"}
                strokeOpacity={idx === 2 ? "0.85" : "0.35"}
                strokeWidth="1.2"
              />
              <text x={node.x + 36} y="49" textAnchor="middle" fontSize="10" fontWeight="700" fill="#F5F1E8" fontFamily="monospace">
                {node.yr}
              </text>
              <text x={node.x + 36} y="67" textAnchor="middle" fontSize="8" fill="#E1C58E" fontFamily="monospace">
                {node.tag}
              </text>
            </g>
          ))}
          {/* Live Archival Laser Verification Beam */}
          {!staticMode && (
            <motion.line
              x1={24}
              y1={14}
              x2={24}
              y2={98}
              stroke="#B49A68"
              strokeWidth="2"
              strokeOpacity="0.85"
              animate={{ x1: [24, 354, 24], x2: [24, 354, 24] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
          <text x="190" y="109" textAnchor="middle" fontSize="8.5" fill="#C7D0C7" fontFamily="monospace">
            30-YEAR ARCHIVAL TRACE &amp; COURT AUDIT
          </text>
        </svg>
      )}

      {id === "clearances" && (
        <svg viewBox="0 0 380 120" className="w-full h-28 sm:h-32 block" fill="none">
          {/* Parallel Track Lines */}
          {[
            { y: 24, label: "COLLECTOR NA", delay: 0 },
            { y: 56, label: "MMRDA / UDCPR", delay: 0.25 },
            { y: 88, label: "MPCB / RERA", delay: 0.5 },
          ].map((track) => (
            <g key={track.label}>
              <rect x="16" y={track.y - 12} width="102" height="24" rx="4" fill="#13251F" stroke="#C7D0C7" strokeOpacity="0.35" />
              <text x="67" y={track.y + 3} textAnchor="middle" fontSize="8.5" fill="#F5F1E8" fontFamily="monospace">
                {track.label}
              </text>
              <path
                d={`M 118 ${track.y} C 185 ${track.y}, 215 56, 274 56`}
                stroke="#E1C58E"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />
              {!staticMode && (
                <motion.circle
                  r="3.5"
                  fill="#E1C58E"
                  initial={{ cx: 118, cy: track.y, opacity: 0 }}
                  animate={{ cx: [118, 195, 274], cy: [track.y, (track.y + 56) / 2, 56], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: track.delay, ease: "easeInOut" }}
                />
              )}
            </g>
          ))}
          {/* Unified Sanction Hub */}
          <motion.circle
            cx="316"
            cy="56"
            r="34"
            fill="#172C26"
            stroke="#E1C58E"
            strokeWidth="1.75"
            animate={staticMode ? undefined : { r: [32, 35, 32] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <text x="316" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#E1C58E" fontFamily="monospace">
            PARALLEL
          </text>
          <text x="316" y="66" textAnchor="middle" fontSize="8" fill="#F5F1E8" fontFamily="monospace">
            SANCTION
          </text>
        </svg>
      )}

      {id === "aggregation" && (
        <svg viewBox="0 0 380 120" className="w-full h-28 sm:h-32 block" fill="none">
          {/* Deeded Road Access Strip */}
          <rect x="296" y="20" width="66" height="80" rx="4" fill="#172C26" stroke="#E1C58E" strokeOpacity="0.6" strokeDasharray="3 3" />
          <text x="329" y="57" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#E1C58E" fontFamily="monospace">
            HIGHWAY
          </text>
          <text x="329" y="70" textAnchor="middle" fontSize="8" fill="#C7D0C7" fontFamily="monospace">
            ACCESS
          </text>
          <line x1="258" y1="60" x2="296" y2="60" stroke="#E1C58E" strokeWidth="2.2" />

          {/* Fragmented Plots Converging into Single Contiguous Envelope */}
          <motion.rect
            x="38"
            y="24"
            width="68"
            height="72"
            fill="rgba(225,197,142,0.12)"
            stroke="#C7D0C7"
            strokeWidth="1.3"
            animate={staticMode ? undefined : { x: [-12, 0, 0, -12] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <rect x="110" y="24" width="68" height="72" fill="rgba(225,197,142,0.12)" stroke="#C7D0C7" strokeWidth="1.3" />
          <motion.rect
            x="182"
            y="24"
            width="68"
            height="72"
            fill="rgba(225,197,142,0.12)"
            stroke="#C7D0C7"
            strokeWidth="1.3"
            animate={staticMode ? undefined : { x: [12, 0, 0, 12] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Outer Consolidated Perimeter Lock */}
          <motion.rect
            x="32"
            y="18"
            width="224"
            height="84"
            rx="4"
            stroke="#E1C58E"
            strokeWidth="2"
            animate={staticMode ? undefined : { opacity: [0.25, 1, 1, 0.25] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <text x="144" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#F5F1E8" fontFamily="monospace">
            500+ ACRE SINGLE ENVELOPE
          </text>
        </svg>
      )}

      {id === "yield" && (
        <svg viewBox="0 0 380 120" className="w-full h-28 sm:h-32 block" fill="none">
          {/* Baseline Datum */}
          <line x1="24" y1="96" x2="356" y2="96" stroke="#C7D0C7" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Rising Architectural FSI Massing Blocks */}
          {[
            { x: 46, w: 54, h: 28, top: 68, label: "1.0x", delay: 0 },
            { x: 122, w: 62, h: 48, top: 48, label: "FSI+", delay: 0.2 },
            { x: 206, w: 72, h: 70, top: 26, label: "TDR/HBU", delay: 0.4 },
          ].map((col) => (
            <g key={col.label}>
              <motion.rect
                x={col.x}
                y={col.top}
                width={col.w}
                height={col.h}
                fill="rgba(180,154,104,0.16)"
                stroke="#E1C58E"
                strokeWidth="1.5"
                style={{ transformOrigin: "center 96px" }}
                animate={staticMode ? undefined : { scaleY: [0.6, 1, 1, 0.6] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: col.delay, ease: "easeInOut" }}
              />
              <text x={col.x + col.w / 2} y="88" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#F5F1E8" fontFamily="monospace">
                {col.label}
              </text>
            </g>
          ))}
          {/* Ascending Value Trajectory Curve */}
          <motion.path
            d="M 42 74 Q 140 58 242 22 L 340 16"
            stroke="#E1C58E"
            strokeWidth="2"
            strokeDasharray="4 3"
            animate={staticMode ? undefined : { pathLength: [0.2, 1, 1, 0.2] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="340" cy="16" r="4.5" fill="#E1C58E" />
          <text x="322" y="34" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#E1C58E" fontFamily="monospace">
            SPV READY
          </text>
        </svg>
      )}
    </div>
  );
}

// =========================================================================
// MAIN AWWWARDS EDITORIAL PAGE (/idea-4)
// =========================================================================
export default function Idea4AwwwardsEditorial() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const [preloaderMode, setPreloaderMode] = useState(2);
  const [preloaderRunId, setPreloaderRunId] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Interactive States
  const [activeSliceIdx, setActiveSliceIdx] = useState(0);
  const sliceHoverTimerRef = useRef(null);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const heroInlineVideoRef = useRef(null);

  // Commission Brief Form
  const [entityName, setEntityName] = useState("");
  const [contact, setContact] = useState("");
  const [corridorText, setCorridorText] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState("idle");
  const [refCode, setRefCode] = useState("");

  // Morphing Corner Docks
  const [rightDockExpanded, setRightDockExpanded] = useState(false);
  const [hoveredRightIdx, setHoveredRightIdx] = useState(null);
  const rightDockTimerRef = useRef(null);

  // GSAP & FLIP Refs
  const logoTargetRef = useRef(null);
  const manifestoSectionRef = useRef(null);
  const corridorPinRef = useRef(null);
  const corridorLeftRef = useRef(null);
  const corridorGridRef = useRef(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get("preloader") || "", 10);
      if (p >= 1 && p <= 4) setPreloaderMode(p);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setHeroPlaying(false);
        heroInlineVideoRef.current?.pause();
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    return () => {
      if (sliceHoverTimerRef.current) clearTimeout(sliceHoverTimerRef.current);
      if (rightDockTimerRef.current) clearTimeout(rightDockTimerRef.current);
    };
  }, []);

  const handleSliceHover = (idx) => {
    if (sliceHoverTimerRef.current) clearTimeout(sliceHoverTimerRef.current);
    sliceHoverTimerRef.current = setTimeout(() => {
      setActiveSliceIdx(idx);
    }, 55);
  };

  const handleSliceHoverCancel = () => {
    if (sliceHoverTimerRef.current) clearTimeout(sliceHoverTimerRef.current);
  };

  const handleSliceClick = (idx) => {
    if (sliceHoverTimerRef.current) clearTimeout(sliceHoverTimerRef.current);
    setActiveSliceIdx(idx);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setRightDockExpanded(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // GSAP Choreography: Word-Scrub Manifesto + Pinned Split Corridors + Scale Reveals
  useEffect(() => {
    if (!preloaderDone) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Word-by-word opacity scrub
      const words = gsap.utils.toArray(".awwwards-scrub-word");
      if (words.length > 0 && manifestoSectionRef.current) {
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: manifestoSectionRef.current,
              start: "top 78%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          }
        );
      }

      // 2. Corridor Plate Scale (0.88 -> 1.0)
      gsap.utils.toArray(".corridor-bento-plate").forEach((plate) => {
        gsap.fromTo(
          plate,
          { scale: 0.9, opacity: 0.65 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: plate,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    });

    // 3. Desktop Pinned Split Section (ScrollTrigger pin: true)
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      if (corridorPinRef.current && corridorLeftRef.current && corridorGridRef.current) {
        ScrollTrigger.create({
          trigger: corridorGridRef.current,
          start: "top 112px",
          end: () => `bottom ${(corridorLeftRef.current?.offsetHeight || 280) + 112}px`,
          pin: corridorLeftRef.current,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      }
    });

    const rafRefresh = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(rafRefresh);
      mm.revert();
    };
  }, [preloaderDone]);

  const handleToggleHeroVideo = () => {
    const vid = heroInlineVideoRef.current;
    if (!vid) return;
    if (heroPlaying) {
      vid.pause();
      setHeroPlaying(false);
    } else {
      vid.play().catch(() => {});
      setHeroPlaying(true);
    }
  };

  const handleReplayPreloader = (mode) => {
    setPreloaderMode(mode);
    setPreloaderDone(false);
    setPreloaderRunId((n) => n + 1);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.set("preloader", mode.toString());
      router.replace(`/idea-4?${params.toString()}`, { scroll: false });
    }
  };

  const openRightDock = () => {
    if (rightDockTimerRef.current) clearTimeout(rightDockTimerRef.current);
    setRightDockExpanded(true);
  };
  const closeRightDock = () => {
    if (rightDockTimerRef.current) clearTimeout(rightDockTimerRef.current);
    rightDockTimerRef.current = setTimeout(() => {
      setRightDockExpanded(false);
      setHoveredRightIdx(null);
    }, 110);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (entityName.trim().length < 2) errs.entityName = "Enter your full name or entity.";
    if (!contact.trim() || (!contact.includes("@") && contact.replace(/\D/g, "").length < 8)) {
      errs.contact = "Provide a valid email or phone number.";
    }
    if (corridorText.trim().length < 3) errs.corridorText = "Specify district, corridor, or acreage.";
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setFormStatus("submitting");
    setTimeout(() => {
      setRefCode(`RLC-AW4-${Math.floor(1000 + Math.random() * 9000)}`);
      setFormStatus("submitted");
    }, 450);
  };

  const pillSpring = shouldReduceMotion ? { duration: 0.01 } : { type: "spring", stiffness: 460, damping: 34 };

  return (
    <div className="min-h-screen bg-[#091410] text-[#F5F1E8] font-sans antialiased overflow-x-clip">
      {!preloaderDone && (
        <MasterPreloader
          mode={preloaderMode}
          runId={preloaderRunId}
          logoTargetRef={logoTargetRef}
          onLanded={() => setPreloaderDone(true)}
        />
      )}

      {/* =====================================================================
          FLOATING GLASS EDITORIAL NAVIGATION BAR
          ===================================================================== */}
      <header
        className={`fixed top-4 inset-x-0 z-40 px-4 sm:px-8 pointer-events-none transition-opacity duration-300 ${
          preloaderDone ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`max-w-5xl mx-auto h-14 px-5 rounded-full bg-[#0D1E18]/80 backdrop-blur-xl border border-white/15 flex items-center justify-between gap-4 ${
            preloaderDone ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <RegalCrestSVG className="w-6 h-6 text-[#E1C58E]" stroke="#E1C58E" />
            <span
              ref={logoTargetRef}
              className="font-serif text-lg text-[#F5F1E8] tracking-tight whitespace-nowrap"
            >
              Regal Land Clinic
            </span>
          </div>

          <nav aria-label="Editorial chapters" className="hidden md:flex items-center gap-7 text-xs uppercase tracking-widest text-[#C7D0C7]">
            <a href="#disciplines" className="hover:text-[#E1C58E] transition-colors">Disciplines</a>
            <a href="#corridors" className="hover:text-[#E1C58E] transition-colors">Corridors</a>
            <a href="#ledger" className="hover:text-[#E1C58E] transition-colors">Governance</a>
          </nav>

          <a
            href="#commission"
            className="min-h-[38px] inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E1C58E] text-[#091410] text-xs font-bold uppercase tracking-wider hover:bg-[#F5F1E8] transition-colors"
          >
            <span>Consult</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <main className="overflow-x-clip w-full max-w-full">
        {/* =====================================================================
            1. ATTENTION: CINEMATIC WIDE 2-LINE EDITORIAL HERO (Zero Badges/Stats)
            ===================================================================== */}
        <section
          aria-labelledby="awwwards-hero-h1"
          className="relative min-h-[100dvh] flex flex-col items-center justify-center px-5 sm:px-8 pt-24 pb-16 text-center overflow-hidden"
        >
          {/* Ambient Atmospheric Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[520px] rounded-full blur-[160px] opacity-25"
            style={{ background: "radial-gradient(circle, #B49A68 0%, #172C26 55%, transparent 80%)" }}
          />

          <div className="relative z-10 max-w-6xl mx-auto space-y-10">
            <h1
              id="awwwards-hero-h1"
              className="font-serif font-normal text-[#F5F1E8] leading-[1.06] tracking-[-0.03em] text-[clamp(2.5rem,5.4vw,5.4rem)]"
            >
              Sovereign Title{" "}
              <span className="relative inline-block w-24 sm:w-36 h-11 sm:h-16 rounded-full overflow-hidden align-[-0.14em] mx-1 sm:mx-2 border border-[#E1C58E]/55 bg-[#142620] shadow-[0_0_24px_rgba(180,154,104,0.2)]">
                <video
                  ref={heroInlineVideoRef}
                  autoPlay={heroPlaying}
                  muted
                  loop
                  playsInline
                  poster="/video/opt/land-poster.webp"
                  width="320"
                  height="160"
                  aria-label="Aerial survey aperture across Nashik and Thane corridors"
                  className="w-full h-full object-cover scale-110"
                >
                  <source src="/video/opt/land-720.mp4" type="video/mp4" />
                </video>
              </span>{" "}
              Clearance &amp; Scale Across Nashik &amp; Thane
            </h1>

            <p className="text-base sm:text-xl text-[#C7D0C7] max-w-2xl mx-auto leading-relaxed">
              Thirty years of 7/12 revenue reconstruction, Collector Non-Agricultural sanctions, and contiguous land assembly under REGAL Group.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#commission"
                className="min-h-[50px] inline-flex items-center gap-2.5 px-8 py-3 rounded-full bg-[#E1C58E] text-[#091410] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#F5F1E8] transition-colors"
              >
                <span>Initiate Confidential Brief</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#disciplines"
                className="min-h-[50px] inline-flex items-center px-7 py-3 rounded-full border border-white/25 text-[#F5F1E8] text-xs sm:text-sm font-medium tracking-wide hover:border-[#E1C58E] hover:text-[#E1C58E] transition-colors"
              >
                Explore Disciplines
              </a>

              <button
                type="button"
                aria-pressed={!heroPlaying}
                aria-label={heroPlaying ? "Pause headline survey reel" : "Play headline survey reel"}
                onClick={handleToggleHeroVideo}
                className="min-h-[50px] min-w-[50px] rounded-full border border-white/20 inline-flex items-center justify-center text-[#C7D0C7] hover:border-[#E1C58E] hover:text-[#E1C58E] transition-colors"
              >
                {heroPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </section>

        {/* =====================================================================
            2. INTEREST: HORIZONTAL EXPANDING SLICES (Zero Boxed Cards)
            ===================================================================== */}
        <section
          id="disciplines"
          aria-labelledby="disciplines-heading"
          className="bg-[#F5F1E8] text-[#142620] py-28 md:py-40 px-5 sm:px-8"
        >
          <div className="max-w-7xl mx-auto space-y-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#142620]/15 pb-8">
              <h2
                id="disciplines-heading"
                className="font-serif text-4xl sm:text-6xl text-[#142620] font-normal tracking-tight leading-[1.04] max-w-2xl"
              >
                Four Clinical Land Disciplines
              </h2>
              <p className="text-sm sm:text-base text-[#334A41] max-w-sm">
                Select or hover a vertical slice to inspect revenue scope and Maharashtra statutory execution.
              </p>
            </div>

            {/* Horizontal Accordion Slices */}
            <div
              onMouseLeave={handleSliceHoverCancel}
              className="flex flex-col lg:flex-row lg:h-[540px] border border-[#142620]/20 bg-[#FAF7F0] overflow-hidden"
            >
              {DISCIPLINE_SLICES.map((slice, idx) => {
                const isOpen = activeSliceIdx === idx;
                return (
                  <button
                    key={slice.id}
                    type="button"
                    onMouseEnter={() => handleSliceHover(idx)}
                    onFocus={() => handleSliceClick(idx)}
                    onClick={() => handleSliceClick(idx)}
                    aria-expanded={isOpen}
                    className={`group text-left transition-[flex-grow,background-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border-b lg:border-b-0 lg:border-r last:border-b-0 last:border-r-0 border-[#142620]/20 p-5 sm:p-6 lg:p-7 flex flex-col justify-between overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#B49A68] ${
                      isOpen
                        ? "lg:flex-[2.65] bg-[#142620] text-[#F5F1E8]"
                        : "lg:flex-[0.85] bg-[#FAF7F0] text-[#142620] hover:bg-[#EAE4D7]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 w-full flex-shrink-0">
                      <span className={`font-mono text-sm transition-colors duration-300 ${isOpen ? "text-[#E1C58E]" : "text-[#634C22]"}`}>
                        {slice.num}
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? "rotate-45 text-[#E1C58E]" : "text-[#142620]/50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        }`}
                      />
                    </div>

                    <div className="pt-6 lg:pt-0 space-y-4">
                      <h3
                        className={`font-serif text-xl sm:text-2xl leading-[1.15] font-normal transition-colors duration-300 ${
                          isOpen ? "text-[#F5F1E8]" : "text-[#142620]"
                        }`}
                      >
                        {slice.title}
                      </h3>

                      {isOpen && (
                        <motion.div
                          key={`content-${slice.id}`}
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: shouldReduceMotion ? 0.01 : 0.28,
                            delay: shouldReduceMotion ? 0 : 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="w-full lg:w-[410px] xl:w-[530px] space-y-4 pt-1"
                        >
                          <DisciplineLiveDiagram id={slice.id} shouldReduceMotion={shouldReduceMotion} />
                          <p className="text-sm sm:text-base text-[#C7D0C7] leading-relaxed">
                            {slice.summary}
                          </p>
                          <ul className="space-y-2 border-t border-white/15 pt-4">
                            {slice.points.map((pt) => (
                              <li key={pt} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#EAE4D7]">
                                <Check className="w-4 h-4 text-[#E1C58E] flex-shrink-0" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. DESIRE PART 1: GSAP SCRUBBED EDITORIAL STATEMENT
            ===================================================================== */}
        <section
          ref={manifestoSectionRef}
          aria-label="Operating Provenance"
          className="bg-[#091410] py-32 md:py-48 px-5 sm:px-8 border-b border-white/10"
        >
          <div className="max-w-5xl mx-auto text-center">
            <p className="font-serif text-3xl sm:text-5xl md:text-6xl leading-[1.18] tracking-tight text-[#F5F1E8]">
              {MANIFESTO_WORDS.map((word, idx) => (
                <span key={idx} className="awwwards-scrub-word inline-block mr-2.5 sm:mr-3.5">
                  {word}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* =====================================================================
            4. DESIRE PART 2: GSAP PINNED SPLIT + 3-PLATE GAPLESS CORRIDOR BENTO
            ===================================================================== */}
        <section
          id="corridors"
          ref={corridorPinRef}
          aria-labelledby="corridors-heading"
          className="bg-[#0D1C17] py-28 md:py-44 px-5 sm:px-8 border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Pinned Architectural Statement */}
            <div ref={corridorLeftRef} className="lg:col-span-5 space-y-6">
              <h2
                id="corridors-heading"
                className="font-serif text-4xl sm:text-5xl text-[#F5F1E8] font-normal leading-[1.08]"
              >
                Nashik &amp; Thane Growth Corridors
              </h2>
              <p className="text-base text-[#C7D0C7] leading-relaxed max-w-md">
                Representative mandate scales across logistics, MIDC industrial estates, and integrated townships with single-window clearance governance.
              </p>
              <a
                href="#commission"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E1C58E]/50 text-[#E1C58E] text-xs font-bold uppercase tracking-wider hover:bg-[#E1C58E] hover:text-[#091410] transition-colors"
              >
                <span>Request Corridor Dossier</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Right Mathematically Gapless 3-Plate Bento (col-span-2 + 2 x col-span-1) */}
            <div ref={corridorGridRef} className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 grid-flow-dense gap-6">
              {CORRIDOR_PLATES.map((plate) => (
                <article
                  key={plate.id}
                  onClick={() => {
                    setCorridorText(`${plate.corridor} (${plate.scale})`);
                    document.getElementById("commission")?.scrollIntoView({
                      behavior: shouldReduceMotion ? "auto" : "smooth",
                      block: "start",
                    });
                  }}
                  className={`corridor-bento-plate group relative rounded-2xl overflow-hidden border border-white/15 hover:border-[#E1C58E]/55 bg-[#091410] cursor-pointer transition-colors ${plate.span}`}
                >
                  <div className={`relative w-full overflow-hidden ${plate.aspect}`}>
                    {plate.isVideo ? (
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={plate.poster}
                        className="w-full h-full object-cover grayscale-[20%] contrast-110 transition-transform duration-700 ease-out group-hover:scale-105"
                      >
                        <source src={plate.media} type="video/mp4" />
                      </video>
                    ) : (
                      <Image
                        src={plate.media}
                        alt={plate.corridor}
                        width={960}
                        height={720}
                        className="w-full h-full object-cover object-center grayscale-[28%] contrast-110 transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091410] via-[#091410]/45 to-transparent" />
                  </div>

                  <div className="p-6 sm:p-7 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#E1C58E]">
                      <span>{plate.scale}</span>
                      <span className="inline-flex items-center gap-1 opacity-75 group-hover:opacity-100 transition-opacity">
                        Brief <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#F5F1E8] font-normal">
                      {plate.corridor}
                    </h3>
                    <p className="text-xs text-[#C7D0C7] leading-relaxed">{plate.scope}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            5. EDITORIAL GOVERNANCE LEDGER & 5-STAGE SEQUENCE (Pure Typography)
            ===================================================================== */}
        <section
          id="ledger"
          aria-labelledby="ledger-heading"
          className="bg-[#F5F1E8] text-[#142620] py-28 md:py-40 px-5 sm:px-8"
        >
          <div className="max-w-7xl mx-auto space-y-24">
            <div className="space-y-10">
              <h2
                id="ledger-heading"
                className="font-serif text-4xl sm:text-5xl text-[#142620] font-normal max-w-2xl leading-[1.08]"
              >
                Single-Window Standard Over Fragmented Brokerage
              </h2>

              <div className="divide-y divide-[#142620]/20 border-y border-[#142620]/20">
                {AUDIT_ROWS.map((row) => (
                  <div key={row.axis} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
                    <div className="md:col-span-3 font-serif text-2xl text-[#142620]">{row.axis}</div>
                    <div className="md:col-span-4 text-sm text-[#634C22] leading-relaxed">{row.conventional}</div>
                    <div className="md:col-span-5 text-sm sm:text-base text-[#142620] font-medium leading-relaxed flex items-start gap-2.5">
                      <Check className="w-4 h-4 mt-1 text-[#634C22] flex-shrink-0" />
                      <span>{row.regal}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Typographic 5-Step Sequence */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 pt-6">
              {SEQUENCE_STEPS.map((st) => (
                <div key={st.num} className="border-t border-[#142620]/30 pt-4 space-y-1.5">
                  <div className="font-mono text-xs text-[#634C22]">{st.num}</div>
                  <div className="font-serif text-lg text-[#142620]">{st.title}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================================
            6. ACTION: ARCHITECTURAL COMMISSION BRIEF (Zero Boxed Form Card)
            ===================================================================== */}
        <section
          id="commission"
          aria-labelledby="commission-heading"
          className="bg-[#091410] text-[#F5F1E8] py-28 md:py-40 px-5 sm:px-8 border-t border-white/10"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <h2
                id="commission-heading"
                className="font-serif text-4xl sm:text-6xl text-[#F5F1E8] font-normal leading-[1.05]"
              >
                Structure Your Land Mandate
              </h2>
              <p className="text-base text-[#C7D0C7] leading-relaxed max-w-md">
                Confidential review for institutional acquisitions, Collector NA conversions, and SPV transfers across Nashik and Thane, Maharashtra.
              </p>
              <div className="pt-4 border-t border-white/15 space-y-2 text-xs font-mono uppercase tracking-wider text-[#E1C58E]">
                <div>REGAL Group Practice · Est. 1994</div>
                <div className="text-[#C7D0C7]">Counsel Names Disclosed Upon Engagement</div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {formStatus === "submitted" ? (
                <div role="status" aria-live="polite" className="border-l-2 border-[#E1C58E] pl-6 py-2 space-y-4">
                  <div className="text-xs font-mono uppercase text-[#E1C58E]">
                    Prototype Reference · {refCode}
                  </div>
                  <p className="font-serif text-3xl text-[#F5F1E8]">Brief Prepared for Counsel Review</p>
                  <p className="text-sm text-[#C7D0C7] leading-relaxed">
                    Parameters for <strong className="text-white">{entityName}</strong> ({corridorText}) have been staged locally in this frontend preview.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormStatus("idle");
                      setEntityName("");
                      setContact("");
                      setCorridorText("");
                      setFormErrors({});
                    }}
                    className="min-h-[44px] px-6 py-2 rounded-full border border-white/25 text-xs font-mono uppercase text-[#E1C58E] hover:border-[#E1C58E] transition-colors"
                  >
                    New Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} noValidate className="space-y-6 text-sm">
                  <div>
                    <label htmlFor="aw-entity" className="block text-xs font-mono uppercase tracking-wider text-[#E1C58E] mb-2">
                      Principal Name or Legal Entity *
                    </label>
                    <input
                      id="aw-entity"
                      type="text"
                      value={entityName}
                      onChange={(e) => {
                        setEntityName(e.target.value);
                        if (formErrors.entityName) setFormErrors((p) => ({ ...p, entityName: undefined }));
                      }}
                      placeholder="Organization or family office"
                      className="w-full min-h-[46px] bg-transparent border-b border-white/25 py-2 text-[#F5F1E8] placeholder:text-[#C7D0C7]/45 focus:outline-none focus:border-[#E1C58E] transition-colors"
                    />
                    {formErrors.entityName && <p className="mt-1.5 text-xs text-[#F4B8A8]">{formErrors.entityName}</p>}
                  </div>

                  <div>
                    <label htmlFor="aw-contact" className="block text-xs font-mono uppercase tracking-wider text-[#E1C58E] mb-2">
                      Direct Email or Telephone *
                    </label>
                    <input
                      id="aw-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (formErrors.contact) setFormErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder="counsel@entity.com or telephone"
                      className="w-full min-h-[46px] bg-transparent border-b border-white/25 py-2 text-[#F5F1E8] placeholder:text-[#C7D0C7]/45 focus:outline-none focus:border-[#E1C58E] transition-colors"
                    />
                    {formErrors.contact && <p className="mt-1.5 text-xs text-[#F4B8A8]">{formErrors.contact}</p>}
                  </div>

                  <div>
                    <label htmlFor="aw-corridor" className="block text-xs font-mono uppercase tracking-wider text-[#E1C58E] mb-2">
                      Corridor / Tehsil &amp; Acreage *
                    </label>
                    <input
                      id="aw-corridor"
                      type="text"
                      value={corridorText}
                      onChange={(e) => {
                        setCorridorText(e.target.value);
                        if (formErrors.corridorText) setFormErrors((p) => ({ ...p, corridorText: undefined }));
                      }}
                      placeholder="e.g. 150 Acres, Sinnar-Nashik or Bhiwandi-Thane"
                      className="w-full min-h-[46px] bg-transparent border-b border-white/25 py-2 text-[#F5F1E8] placeholder:text-[#C7D0C7]/45 focus:outline-none focus:border-[#E1C58E] transition-colors"
                    />
                    {formErrors.corridorText && <p className="mt-1.5 text-xs text-[#F4B8A8]">{formErrors.corridorText}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className="min-h-[52px] inline-flex items-center gap-3 px-8 py-3 rounded-full bg-[#E1C58E] text-[#091410] text-xs font-bold uppercase tracking-wider hover:bg-[#F5F1E8] disabled:opacity-60 transition-colors mt-2"
                  >
                    <span>{formStatus === "submitting" ? "Staging Brief..." : "Submit Confidential Inquiry"}</span>
                    {formStatus !== "submitting" && <ArrowUpRight className="w-4 h-4" />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          MINIMAL EDITORIAL FOOTER
          ===================================================================== */}
      <footer className="bg-[#091410] text-[#F5F1E8] border-t border-white/10 py-14 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <RegalCrestSVG className="w-8 h-8" stroke="#E1C58E" />
            <div>
              <div className="font-serif text-lg">Regal Land Clinic</div>
              <div className="text-xs font-mono text-[#C7D0C7]">REGAL Group · Nashik &amp; Thane</div>
            </div>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-xs font-mono uppercase tracking-wider text-[#C7D0C7]">
            <Link href="/idea-1" className="hover:text-[#E1C58E]">Idea 1</Link>
            <Link href="/idea-2" className="hover:text-[#E1C58E]">Idea 2</Link>
            <Link href="/idea-3" className="hover:text-[#E1C58E]">Idea 3</Link>
            <Link href="/ui" className="hover:text-[#E1C58E]">UI Manual</Link>
            <Link href="/" className="hover:text-[#E1C58E]">Gateway</Link>
          </nav>
        </div>
      </footer>

      {/* =====================================================================
          BOTTOM-LEFT PRELOADER SWITCHER DOCK (1, 2, 3, 4)
          ===================================================================== */}
      <PreloaderDock
        preloaderMode={preloaderMode}
        onSelectPreloader={handleReplayPreloader}
        dockId="idea4-aw"
      />

      {/* =====================================================================
          BOTTOM-RIGHT ROUTE NAVIGATION DOCK (1, 2, 3, 4, UI, Home)
          ===================================================================== */}
      <div
        className="fixed bottom-5 right-5 z-40"
        onMouseEnter={openRightDock}
        onMouseLeave={closeRightDock}
      >
        <div
          className={`flex flex-col items-end border backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            rightDockExpanded
              ? "p-3 rounded-[22px] bg-[#0C1B16]/95 border-[#B49A68]/50 shadow-2xl gap-1.5"
              : "p-1.5 rounded-[28px] bg-[#0A1713]/92 border-[#B49A68]/35 shadow-lg gap-1.5"
          }`}
        >
          <AnimatePresence initial={false}>
            {rightDockExpanded && (
              <motion.div
                key="right-dock-header"
                initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="w-full overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-2 mb-1 px-1">
                  <button
                    type="button"
                    onClick={() => setRightDockExpanded(false)}
                    aria-label="Collapse directions panel"
                    className="md:hidden min-h-[44px] min-w-[44px] -my-2 -ml-2 flex items-center justify-center rounded-lg text-[#C7D0C7] hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E1C58E] whitespace-nowrap ml-auto">
                    Explore Directions
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {RIGHT_DOCK_ROUTES.map((item, idx) => {
            const isHovered = rightDockExpanded && hoveredRightIdx === item.id;
            const badgeNode = (
              <span
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 transition-transform duration-300 ${
                  item.current
                    ? "bg-[#B49A68] text-[#172C26]"
                    : "bg-[#12241E] text-[#E1C58E] border border-white/10 group-hover:scale-105"
                }`}
              >
                {item.badge === "home" ? <Home className="w-4 h-4" /> : item.badge}
              </span>
            );

            const labelNode = (
              <AnimatePresence initial={false}>
                {rightDockExpanded && (
                  <motion.span
                    key={`right-label-${item.id}`}
                    initial={shouldReduceMotion ? false : { width: 0, opacity: 0, x: 8 }}
                    animate={{ width: "auto", opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? undefined : { width: 0, opacity: 0, x: 6 }}
                    transition={{ duration: 0.24, delay: idx * 0.025, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 overflow-hidden whitespace-nowrap"
                  >
                    <span className="flex items-center justify-between gap-3 pl-2 pr-3 min-w-[178px]">
                      <span className={`text-xs ${item.current ? "font-bold text-[#F2EEE5]" : "font-medium text-[#EAE4D7]"}`}>
                        {item.label}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-[#E1C58E]">
                        {item.status}
                      </span>
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            );

            const rowClasses = `group relative flex items-center justify-end min-h-[44px] min-w-[44px] p-1 transition-all duration-300 ${
              rightDockExpanded
                ? `w-full rounded-xl pl-1.5 ${item.current ? "bg-[#152B23] border border-[#B49A68]/45" : "border border-transparent"}`
                : "justify-center rounded-full border border-transparent"
            }`;

            if (item.current) {
              return (
                <div
                  key={item.id}
                  role="status"
                  onMouseEnter={() => setHoveredRightIdx(item.id)}
                  aria-label={`${item.label} Current Page`}
                  className={rowClasses}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="idea4-aw-right-glide"
                      transition={pillSpring}
                      className="absolute inset-0 rounded-xl bg-white/[0.06] border border-[#B49A68]/35 pointer-events-none"
                    />
                  )}
                  {labelNode}
                  {badgeNode}
                </div>
              );
            }

            return (
              <div key={item.id} className="w-full flex justify-end">
                <Link
                  href={item.href}
                  onMouseEnter={() => setHoveredRightIdx(item.id)}
                  onFocus={openRightDock}
                  aria-label={item.label}
                  className={rowClasses}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="idea4-aw-right-glide"
                      transition={pillSpring}
                      className="absolute inset-0 rounded-xl bg-white/[0.08] border border-[#B49A68]/35 pointer-events-none"
                    />
                  )}
                  {labelNode}
                  {badgeNode}
                </Link>
              </div>
            );
          })}

          {!rightDockExpanded && (
            <button
              type="button"
              onClick={openRightDock}
              aria-label="Expand route directions"
              className="md:hidden min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center bg-[#081310] text-[#E1C58E] border border-white/15"
            >
              <Plus className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
