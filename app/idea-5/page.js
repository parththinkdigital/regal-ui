"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { MasterPreloader, PreloaderDock } from "@/components/PreloaderSuite";
import "./studio.css";

const FORENSIC_CHECKS = [
  {
    id: "index2",
    label: "Sub-Registrar Index II",
    tag: "30 yrs",
    detail:
      "Continuous 30-year chain of sale deeds, mortgages, and partition decrees audited physically across tehsil sub-registrar indexes.",
  },
  {
    id: "satbara",
    label: "7/12 & Ferfar Lineage",
    tag: "Verified",
    detail:
      "Every agricultural occupant extract and mutation entry reconciled backward to eliminate unrecorded co-owner shares.",
  },
  {
    id: "tribal",
    label: "Tribal Sec. 36A & BTAL 63",
    tag: "Statute",
    detail:
      "Screening under Maharashtra tenancy and tribal transfer restrictions confirms alienation eligibility prior to token advance.",
  },
  {
    id: "lispendens",
    label: "Court Lis Pendens Check",
    tag: "Cleared",
    detail:
      "District revenue tribunals, civil suites, and revenue appeals reviewed across survey numbers prior to escrow execution.",
  },
];

const AUTHORITIES = [
  {
    code: "Collector NA",
    detail:
      "Section 44 Non-Agricultural conversion order for industrial, warehousing, or township land use.",
  },
  {
    code: "MMRDA & TMC",
    detail:
      "Metropolitan regional zoning clearance, buffer compliance, and infrastructure access endorsements across Thane.",
  },
  {
    code: "NHAI & MSRDC",
    detail:
      "Deeded highway access permissions and setback alignments along NH-160 and major freight links.",
  },
  {
    code: "MIDC",
    detail:
      "Proximity clearances and effluent corridor alignment near notified industrial estates in Sinnar and Nashik.",
  },
  {
    code: "MPCB & SEIAA",
    detail:
      "Environmental screening, consent to establish, and baseline site assessments filed concurrently with NA approvals.",
  },
  {
    code: "MahaRERA",
    detail:
      "Project registration readiness for plotted layouts and phased urban institutional deployments.",
  },
];

const CORRIDORS = [
  {
    id: "mumbai-nashik",
    name: "Mumbai to Nashik",
    badge: "Bhiwandi Logistics Belt",
    badgeTone: "doc-pill--green",
    scale: "50 to 500+ acres",
    authorities: "Collector NA, NHAI NH-160, MPCB, MMRDA",
    titleTrace: "30-year Sub-Registrar Index II, 7/12 and Ferfar audit",
    surveySpec: "Centimeter DGPS terrain map locked to TILR Mojni bounds",
    summary:
      "Large industrial and warehousing consolidation along NH-160 combining deep title forensics, highway frontage NOCs, and environmental consents.",
    image: "/video/opt/land-poster.webp",
    alt: "Aerial photograph of contiguous warehousing parcels along Mumbai to Nashik corridor",
    caption: "Survey block verified along NH-160 logistics influence zone.",
  },
  {
    id: "nashik-sinnar",
    name: "Nashik to Sinnar",
    badge: "Industrial Cluster",
    badgeTone: "doc-pill--blue",
    scale: "150 to 250 acres",
    authorities: "MIDC liaison, SEIAA Maharashtra, Collector NA",
    titleTrace: "30-year chain, Tribal Sec. 36A and BTAL Sec. 63 verification",
    surveySpec: "Consolidated TILR Mojni boundary plan across adjacent holdings",
    summary:
      "Manufacturing estate assembly aligning MIDC proximity clearances, pollution board consents, and single-perimeter revenue demarcation.",
    image: "/video/opt/earth-poster.webp",
    alt: "Contiguous industrial plain photographed near Sinnar industrial corridor",
    caption: "Sinnar plain parcel envelope consolidated for manufacturing.",
  },
  {
    id: "thane-kalyan",
    name: "Thane to Kalyan",
    badge: "Metropolitan Township",
    badgeTone: "doc-pill--amber",
    scale: "300 to 450 acres",
    authorities: "UDCPR Regional Plan, TMC, Buffer NOCs, MahaRERA",
    titleTrace: "Full sub-registrar trace paired with court lis pendens search",
    surveySpec: "High-precision contour geometry and deeded public road width",
    summary:
      "Mixed-use and urban township structuring calibrated under UDCPR FSI yield norms for institutional phased deployment.",
    image: "/video/opt/land-poster.webp",
    alt: "Metropolitan edge acreage along the Thane to Kalyan belt",
    caption: "Metropolitan acreage mapped for phased UDCPR regional yield.",
  },
];

const PROTOCOL_STAGES = [
  {
    num: "01",
    short: "Forensics",
    title: "Thirty-year archival title trace",
    summary:
      "Physical searches across tehsil archives verify Index II chains, 7/12 extracts, Ferfar entries, and court records before any capital commits.",
    deliverable: "Certified 30-Year Search Report & Tenancy Audit",
  },
  {
    num: "02",
    short: "DGPS Survey",
    title: "Centimeter DGPS and TILR Mojni lock",
    summary:
      "Drone and satellite perimeter mapping reconciles physical bund lines against official revenue sheets, closing orphan strips.",
    deliverable: "Signed TILR Mojni Sheet & Access Covenant",
  },
  {
    num: "03",
    short: "NA Sanctions",
    title: "Parallel Collector NA and agency consents",
    summary:
      "Section 44 NA orders, NHAI highway NOCs, MPCB, and SEIAA Maharashtra filings execute concurrently under one project calendar.",
    deliverable: "Section 44 NA Sanad & Consolidated NOC File",
  },
  {
    num: "04",
    short: "Assembly",
    title: "Coordinated multi-owner escrow buyouts",
    summary:
      "Adjacent fragmented agricultural plots close in synchronized tranches to prevent holdouts and speculative escalation.",
    deliverable: "Executed Contiguous Conveyance Chain",
  },
  {
    num: "05",
    short: "SPV Vesting",
    title: "UDCPR FSI modeling and clean exit",
    summary:
      "Developable FSI/TDR envelopes vest inside project-ready Special Purpose Vehicles ready for immediate institutional groundbreak.",
    deliverable: "Turnkey Bankable SPV Envelope",
  },
];

const FAQS = [
  {
    q: "What revenue and legal records are verified before earnest money moves?",
    a: "We inspect thirty years of Sub-Registrar Index II filings, 7/12 Satbara lineage, Ferfar mutation entries, Tribal Section 36A status, BTAL Section 63 clearances, and pending civil or revenue tribunal dockets.",
  },
  {
    q: "Which Maharashtra authorities does Regal Land Clinic coordinate directly?",
    a: "Our advisory desks handle District Collector Section 44 NA sanctions, MMRDA, TMC, NMC, NMRDA, MIDC proximity clearances, MPCB consents, NHAI access approvals, SEIAA Maharashtra, and MahaRERA filings.",
  },
  {
    q: "How do you prevent holdouts when assembling multiple smallholder parcels?",
    a: "Adjoining owners are onboarded discreetly under synchronized escrow schedules tied to verified perimeter surveys, ensuring clean contiguous conveyance on closing day.",
  },
  {
    q: "Why work with one institutional firm rather than separate regional brokers?",
    a: "Split legal counsel, local aggregators, and liaison consultants fracture accountability and stall deals between offices. One house governs title, survey, buyout, NA order, and SPV handover end-to-end.",
  },
];

function RegalMark() {
  return (
    <svg viewBox="100 95 560 580" width="20" height="20" className="doc-brand-mark" fill="none" aria-hidden="true">
      <g fill="currentColor" stroke="currentColor" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round">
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

function PlayPauseSvg({ playing }) {
  if (playing) {
    return (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="3" y="2.5" width="3.5" height="11" fill="currentColor" />
        <rect x="9.5" y="2.5" width="3.5" height="11" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" />
    </svg>
  );
}

const CLINIC_CASES = [
  {
    code: "CASE 01",
    title: "Broken Ancestral Mutation Chain",
    context: "145-acre agricultural belt parcel flagged during lender diligence.",
    before:
      "Missing 1996 partition deed, unrecorded heir claims on 7/12 extracts, and unresolved revenue entry gaps.",
    after:
      "30-year tehsil Index II reconstruction, executed registered release deeds, and verified escrow chain.",
  },
  {
    code: "CASE 02",
    title: "Fragmented NH-160 Logistics Holdout",
    context: "19 adjoining smallholdings needed for continuous warehousing.",
    before:
      "Isolated plots lacking highway frontage access and mismatched physical bund fences against old village maps.",
    after:
      "Synchronized multi-owner buyout tranches locked to centimeter DGPS surveys and NHAI access covenants.",
  },
  {
    code: "CASE 03",
    title: "Stalled NA & Multi-Agency Sanctions",
    context: "Manufacturing campus blocked across revenue and pollution desks.",
    before:
      "Sequential filings bounced between District Collector, MPCB, and regional town planning for months.",
    after:
      "Single-window Section 44 NA Sanad, MMRDA/MIDC clearance, and SEIAA environmental filing under one timeline.",
  },
];

const SECTORS = [
  {
    id: "warehousing",
    title: "Grade-A Logistics & 3PL Parks",
    zone: "NH-160 & Bhiwandi Belt",
    detail:
      "High-load industrial pads verified for wide container approaches, NHAI clearances, and rapid warehousing conversion.",
  },
  {
    id: "manufacturing",
    title: "Industrial & Manufacturing Estates",
    zone: "Nashik & Sinnar Cluster",
    detail:
      "Contiguous non-agricultural envelopes coordinated with MIDC proximity norms and MPCB environmental consents.",
  },
  {
    id: "township",
    title: "Integrated Townships & Mixed-Use",
    zone: "Thane & Kalyan Growth Belt",
    detail:
      "Master-planned urban acreage modeled under Maharashtra UDCPR norms with full FSI/TDR yield validation.",
  },
  {
    id: "consortia",
    title: "Family Offices & Land Consortia",
    zone: "Joint Development & Aggregation",
    detail:
      "Discreet title remediation and transparent multi-holder buyouts turning idle holdings into institutional assets.",
  },
];

function PlusMinusSvg({ open }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 8H13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      {!open && <path d="M8 2.5V13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
    </svg>
  );
}

function HomeSvg({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" className={className} fill="none" aria-hidden="true">
      <path
        d="M2.5 7L8 2.5L13.5 7V13.5H9.5V9.5H6.5V13.5H2.5V7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusSvg({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" className={className} fill="none" aria-hidden="true">
      <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseSvg({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" className={className} fill="none" aria-hidden="true">
      <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const RIGHT_DOCK_ROUTES = [
  { id: "idea-1", href: "/idea-1", badge: "1", label: "Idea 1 (Portal)", status: "Live" },
  { id: "idea-2", href: "/idea-2", badge: "2", label: "Idea 2 (Clinic)", status: "Live" },
  { id: "idea-3", href: "/idea-3", badge: "3", label: "Idea 3 (Editorial)", status: "Live" },
  { id: "idea-4", href: "/idea-4", badge: "4", label: "Idea 4 (Monolith)", status: "Live" },
  { id: "idea-5", href: "/idea-5", badge: "5", label: "Idea 5 (Dossier)", status: "Active", current: true },
  { id: "ui", href: "/ui", badge: "UI", label: "Brand UI Manual", status: "Spec" },
  { id: "home", href: "/", badge: "home", label: "Home Gateway", status: "Hub" },
];

export default function Idea5Page() {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef(null);
  const logoTargetRef = useRef(null);
  const orgRef = useRef(null);
  const emailRef = useRef(null);

  const [shot, setShot] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [activeCheckIdx, setActiveCheckIdx] = useState(0);
  const [activeAuthIdx, setActiveAuthIdx] = useState(0);
  const [activeBeltIdx, setActiveBeltIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [planScale, setPlanScale] = useState("75-200");
  const [planZone, setPlanZone] = useState("agricultural");
  const [planHolders, setPlanHolders] = useState("multi");
  const [preloaderMode, setPreloaderMode] = useState(4);
  const [replayMode, setReplayMode] = useState(null);
  const [replayRunId, setReplayRunId] = useState(0);
  const [rightDockExpanded, setRightDockExpanded] = useState(false);
  const [hoveredRightIdx, setHoveredRightIdx] = useState(null);
  const rightDockTimerRef = useRef(null);

  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [errors, setErrors] = useState({});
  const [statusMsg, setStatusMsg] = useState("");

  const activeBelt = CORRIDORS[activeBeltIdx];
  const activeStage = PROTOCOL_STAGES[activeStageIdx];

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (typeof window === "undefined") return;
      const p = parseInt(new URLSearchParams(window.location.search).get("preloader") || "", 10);
      if (p >= 1 && p <= 4) {
        setPreloaderMode(p);
        setReplayMode(p);
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPlaying(false);
        videoRef.current?.pause();
      }
    });
    const onKey = (e) => {
      if (e.key === "Escape") setRightDockExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKey);
      if (rightDockTimerRef.current) clearTimeout(rightDockTimerRef.current);
    };
  }, []);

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

  const toggleVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play().catch(() => {});
      setPlaying(true);
    }
  };

  const triggerPreloader = (m) => {
    setPreloaderMode(m);
    setReplayMode(m);
    setReplayRunId((n) => n + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (org.trim().length < 2) nextErrors.org = "Enter your organization or landholder name.";
    if (!email.includes("@") || email.trim().length < 5) {
      nextErrors.email = "Enter a valid work email (name@company.com).";
    }
    setErrors(nextErrors);

    if (nextErrors.org) {
      setStatusMsg(nextErrors.org);
      orgRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      setStatusMsg(nextErrors.email);
      emailRef.current?.focus();
      return;
    }

    if (!e.currentTarget.dataset.endpoint) {
      setStatusMsg("Validation checked locally: connect a form endpoint to submit live briefs.");
    }
  };

  const easeCfg = shouldReduceMotion ? { duration: 0.01 } : { duration: 0.24, ease: [0.16, 1, 0.3, 1] };

  return (
    <div>
      {replayMode !== null && (
        <MasterPreloader
          mode={replayMode}
          runId={replayRunId}
          logoTargetRef={logoTargetRef}
          onIntroEnd={() => {}}
          onLanded={() => setReplayMode(null)}
        />
      )}

      <div className="doc-ambient" aria-hidden="true" />

      {/* STICKY EDITORIAL NAV */}
      <header className="doc-nav-wrap">
        <div className="doc-container">
          <nav className="doc-nav" aria-label="Primary">
            <Link href="/" className="doc-brand" aria-label="Regal Land Clinic Gateway">
              <RegalMark />
              <span ref={logoTargetRef}>Regal Land Clinic</span>
            </Link>

            <div className="doc-nav-links">
              <a href="#capabilities">Capabilities</a>
              <a href="#transformation">Transformations</a>
              <a href="#sectors">Sectors</a>
              <a href="#corridors">Corridors</a>
              <a href="#planner">Planner</a>
              <a href="#protocol">Protocol</a>
            </div>

            <div className="doc-nav-right">
              <span className="doc-pill doc-pill--green">Est. 1994</span>
              <a href="#mandate" className="doc-btn">
                Request Brief
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* 1. FULL-BLEED DRONE BACKGROUND HERO */}
        <section className="doc-hero" aria-labelledby="doc-hero-title">
          <video
            key={`aerial-${shot}`}
            ref={videoRef}
            className="doc-hero-video"
            autoPlay={playing}
            muted
            loop
            playsInline
            poster={shot === 1 ? "/video/opt/land-poster.webp" : "/video/opt/earth-poster.webp"}
            width="1280"
            height="720"
            onCanPlay={() => {
              if (playing) videoRef.current?.play().catch(() => {});
            }}
          >
            <source
              src={shot === 1 ? "/video/land-1.mp4" : "/video/land-2.mp4"}
              type="video/mp4"
            />
          </video>

          <div className="doc-hero-scrim" aria-hidden="true" />

          <div className="doc-container doc-hero-inner">
            <div className="doc-hero-copy">
              <span className="doc-pill doc-pill--glass">Maharashtra Industrial Land</span>

              <h1 id="doc-hero-title" className="doc-serif-h1">
                Raw parcels cleared into sovereign estates.
              </h1>

              <p className="doc-hero-lead">
                Single-window 30-year title forensics, statutory NA clearances, and parcel assembly across Nashik and Thane.
              </p>

              <div className="doc-hero-actions">
                <a href="#mandate" className="doc-btn doc-btn--hero-primary">
                  Initiate Mandate
                </a>
                <a href="#corridors" className="doc-btn doc-btn--hero-ghost">
                  Explore 3 Corridors
                </a>
              </div>
            </div>

            <div className="doc-hero-footer">
              <div className="doc-metrics-strip">
                <div className="doc-metric">
                  <strong>8,000+</strong>
                  <span>Acres Governed</span>
                </div>
                <div className="doc-metric">
                  <strong>200+</strong>
                  <span>Cleared Projects</span>
                </div>
                <div className="doc-metric">
                  <strong>30 Yrs</strong>
                  <span>Revenue Trace Depth</span>
                </div>
              </div>

              <div className="doc-cinema-bar">
                <div className="doc-cinema-meta">
                  <span className="doc-kbd doc-kbd--glass">AERIAL 0{shot}</span>
                  <span>
                    {shot === 1 ? "Nashik corridor survey footage" : "Highway boundary pass"}
                  </span>
                </div>

                <div className="doc-cinema-controls">
                  <button
                    type="button"
                    className="doc-mini-btn"
                    data-active={shot === 1}
                    aria-pressed={shot === 1}
                    onClick={() => setShot(1)}
                  >
                    Drone 1
                  </button>
                  <button
                    type="button"
                    className="doc-mini-btn"
                    data-active={shot === 2}
                    aria-pressed={shot === 2}
                    onClick={() => setShot(2)}
                  >
                    Drone 2
                  </button>
                  <button
                    type="button"
                    className="doc-mini-btn"
                    aria-pressed={!playing}
                    onClick={toggleVideo}
                  >
                    <PlayPauseSvg playing={playing} />
                    <span>{playing ? "Pause" : "Play"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FLAT DOCUMENT BENTO WORKSPACE */}
        <section id="capabilities" className="doc-section doc-section--ruled" aria-labelledby="cap-title">
          <div className="doc-container">
            <div className="doc-section-head">
              <h2 id="cap-title" className="doc-serif-h2">
                Resolved cleanly before capital commits.
              </h2>
              <p className="doc-section-sub">
                Four integrated disciplines operating inside one accountable house under REGAL Group.
              </p>
            </div>

            <div className="doc-bento">
              {/* Wide Tile 1: Live Interactive Forensic Dossier */}
              <article className="doc-card doc-card--wide">
                <div className="doc-card-head">
                  <span className="doc-pill doc-pill--green">Title Forensics</span>
                  <h3>Pre-Escrow Archival Verification</h3>
                  <p>
                    Click any statutory search item below to inspect what our revenue researchers validate before earnest money moves.
                  </p>
                </div>

                <div className="doc-audit-sheet">
                  <div className="doc-audit-chrome">
                    <div className="doc-window-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="doc-kbd">DOSSIER // PRE-ESCROW</span>
                  </div>

                  <div className="doc-audit-list">
                    {FORENSIC_CHECKS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        className="doc-audit-btn"
                        data-active={activeCheckIdx === idx}
                        onClick={() => setActiveCheckIdx(idx)}
                      >
                        <span>{item.label}</span>
                        <span className="doc-kbd">{item.tag}</span>
                      </button>
                    ))}
                  </div>

                  <div className="doc-audit-detail">
                    {FORENSIC_CHECKS[activeCheckIdx].detail}
                  </div>
                </div>
              </article>

              {/* Narrow Tile 2: Statutory Authorities Explorer */}
              <article className="doc-card doc-card--narrow">
                <div className="doc-card-head">
                  <span className="doc-pill doc-pill--blue">Regulatory Desk</span>
                  <h3>Collector NA &amp; Multi-Agency NOCs</h3>
                  <p>
                    Parallel approvals tracked across Maharashtra revenue, planning, and highway authorities.
                  </p>
                </div>

                <div className="doc-chip-grid">
                  {AUTHORITIES.map((auth, idx) => (
                    <button
                      key={auth.code}
                      type="button"
                      className="doc-auth-chip"
                      data-active={activeAuthIdx === idx}
                      onClick={() => setActiveAuthIdx(idx)}
                    >
                      {auth.code}
                    </button>
                  ))}
                </div>

                <div className="doc-auth-note">
                  {AUTHORITIES[activeAuthIdx].detail}
                </div>
              </article>

              {/* Narrow Tile 3: Minimalist Parcel Unification Sketch */}
              <article className="doc-card doc-card--narrow">
                <div className="doc-card-head">
                  <span className="doc-pill doc-pill--amber">Geomatics</span>
                  <h3>DGPS Contour &amp; TILR Mojni Lock</h3>
                  <p>
                    Adjacent rural plots reconciled to eliminate orphan strips and lock deeded highway approach roads.
                  </p>
                </div>

                <div className="doc-survey-sketch">
                  <svg viewBox="0 0 360 130" width="100%" height="130" fill="none" aria-label="Diagram showing separate survey numbers unified into one contiguous perimeter">
                    <rect x="8" y="14" width="96" height="46" stroke="#D4D2CC" strokeWidth="1" strokeDasharray="3 3" />
                    <rect x="8" y="68" width="96" height="46" stroke="#D4D2CC" strokeWidth="1" strokeDasharray="3 3" />
                    <text x="20" y="41" fill="#6C7075" fontSize="10" fontFamily="monospace">SURVEY 42/A</text>
                    <text x="20" y="95" fill="#6C7075" fontSize="10" fontFamily="monospace">SURVEY 42/B</text>
                    <path d="M120 64H158" stroke="#1A1D1F" strokeWidth="1.2" />
                    <path d="M153 59L159 64L153 69" stroke="#1A1D1F" strokeWidth="1.2" />
                    <rect x="174" y="14" width="176" height="100" rx="4" fill="#EDF3EC" stroke="#346538" strokeWidth="1.5" />
                    <text x="192" y="54" fill="#346538" fontSize="11" fontFamily="monospace" fontWeight="600">UNIFIED SPV BLOCK</text>
                    <text x="192" y="72" fill="#3A3F45" fontSize="10" fontFamily="monospace">DGPS + TILR MOJNI VERIFIED</text>
                    <line x1="174" y1="96" x2="350" y2="96" stroke="#346538" strokeWidth="1" strokeDasharray="2 2" />
                    <text x="192" y="109" fill="#346538" fontSize="9" fontFamily="monospace">DEEDED NH-160 FRONTAGE</text>
                  </svg>
                </div>
              </article>

              {/* Wide Tile 4: Governance Contrast & SPV Vesting */}
              <article className="doc-card doc-card--wide">
                <div className="doc-card-head">
                  <span className="doc-pill doc-pill--red">Single Accountability</span>
                  <h3>UDCPR FSI Yield &amp; Turnkey SPV Vesting</h3>
                  <p>
                    Over 200 completed mandates structured inside bankable Special Purpose Vehicles without third-party friction.
                  </p>
                </div>

                <div className="doc-spv-split">
                  <div className="doc-spv-col">
                    <strong>Conventional Aggregation</strong>
                    <p>
                      Four separate brokers, shallow 13-year checks, stalled MPCB/Collector files, and unexpected boundary holdouts.
                    </p>
                  </div>
                  <div className="doc-spv-col doc-spv-col--regal">
                    <strong>Regal Land Clinic SPV</strong>
                    <p>
                      Continuous 30-year title clearance, parallel NA orders, coordinated escrow buyouts, and immediate development vesting.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 3. DIAGNOSTIC TRANSFORMATIONS (BEFORE VS AFTER) */}
        <section id="transformation" className="doc-section doc-section--ruled" aria-labelledby="trans-title">
          <div className="doc-container">
            <div className="doc-section-head">
              <h2 id="trans-title" className="doc-serif-h2">
                From Stalled Parcel to Cleared Sovereign Asset
              </h2>
              <p className="doc-section-sub">
                Representative title, survey, and statutory bottlenecks resolved prior to capital deployment.
              </p>
            </div>

            <div className="doc-cases-stack">
              {CLINIC_CASES.map((item) => (
                <article key={item.code} className="doc-case-row">
                  <div className="doc-case-title">
                    <span className="doc-kbd">{item.code}</span>
                    <h3>{item.title}</h3>
                    <p>{item.context}</p>
                  </div>

                  <div className="doc-case-box doc-case-box--before">
                    <span className="doc-pill doc-pill--red">Initial Stalled State</span>
                    <p>{item.before}</p>
                  </div>

                  <div className="doc-case-box doc-case-box--after">
                    <span className="doc-pill doc-pill--green">Cleared Institutional Outcome</span>
                    <p>{item.after}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. INSTITUTIONAL SECTORS SERVED */}
        <section id="sectors" className="doc-section doc-section--ruled" aria-labelledby="sec-title">
          <div className="doc-container">
            <div className="doc-section-head">
              <h2 id="sec-title" className="doc-serif-h2">
                Institutional Sectors &amp; Land Classes
              </h2>
              <p className="doc-section-sub">
                Structured land mandates tailored to asset class, zoning regime, and regional corridor.
              </p>
            </div>

            <div className="doc-sectors-grid">
              {SECTORS.map((sec, idx) => (
                <article key={sec.id} className="doc-sector-card">
                  <div className="doc-sector-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                      {idx === 0 && <rect x="3" y="5" width="14" height="10" stroke="currentColor" strokeWidth="1.5" />}
                      {idx === 1 && <path d="M3 16V8L8 11V7L13 10V4H17V16H3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />}
                      {idx === 2 && <path d="M3 16H17M5 16V6H10V16M10 10H15V16" stroke="currentColor" strokeWidth="1.5" />}
                      {idx === 3 && <path d="M4 7H16M4 13H16M8 3V17" stroke="currentColor" strokeWidth="1.5" />}
                    </svg>
                  </div>
                  <span className="doc-pill doc-pill--blue">{sec.zone}</span>
                  <h3>{sec.title}</h3>
                  <p>{sec.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CORRIDOR WORKSPACE */}
        <section id="corridors" className="doc-section doc-section--ruled" aria-labelledby="corr-title">
          <div className="doc-container">
            <div className="doc-section-head">
              <div>
                <h2 id="corr-title" className="doc-serif-h2">
                  Active Maharashtra Corridors
                </h2>
              </div>

              <div className="doc-seg-bar" role="tablist" aria-label="Corridor selector">
                {CORRIDORS.map((belt, idx) => (
                  <button
                    key={belt.id}
                    id={`corridor-tab-${belt.id}`}
                    type="button"
                    role="tab"
                    aria-selected={activeBeltIdx === idx}
                    aria-controls={`corridor-panel-${belt.id}`}
                    className="doc-seg-btn"
                    onClick={() => setActiveBeltIdx(idx)}
                  >
                    {activeBeltIdx === idx && (
                      <motion.span
                        layoutId="activeCorridorPill"
                        className="doc-seg-pill"
                        transition={easeCfg}
                      />
                    )}
                    {belt.name}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeBelt.id}
                id={`corridor-panel-${activeBelt.id}`}
                role="tabpanel"
                aria-labelledby={`corridor-tab-${activeBelt.id}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={easeCfg}
                className="doc-corr-sheet"
              >
                <div>
                  <span className={`doc-pill ${activeBelt.badgeTone}`}>{activeBelt.badge}</span>
                  <h3 style={{ margin: "12px 0 8px", fontSize: "26px", fontWeight: 600 }}>
                    {activeBelt.name}
                  </h3>
                  <p style={{ margin: "0 0 24px", color: "var(--doc-ink-2)", fontSize: "15px" }}>
                    {activeBelt.summary}
                  </p>

                  <dl className="doc-corr-specs">
                    <div className="doc-spec-row">
                      <dt>Target Acreage</dt>
                      <dd style={{ fontFamily: "var(--doc-font-mono)" }}>{activeBelt.scale}</dd>
                    </div>
                    <div className="doc-spec-row">
                      <dt>Authorities</dt>
                      <dd>{activeBelt.authorities}</dd>
                    </div>
                    <div className="doc-spec-row">
                      <dt>Title Audit</dt>
                      <dd>{activeBelt.titleTrace}</dd>
                    </div>
                    <div className="doc-spec-row">
                      <dt>Survey Spec</dt>
                      <dd>{activeBelt.surveySpec}</dd>
                    </div>
                  </dl>
                </div>

                <figure className="doc-corr-photo">
                  <div className="doc-corr-img-box">
                    <Image
                      src={activeBelt.image}
                      width={1280}
                      height={720}
                      alt={activeBelt.alt}
                    />
                  </div>
                  <figcaption>{activeBelt.caption}</figcaption>
                </figure>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 6. INTERACTIVE STATUTORY SCOPE PLANNER */}
        <section id="planner" className="doc-section doc-section--ruled" aria-labelledby="plan-title">
          <div className="doc-container">
            <div className="doc-section-head">
              <h2 id="plan-title" className="doc-serif-h2">
                Interactive Statutory Scope Planner
              </h2>
              <p className="doc-section-sub">
                Configure footprint, existing zoning, and holder structure to view your required filing docket.
              </p>
            </div>

            <div className="doc-planner-card">
              <div className="doc-planner-controls">
                <div className="doc-control-group">
                  <label>1. Target Footprint Scale</label>
                  <div className="doc-option-row">
                    {[
                      { id: "25-75", label: "25 – 75 Acres" },
                      { id: "75-200", label: "75 – 200 Acres" },
                      { id: "200-500", label: "200 – 500+ Acres" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="doc-opt-btn"
                        data-active={planScale === opt.id}
                        onClick={() => setPlanScale(opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="doc-control-group">
                  <label>2. Current Zoning Classification</label>
                  <div className="doc-option-row">
                    {[
                      { id: "agricultural", label: "Agricultural / Revenue" },
                      { id: "industrial", label: "MIDC / Industrial Influence" },
                      { id: "township", label: "Regional UDCPR Belt" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="doc-opt-btn"
                        data-active={planZone === opt.id}
                        onClick={() => setPlanZone(opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="doc-control-group">
                  <label>3. Ownership Profile</label>
                  <div className="doc-option-row">
                    {[
                      { id: "single", label: "Single / Corporate Holder" },
                      { id: "multi", label: "Multiple Adjacent Farmers" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="doc-opt-btn"
                        data-active={planHolders === opt.id}
                        onClick={() => setPlanHolders(opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="doc-planner-output">
                <span className="doc-pill doc-pill--green">
                  {planScale} Acres · {planHolders === "multi" ? "Consortium Escrow" : "Single Conveyance"}
                </span>
                <h3>Required Regulatory &amp; Forensics Docket</h3>
                <ul className="doc-docket-list">
                  <li>
                    <span className="doc-docket-dot" />
                    <span>30-Year Index II, 7/12 &amp; Ferfar Search</span>
                  </li>
                  <li>
                    <span className="doc-docket-dot" />
                    <span>Centimeter DGPS + TILR Mojni Perimeter</span>
                  </li>
                  {planZone === "agricultural" && (
                    <>
                      <li>
                        <span className="doc-docket-dot" />
                        <span>District Collector Sec. 44 NA Sanad</span>
                      </li>
                      <li>
                        <span className="doc-docket-dot" />
                        <span>Tribal Sec. 36A &amp; BTAL Sec. 63 Screening</span>
                      </li>
                    </>
                  )}
                  {planZone === "industrial" && (
                    <>
                      <li>
                        <span className="doc-docket-dot" />
                        <span>MIDC Proximity &amp; MPCB Consents</span>
                      </li>
                      <li>
                        <span className="doc-docket-dot" />
                        <span>SEIAA Maharashtra Environmental Clearance</span>
                      </li>
                    </>
                  )}
                  {planZone === "township" && (
                    <>
                      <li>
                        <span className="doc-docket-dot" />
                        <span>UDCPR FSI / TDR Yield Modeling</span>
                      </li>
                      <li>
                        <span className="doc-docket-dot" />
                        <span>MMRDA / TMC &amp; MahaRERA Registry</span>
                      </li>
                    </>
                  )}
                  {planScale === "200-500" && (
                    <li>
                      <span className="doc-docket-dot" />
                      <span>NHAI NH-160 Frontage &amp; Approach NOC</span>
                    </li>
                  )}
                  {planHolders === "multi" && (
                    <li>
                      <span className="doc-docket-dot" />
                      <span>Synchronized Multi-Owner Escrow Tranches</span>
                    </li>
                  )}
                  <li>
                    <span className="doc-docket-dot" />
                    <span>Turnkey SPV Entity Vesting Package</span>
                  </li>
                </ul>

                <div style={{ paddingTop: "6px" }}>
                  <a
                    href="#mandate"
                    className="doc-btn"
                    onClick={() =>
                      setBrief(
                        `Scope check: ${planScale} acres (${planZone} zoning, ${planHolders === "multi" ? "multi-owner assembly" : "single-holder conveyance"}).`
                      )
                    }
                  >
                    Pre-fill Mandate Brief
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FIVE-STAGE CLEARANCE TIMELINE */}
        <section id="protocol" className="doc-section doc-section--ruled" aria-labelledby="prot-title">
          <div className="doc-container">
            <div className="doc-section-head">
              <h2 id="prot-title" className="doc-serif-h2">
                Five Stages from Raw Deed to Groundbreak
              </h2>
              <p className="doc-section-sub">
                Select any phase to verify its statutory deliverables.
              </p>
            </div>

            <div className="doc-steps-row" role="tablist" aria-label="Clearance stages">
              {PROTOCOL_STAGES.map((stage, idx) => (
                <button
                  key={stage.num}
                  type="button"
                  role="tab"
                  aria-selected={activeStageIdx === idx}
                  className="doc-step-btn"
                  onClick={() => setActiveStageIdx(idx)}
                >
                  <span className="doc-step-num">STAGE {stage.num}</span>
                  <span className="doc-step-title">{stage.short}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.num}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={easeCfg}
                className="doc-step-detail"
              >
                <div>
                  <h3>{activeStage.title}</h3>
                  <p>{activeStage.summary}</p>
                </div>

                <div className="doc-step-output">
                  <span>Signed Deliverable</span>
                  <strong>{activeStage.deliverable}</strong>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 5. HAIRLINE FAQ & MANDATE INTAKE */}
        <section id="diligence" className="doc-section doc-section--ruled" aria-labelledby="dil-title">
          <div className="doc-container doc-closing-grid">
            <div>
              <h2 id="dil-title" className="doc-serif-h2" style={{ marginBottom: "28px" }}>
                Institutional Diligence FAQ
              </h2>

              <div className="doc-faq-list">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={item.q} className="doc-faq-row">
                      <button
                        type="button"
                        className="doc-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <span className="doc-faq-icon">
                          <PlusMinusSvg open={isOpen} />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={easeCfg}
                            className="doc-faq-answer"
                          >
                            <p>{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <div id="mandate" className="doc-form-card">
              <div>
                <span className="doc-pill doc-pill--green">Nashik &amp; Thane Desks</span>
                <h3 style={{ marginTop: "10px" }}>Initiate Mandate Review</h3>
              </div>

              <div className="doc-desk-pair">
                <div className="doc-desk-pill">
                  <strong>Nashik Desk</strong>
                  <span>Nashik, Maharashtra</span>
                </div>
                <div className="doc-desk-pill">
                  <strong>Thane Desk</strong>
                  <span>Thane, Maharashtra</span>
                </div>
              </div>

              <form data-endpoint="" onSubmit={handleSubmit} noValidate style={{ display: "contents" }}>
                <div className="doc-field">
                  <label htmlFor="doc-org">Organization or Landholder</label>
                  <input
                    id="doc-org"
                    ref={orgRef}
                    type="text"
                    name="organization"
                    autoComplete="organization"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    aria-invalid={Boolean(errors.org)}
                    placeholder="e.g., Horizon Industrial Logistics"
                    required
                  />
                </div>

                <div className="doc-field">
                  <label htmlFor="doc-email">Work Email</label>
                  <input
                    id="doc-email"
                    ref={emailRef}
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="name@company.com"
                    required
                  />
                </div>

                <div className="doc-field">
                  <label htmlFor="doc-brief">Corridor &amp; Target Acreage</label>
                  <textarea
                    id="doc-brief"
                    name="brief"
                    rows={3}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Survey numbers, target corridor, or desired NA status"
                  />
                </div>

                <button type="submit" className="doc-btn" style={{ width: "100%" }}>
                  Request Mandate Dossier
                </button>

                <p className="doc-form-status" aria-live="polite">
                  {statusMsg}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMAL EDITORIAL FOOTER */}
      <footer className="doc-footer">
        <div className="doc-container doc-footer-inner">
          <div className="doc-footer-links">
            <strong style={{ color: "var(--doc-ink)" }}>Regal Land Clinic · REGAL Group</strong>
            <Link href="/">Gateway</Link>
            <Link href="/idea-1">Idea 1</Link>
            <Link href="/idea-2">Idea 2</Link>
            <Link href="/idea-3">Idea 3</Link>
            <Link href="/idea-4">Idea 4</Link>
            <Link href="/ui">Brand UI</Link>
          </div>

          <div className="doc-preloader-strip">
            <span>Preloader Lab:</span>
            {[1, 2, 3, 4].map((m) => (
              <button
                key={m}
                type="button"
                className="doc-num-btn"
                onClick={() => triggerPreloader(m)}
                aria-label={`Preview opening preloader ${m}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* BOTTOM-LEFT PRELOADER SWITCHER DOCK (1, 2, 3, 4) */}
      <PreloaderDock
        preloaderMode={preloaderMode}
        onSelectPreloader={triggerPreloader}
        dockId="idea5-doc"
      />

      {/* BOTTOM-RIGHT ROUTE NAVIGATION DOCK (1, 2, 3, 4, 5, UI, Home) */}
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
                    <CloseSvg className="w-4 h-4" />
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
            const pillSpring = shouldReduceMotion
              ? { duration: 0.01 }
              : { type: "spring", stiffness: 460, damping: 34 };

            const badgeNode = (
              <span
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 transition-transform duration-300 ${
                  item.current
                    ? "bg-[#B49A68] text-[#172C26]"
                    : "bg-[#12241E] text-[#E1C58E] border border-white/10 group-hover:scale-105"
                }`}
              >
                {item.badge === "home" ? <HomeSvg className="w-4 h-4" /> : item.badge}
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
                      layoutId="idea5-doc-right-glide"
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
                      layoutId="idea5-doc-right-glide"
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
              <PlusSvg className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
