"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// =========================================================================
// AUTHORED 1.75PX VECTOR GEOMETRY ICONS (aria-hidden)
// =========================================================================
function IconArrowRight({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function IconArrowLeft({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  );
}

function IconArrowUpRight({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

function IconCheck({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12.5 9.5 17 19 7" />
    </svg>
  );
}

function IconClose({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function IconPlay({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function IconPause({ className = "w-3.5 h-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function IconHome({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h5v-6h4v6h5V9.5" />
    </svg>
  );
}

// =========================================================================
// AUTHENTIC FACETED REGAL MONOGRAM & ARCHITECTURAL DIAGRAMS
// =========================================================================
function RegalFacetedMonogram({
  className = "w-14 h-14",
  strokeRef = null,
  strokeColor = "#E1C58E",
  fillColor = "rgba(180, 154, 104, 0.14)",
}) {
  return (
    <svg
      viewBox="100 95 560 580"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g
        ref={strokeRef}
        stroke={strokeColor}
        strokeWidth="12"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill={fillColor}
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

function ChapterGeometryPlate({ plateId, isIvory }) {
  const strokeMain = isIvory ? "#172C26" : "#E1C58E";
  const strokeAccent = isIvory ? "#594520" : "#B49A68";
  const fillTint = isIvory ? "rgba(23, 44, 38, 0.08)" : "rgba(225, 197, 142, 0.08)";

  return (
    <svg viewBox="0 0 360 112" className="w-full h-auto block" aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="352"
        height="104"
        fill="none"
        stroke={strokeMain}
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      {plateId === "forensics" && (
        <g>
          {[32, 114, 196, 278].map((x, idx) => (
            <g key={x}>
              <rect x={x} y="32" width="54" height="48" fill={fillTint} stroke={strokeMain} strokeWidth="1.5" />
              <line x1={x + 12} y1="50" x2={x + 42} y2="50" stroke={strokeAccent} strokeWidth="1.5" />
              <line x1={x + 12} y1="62" x2={x + 34} y2="62" stroke={strokeMain} strokeOpacity="0.55" strokeWidth="1.2" />
              {idx < 3 && (
                <line x1={x + 54} y1="56" x2={x + 82} y2="56" stroke={strokeAccent} strokeWidth="1.75" />
              )}
            </g>
          ))}
        </g>
      )}
      {plateId === "clearances" && (
        <g>
          <polygon points="30,86 110,26 250,26 330,86" fill={fillTint} stroke={strokeMain} strokeWidth="1.6" />
          <line x1="80" y1="56" x2="280" y2="56" stroke={strokeAccent} strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="110" cy="26" r="4" fill={strokeAccent} />
          <circle cx="250" cy="26" r="4" fill={strokeAccent} />
          <circle cx="180" cy="56" r="5.5" fill={strokeMain} />
        </g>
      )}
      {plateId === "aggregation" && (
        <g>
          <rect x="28" y="22" width="224" height="68" fill={fillTint} stroke={strokeMain} strokeWidth="1.75" />
          <line x1="102" y1="22" x2="102" y2="90" stroke={strokeAccent} strokeDasharray="4 4" strokeWidth="1.2" />
          <line x1="178" y1="22" x2="178" y2="90" stroke={strokeAccent} strokeDasharray="4 4" strokeWidth="1.2" />
          <rect x="266" y="22" width="66" height="68" fill={fillTint} stroke={strokeAccent} strokeWidth="1.75" />
          <line x1="252" y1="56" x2="332" y2="56" stroke={strokeAccent} strokeWidth="2" />
        </g>
      )}
      {plateId === "masterplan" && (
        <g>
          <line x1="28" y1="88" x2="332" y2="88" stroke={strokeMain} strokeWidth="1.5" />
          <rect x="44" y="54" width="68" height="34" fill={fillTint} stroke={strokeMain} strokeWidth="1.5" />
          <rect x="130" y="26" width="96" height="62" fill={fillTint} stroke={strokeAccent} strokeWidth="2" />
          <rect x="244" y="42" width="72" height="46" fill={fillTint} stroke={strokeMain} strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}

function ProjectCorridorDiagram({ variant }) {
  return (
    <svg viewBox="0 0 320 120" className="w-full h-auto block" aria-hidden="true">
      <rect x="6" y="6" width="308" height="108" rx="4" fill="#F2EEE5" stroke="#172C26" strokeOpacity="0.2" />
      {variant === 0 && (
        <g>
          <rect x="24" y="24" width="190" height="72" fill="rgba(23,44,38,0.08)" stroke="#172C26" strokeWidth="1.75" />
          <line x1="214" y1="60" x2="292" y2="60" stroke="#594520" strokeWidth="2.5" />
          <rect x="232" y="34" width="60" height="52" fill="rgba(89,69,32,0.12)" stroke="#594520" strokeWidth="1.5" />
        </g>
      )}
      {variant === 1 && (
        <g>
          <polygon points="34,92 84,22 256,22 286,92" fill="rgba(23,44,38,0.08)" stroke="#172C26" strokeWidth="1.75" />
          <rect x="100" y="42" width="120" height="32" fill="rgba(89,69,32,0.14)" stroke="#594520" strokeWidth="1.5" />
        </g>
      )}
      {variant === 2 && (
        <g>
          <rect x="28" y="22" width="264" height="76" fill="rgba(23,44,38,0.07)" stroke="#172C26" strokeWidth="1.75" />
          <line x1="116" y1="22" x2="116" y2="98" stroke="#594520" strokeDasharray="4 4" strokeWidth="1.2" />
          <line x1="204" y1="22" x2="204" y2="98" stroke="#594520" strokeDasharray="4 4" strokeWidth="1.2" />
          <circle cx="160" cy="60" r="16" fill="none" stroke="#594520" strokeWidth="1.75" />
        </g>
      )}
      {variant === 3 && (
        <g>
          <polygon points="24,86 70,22 230,22 296,62 272,96 42,96" fill="rgba(89,69,32,0.1)" stroke="#172C26" strokeWidth="1.75" />
          <line x1="24" y1="86" x2="296" y2="62" stroke="#594520" strokeWidth="1.5" strokeDasharray="5 4" />
        </g>
      )}
    </svg>
  );
}

// =========================================================================
// VERIFIED BRAND & STRUCTURE DATA (Strictly truthful + honest placeholders)
// =========================================================================
const BRAND_DATA = {
  name: "Regal Land Clinic",
  parentEntity: "REGAL Group",
  founded: 1994,
  primaryColor: "#172C26",
  accentColor: "#B49A68",
  champagneColor: "#E1C58E",
  ivoryColor: "#F2EEE5",
};

const PRELOADER_MODES = {
  1: {
    id: 1,
    name: "Sovereign Crest",
    subtitle: "Crest Monogram Film & Title Immunity",
  },
  2: {
    id: 2,
    name: "Land Disciplines",
    subtitle: "Land: Advisory, Approvals, Planning",
  },
};

const RIGHT_DOCK_ROUTES = [
  { id: "idea-1", href: "/idea-1", badge: "1", label: "Idea 1 (Portal)", status: "Live" },
  { id: "idea-2", href: "/idea-2", badge: "2", label: "Idea 2 (Clinic)", status: "Live" },
  { id: "idea-3", href: "/idea-3", badge: "3", label: "Idea 3 (Editorial)", status: "Active", current: true },
  { id: "idea-4", href: "/idea-4", badge: "4", label: "Idea 4 (Broadsheet)", status: "New" },
  { id: "ui", href: "/ui", badge: "UI", label: "Brand UI Manual", status: "Spec" },
  { id: "home", href: "/", badge: "home", label: "Home Gateway", status: "Hub" },
];

const CREDIBILITY_METRICS = [
  { figure: "Since 1994", label: "Operating Heritage", detail: "Three decades under REGAL Group" },
  { figure: "8,000+ Acres", label: "Land Governed", detail: "Nashik, Thane & Konkan Corridors" },
  { figure: "200+ Projects", label: "Mandates Delivered", detail: "Residential, industrial & logistics" },
  { figure: "500+ Acres", label: "Contiguous Assembly", detail: "Unified single-window footprints" },
];

const SERVICE_CHAPTERS = [
  {
    num: "01",
    id: "forensics",
    title: "Forensic Due Diligence",
    lead: "30-year archival revenue tracing, encumbrance auditing, and litigation screening.",
    body: "Every transaction starts by inspecting physical sub-registrar Index II volumes, 7/12 (Satbara) & Ferfar histories, ancestral family partitions, and civil court dockets so hidden defects surface before capital is committed.",
    points: [
      "30-year Sub-Registrar Index II & Search Report verification",
      "MLRC, BTAL Section 63 / 43 & Tribal Section 36A compliance audit",
      "Genealogical heirship reconciliation & court lis pendens screening",
    ],
    tone: "dark",
  },
  {
    num: "02",
    id: "clearances",
    title: "Fast-Track Statutory Clearances",
    lead: "Direct navigation of master-plan conversions (NA), NOCs, and MahaRERA registration.",
    body: "Separate agency queues stall projects for years. We coordinate District Collector Non-Agricultural (NA) orders, planning authority approvals, environmental consents, and highway NOCs on one parallel track.",
    points: [
      "Collector Section 44 Non-Agricultural (NA) conversion order",
      "MMRDA, TMC, NMC, NMRDA & UDCPR layout sanctions",
      "MPCB, SEIAA environmental clearances & MahaRERA documentation",
    ],
    tone: "ivory",
  },
  {
    num: "03",
    id: "aggregation",
    title: "Strategic Land Aggregation",
    lead: "Consolidating fragmented smallholdings into unified institutional footprints.",
    body: "Over 500 contiguous acres consolidated across growth corridors. We manage multi-owner negotiation, clear individual title gaps, lock boundaries with DGPS survey, and execute deeded public road frontage.",
    points: [
      "Discreet multi-parcel assembly without market distortion",
      "DGPS centimeter measurement & TILR Mojni boundary demarcation",
      "Statutory approach road right-of-way covenants",
    ],
    tone: "dark",
  },
  {
    num: "04",
    id: "masterplan",
    title: "Yield Master-Planning & Monetization",
    lead: "Highest-and-Best-Use evaluation and FSI optimization for sovereign assets.",
    body: "Transforming raw acreage into bankable real estate capital through UDCPR zoning alignment, FSI modeling, utility corridor integration, and turnkey SPV or joint-development structuring.",
    points: [
      "Highest-and-Best-Use (HBU) zoning & density evaluation",
      "FSI, transferable development rights (TDR) & setback optimization",
      "Institutional SPV conveyance & joint-development readiness",
    ],
    tone: "ivory",
  },
];

const CLIENT_INDUSTRIES = [
  {
    id: "logistics",
    name: "Logistics & Warehousing",
    heading: "Arterial Logistics & Fulfillment Corridors",
    summary:
      "Large contiguous non-agricultural envelopes fronting NH-160 and state highways across Bhiwandi, Thane, and Nashik for Grade-A warehousing and cold-chain hubs.",
    statutoryFocus: [
      "NHAI / MSRDC Highway deceleration lane & access NOCs",
      "MLRC Industrial & Warehousing NA conversion orders",
      "Consolidated Gat number unified TILR Mojni boundary locking",
    ],
  },
  {
    id: "manufacturing",
    name: "Industrial & MIDC Parks",
    heading: "Manufacturing, Engineering & Supplier Corridors",
    summary:
      "Heavy industrial plots and supplier clusters across Sinnar, Igatpuri, and Thane industrial belts coordinated directly with state agencies and pollution boards.",
    statutoryFocus: [
      "MIDC / Revenue allotment & non-acquisition liaison",
      "MPCB Consent to Establish (CTE) & environmental consent",
      "Storm-drain, green-belt, and buffer compliance demarcation",
    ],
  },
  {
    id: "townships",
    name: "Integrated Townships",
    heading: "Master-Planned Residential & Mixed-Use Estates",
    summary:
      "Multi-hundred acre assemblies turned into phased, MahaRERA-compliant townships across Nashik and Thane growth belts with civic amenities and public utility corridors.",
    statutoryFocus: [
      "MMRDA / NMRDA / UDCPR Integrated Township Policy compatibility",
      "SEIAA Maharashtra State Environmental Impact Assessment approval",
      "Phased MahaRERA project filing & unbroken title opinions",
    ],
  },
  {
    id: "datacenter",
    name: "Data Centers & Energy",
    heading: "Hyperscale Data Center & Power Envelopes",
    summary:
      "Unencumbered footprints selected near MSETCL high-tension transmission corridors in Thane and Mumbai-Nashik belts with zero boundary dispute exposure.",
    statutoryFocus: [
      "Full 30-year title indemnification dossier prior to equity draw",
      "High-tension line shifting & power utility right-of-way NOCs",
      "Flood-line and Water Resources Department buffer clearances",
    ],
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Forensic Title Lineage Tracing",
    detail:
      "Inspect 30 years of tehsil revenue registers, 7/12 (Satbara) and Ferfar mutations, Index II searches, and court dockets.",
  },
  {
    step: "02",
    title: "Cadastral & DGPS Boundary Audit",
    detail:
      "Cross-reference physical DGPS measurements with village Gat maps to identify overlaps or buffer restrictions.",
  },
  {
    step: "03",
    title: "Parallel Statutory Filings",
    detail:
      "Run Collector NA conversion, planning sanctions, irrigation NOCs, and environmental approvals under one schedule.",
  },
  {
    step: "04",
    title: "Contiguous Parcel Consolidation",
    detail:
      "Unite smallholdings under clear single ownership with verified statutory access to public roads.",
  },
  {
    step: "05",
    title: "Yield Structuring & SPV Handover",
    detail:
      "Optimize FSI potential and close direct conveyance into an institutional buyer SPV or JDA vehicle.",
  },
];

// Grounded in Nashik & Thane growth corridor tiers
const SELECTED_PROJECTS = [
  {
    id: "bhiwandi-thane",
    corridor: "Bhiwandi-Thane Logistics Corridor",
    coordinates: "19°17'N 73°03'E",
    scale: "50 to 100 Acres (Representative Mandate)",
    mandateType: "Logistics Corridor & Data Center",
    summary: "Consolidated contiguous non-agricultural parcel block across 12 to 18 holdings.",
    clearances: "Collector NA Order, MPCB NOC, MMRDA / UDCPR Sanction",
  },
  {
    id: "nashik-sinnar",
    corridor: "Nashik-Sinnar Industrial Belt",
    coordinates: "19°51'N 73°59'E",
    scale: "150 to 250 Acres (Representative Mandate)",
    mandateType: "Industrial Manufacturing & Logistics Park",
    summary: "Multi-parcel industrial assembly across 25 to 40 contiguous survey parcels.",
    clearances: "MIDC / Revenue Liaison, Highway Access NOC, SEIAA EIA Clearance",
  },
  {
    id: "ghodbunder-kalyan",
    corridor: "Thane-Kalyan Metropolitan Belt",
    coordinates: "19°14'N 73°07'E",
    scale: "300 to 450 Acres (Representative Mandate)",
    mandateType: "Integrated Master-Planned Township",
    summary: "Large-scale urban fringe consolidation spanning 45 to 70 smallholdings.",
    clearances: "UDCPR Regional Plan Rezoning, CRZ/Forest Buffer NOC, Phased MahaRERA",
  },
  {
    id: "mumbai-nashik",
    corridor: "Mumbai-Nashik & Samruddhi Growth Corridor",
    coordinates: "19°42'N 73°36'E",
    scale: "500+ Acres (Representative Mandate)",
    mandateType: "Institutional Industrial Aggregation",
    summary: "Monolithic institutional holding assembled across 80+ contiguous parcels.",
    clearances: "Multi-Zonal Collector NA, High-Level Committee Sanction, Institutional SPV Formation",
  },
];

const COMPARISON_ROWS = [
  {
    axis: "Accountability",
    fragmented: "Four separate law firms, local brokers, surveyors, and liaison agents blaming each other for delays.",
    regal: "Single-window execution under REGAL Group covering title, survey, clearances, and yield planning.",
  },
  {
    axis: "Title Search Depth",
    fragmented: "Surface 13-year Index II review missing older agricultural grants, minor shares, or Ferfar gaps.",
    regal: "30-year physical tehsil office trace reconciling village maps, 7/12 & Ferfar columns, and civil court dockets.",
  },
  {
    axis: "Regulatory Sequencing",
    fragmented: "Agencies approached one after another, multiplying statutory waiting periods and holding costs.",
    regal: "Coordinated parallel preparation of NA conversion, buffer NOCs, highway access, and planning dossiers.",
  },
  {
    axis: "Boundary & Access Truth",
    fragmented: "Paper sale deeds checked without verifying on-ground fences or legal public road frontage.",
    regal: "DGPS boundary confirmation, TILR Mojni demarcation, and deeded approach road security.",
  },
];

// Honest functional practice chairs (Rule R-18 / R-23 / R-38: no invented names or fake headshots)
const PRACTICE_TEAM_CHAIRS = [
  {
    initials: "RC",
    chair: "Revenue & Title Law Practice",
    role: "Senior Revenue Counsel Chair",
    profileStatus: "[Principal Name Pending Client Directory]",
    focus: "Directs 30-year archival Index II chains, MLRC / BTAL Section 63 & Section 36A vetting, and civil court litigation screening.",
  },
  {
    initials: "SA",
    chair: "Statutory Approvals Directorate",
    role: "Regulatory & Conversion Lead",
    profileStatus: "[Director Name Pending Client Directory]",
    focus: "Coordinates District Collector NA conversion orders, MMRDA / TMC / NMC / NMRDA & MIDC filings, environmental NOCs, and MahaRERA registration.",
  },
  {
    initials: "CS",
    chair: "Cadastral & Survey Engineering",
    role: "Chief Land Surveyor Chair",
    profileStatus: "[Survey Head Name Pending Client Directory]",
    focus: "Leads DGPS field telemetry, Gat Book & Tipan verification, TILR Mojni boundary locking, and public approach road mapping.",
  },
  {
    initials: "YP",
    chair: "Yield & SPV Structuring",
    role: "Principal Master-Planning Advisor",
    profileStatus: "[Principal Name Pending Client Directory]",
    focus: "Models Highest-and-Best-Use (HBU) UDCPR zoning, FSI/TDR potential, and institutional buyer SPV conveyance.",
  },
];

// Honest client endorsement placeholders (Rule R-18 / R-36 / R-38)
const CLIENT_ENDORSEMENTS = [
  {
    segment: "Tier-1 Real Estate Developers",
    status: "[VERIFIED TESTIMONIAL PENDING CLIENT CLEARANCE]",
    summary:
      "Placeholder reserved for an authorized developer partner quote covering residential township title due diligence and phased MahaRERA readiness.",
    attribution: "[Authorized Executive Name & Firm Pending]",
  },
  {
    segment: "Industrial & Logistics Platforms",
    status: "[VERIFIED TESTIMONIAL PENDING CLIENT CLEARANCE]",
    summary:
      "Placeholder reserved for an authorized industrial operator quote covering contiguous parcel aggregation, highway access NOCs, and MPCB consent.",
    attribution: "[Authorized Executive Name & Firm Pending]",
  },
  {
    segment: "Private Equity & Sovereign Funds",
    status: "[VERIFIED TESTIMONIAL PENDING CLIENT CLEARANCE]",
    summary:
      "Placeholder reserved for an institutional fund principal quote covering pre-acquisition 30-year forensic title verification and SPV closing.",
    attribution: "[Authorized Fund Officer & Entity Pending]",
  },
];

const MANIFESTO_SEGMENTS = [
  "Unverified land",
  "stalls capital.",
  "Accountable governance",
  "brings title law,",
  "survey precision,",
  "and statutory clearances",
  "under one house",
  "from bedrock deed",
  "to build-ready asset.",
];

// =========================================================================
// PRELOADER 1: SOVEREIGN VIDEO MONOGRAM INTRO
// =========================================================================
function SovereignVideoPreloader({ logoTargetRef, onIntroEnd, onLanded, runId }) {
  const logoRef = useRef(null);
  const videoRef = useRef(null);
  const finishedRef = useRef(false);

  const [isDone, setIsDone] = useState(false);
  const [isLanded, setIsLanded] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onIntroEnd();
    setIsDone(true);

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setIsLanded(true);
      onLanded();
      return;
    }

    requestAnimationFrame(() => {
      const logoEl = logoRef.current;
      const targetEl = logoTargetRef.current;

      if (!logoEl || !targetEl) {
        setIsLanded(true);
        onLanded();
        return;
      }

      const startRect = logoEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      if (startRect.width <= 0 || targetRect.width <= 0) {
        setIsLanded(true);
        onLanded();
        return;
      }

      const dx = targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2);
      const dy = targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2);
      const sx = targetRect.width / startRect.width;
      const sy = targetRect.height / startRect.height;

      const anim = logoEl.animate(
        [
          { transform: "translate(0, 0) scale(1, 1)", opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 0.98 },
        ],
        {
          duration: 750,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );

      anim.onfinish = () => {
        setIsLanded(true);
        onLanded();
      };
    });
  }, [logoTargetRef, onIntroEnd, onLanded]);

  useEffect(() => {
    finishedRef.current = false;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const immediateTimer = setTimeout(completeIntro, 0);
      return () => clearTimeout(immediateTimer);
    }

    const progressTimer = setTimeout(() => setShowProgress(true), 120);
    const logoTimer = setTimeout(() => setShowLogo(true), 220);
    return () => {
      clearTimeout(progressTimer);
      clearTimeout(logoTimer);
    };
  }, [completeIntro, runId]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const video = videoRef.current;
    let fallbackTimer;

    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.currentTime = 0;
      const promise = video.play();
      if (promise !== undefined) {
        promise
          .then(() => setVideoVisible(true))
          .catch(() => {
            fallbackTimer = setTimeout(completeIntro, 1800);
          });
      }
    }

    const maxTimer = setTimeout(completeIntro, 4200);
    return () => {
      clearTimeout(maxTimer);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [completeIntro, runId]);

  return (
    <div
      className={`loader${isDone ? " is-done" : ""}${isLanded ? " is-landed" : ""}`}
      aria-hidden={isDone}
    >
      <video
        key={`vid-${runId}`}
        ref={videoRef}
        className={`loader-bg${videoVisible ? " is-visible" : ""}`}
        muted
        playsInline
        poster="/video/opt/intro-poster.webp"
        onPlaying={() => setVideoVisible(true)}
        onEnded={completeIntro}
        onError={completeIntro}
      >
        <source src="/video/opt/intro.mp4" type="video/mp4" />
      </video>

      <span className="loader-shade" />

      {showProgress && !isDone && (
        <div className="loader-progress" role="status" aria-label="Loading presentation">
          <div className="loader-progress-track" aria-hidden="true">
            <span className="loader-progress-fill" style={{ backgroundColor: BRAND_DATA.accentColor }} />
          </div>
          <p className="loader-progress-message">REGAL Group: Sovereign Land Clinic</p>
        </div>
      )}

      {showLogo && (
        <span ref={logoRef} className="loader-logo flex flex-col items-center text-center">
          <span className="site-nav-title-text text-3xl sm:text-4xl text-[#F2EEE5] tracking-tight">
            Regal Land Clinic
          </span>
          <span className="text-xs tracking-[0.2em] uppercase text-[#E1C58E] mt-2 font-medium">
            Single Window for Sovereign Land
          </span>
        </span>
      )}

      {!isDone && (
        <button
          type="button"
          onClick={completeIntro}
          className="absolute bottom-6 right-6 z-50 min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E1C58E]/50 bg-[#081310]/85 text-[#F2EEE5] text-xs font-semibold tracking-wider uppercase transition hover:border-[#B49A68] hover:text-[#E1C58E]"
        >
          <span>Skip Intro</span>
          <IconArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

// =========================================================================
// PRELOADER 2 (DEFAULT): SNAPPY GSAP LOCKUP (SINGLE-LINE SUBHEADING)
// =========================================================================
function CoreDisciplinesPreloader({ logoTargetRef, onIntroEnd, onLanded, runId }) {
  const containerRef = useRef(null);
  const landLockupRef = useRef(null);
  const landRef = useRef(null);
  const dividerRef = useRef(null);
  const word0Ref = useRef(null);
  const word1Ref = useRef(null);
  const word2Ref = useRef(null);
  const descRef = useRef(null);
  const lineTrackerRef = useRef(null);
  const brandRef = useRef(null);
  const monogramStrokeRef = useRef(null);
  const logoRef = useRef(null);
  const progressFillRef = useRef(null);
  const finishedRef = useRef(false);

  const [step, setStep] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isLanded, setIsLanded] = useState(false);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onIntroEnd();
    setIsDone(true);

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setIsLanded(true);
      onLanded();
      return;
    }

    requestAnimationFrame(() => {
      const logoEl = logoRef.current;
      const targetEl = logoTargetRef.current;

      if (!logoEl || !targetEl) {
        setIsLanded(true);
        onLanded();
        return;
      }

      const startRect = logoEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      if (startRect.width <= 0 || targetRect.width <= 0) {
        setIsLanded(true);
        onLanded();
        return;
      }

      const dx = targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2);
      const dy = targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2);
      const sx = targetRect.width / startRect.width;
      const sy = targetRect.height / startRect.height;

      gsap.to(logoEl, {
        x: dx,
        y: dy,
        scaleX: sx,
        scaleY: sy,
        opacity: 0.98,
        duration: 0.65,
        ease: "power4.inOut",
        onComplete: () => {
          setIsLanded(true);
          onLanded();
        },
      });
    });
  }, [logoTargetRef, onIntroEnd, onLanded]);

  useEffect(() => {
    finishedRef.current = false;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const immediateTimer = setTimeout(completeIntro, 0);
      return () => clearTimeout(immediateTimer);
    }

    const ctx = gsap.context(() => {
      gsap.set([word0Ref.current, word1Ref.current, word2Ref.current], {
        opacity: 0,
        yPercent: 120,
        rotateX: -35,
        transformPerspective: 800,
        display: "none",
      });
      gsap.set(brandRef.current, { opacity: 0, scale: 0.9, y: 18 });
      if (monogramStrokeRef.current) {
        const paths = monogramStrokeRef.current.querySelectorAll("path");
        paths.forEach((p) => {
          const len = typeof p.getTotalLength === "function" ? p.getTotalLength() : 420;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
        });
      }
      gsap.set(landRef.current, { opacity: 0, y: 28, scale: 0.96 });
      gsap.set(dividerRef.current, { opacity: 0, scaleY: 0, transformOrigin: "center bottom" });
      gsap.set(descRef.current, { opacity: 0, y: 10 });
      gsap.set(lineTrackerRef.current, { scaleX: 0, opacity: 0, transformOrigin: "left center" });
      gsap.set(progressFillRef.current, { width: "0%" });

      const tl = gsap.timeline({
        onComplete: completeIntro,
      });

      tl.to(landRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.4,
        ease: "power4.out",
      })
        .to(
          dividerRef.current,
          {
            opacity: 0.85,
            scaleY: 1,
            duration: 0.3,
            ease: "expo.out",
          },
          "-=0.22"
        )

        // Stage 1: Advisory
        .call(() => {
          setStep(0);
          if (word0Ref.current) word0Ref.current.style.display = "inline-block";
        })
        .to(
          word0Ref.current,
          {
            opacity: 1,
            yPercent: 0,
            rotateX: 0,
            duration: 0.42,
            ease: "power4.out",
          },
          "+=0.02"
        )
        .to(descRef.current, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, "-=0.26")
        .to(lineTrackerRef.current, { opacity: 1, scaleX: 1, duration: 0.36, ease: "power3.out" }, "-=0.3")
        .to(progressFillRef.current, { width: "33%", duration: 0.5, ease: "power2.out" }, "-=0.34")
        .to({}, { duration: 0.58 })
        .to(word0Ref.current, {
          opacity: 0,
          yPercent: -120,
          rotateX: 30,
          duration: 0.24,
          ease: "power3.in",
          onComplete: () => {
            if (word0Ref.current) word0Ref.current.style.display = "none";
          },
        })
        .to(descRef.current, { opacity: 0, y: -6, duration: 0.16 }, "-=0.18")

        // Stage 2: Approvals
        .call(() => {
          setStep(1);
          if (word1Ref.current) word1Ref.current.style.display = "inline-block";
        })
        .to(word1Ref.current, {
          opacity: 1,
          yPercent: 0,
          rotateX: 0,
          duration: 0.42,
          ease: "power4.out",
        })
        .to(descRef.current, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, "-=0.26")
        .to(progressFillRef.current, { width: "66%", duration: 0.5, ease: "power2.out" }, "-=0.34")
        .to({}, { duration: 0.58 })
        .to(word1Ref.current, {
          opacity: 0,
          yPercent: -120,
          rotateX: 30,
          duration: 0.24,
          ease: "power3.in",
          onComplete: () => {
            if (word1Ref.current) word1Ref.current.style.display = "none";
          },
        })
        .to(descRef.current, { opacity: 0, y: -6, duration: 0.16 }, "-=0.18")

        // Stage 3: Planning
        .call(() => {
          setStep(2);
          if (word2Ref.current) word2Ref.current.style.display = "inline-block";
        })
        .to(word2Ref.current, {
          opacity: 1,
          yPercent: 0,
          rotateX: 0,
          duration: 0.42,
          ease: "power4.out",
        })
        .to(descRef.current, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, "-=0.26")
        .to(progressFillRef.current, { width: "95%", duration: 0.5, ease: "power2.out" }, "-=0.34")
        .to({}, { duration: 0.6 })

        // Climax: Brand Reveal
        .to([landLockupRef.current, descRef.current, lineTrackerRef.current], {
          opacity: 0,
          y: -20,
          scale: 0.96,
          duration: 0.3,
          ease: "power3.inOut",
          onComplete: () => {
            if (landLockupRef.current) landLockupRef.current.style.display = "none";
          },
        })
        .call(() => setStep(3))
        .to(
          progressFillRef.current,
          {
            width: "100%",
            backgroundColor: "#B49A68",
            duration: 0.32,
            ease: "power3.out",
          },
          "-=0.15"
        )
        .to(
          brandRef.current,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.44,
            ease: "back.out(1.6)",
          },
          "-=0.1"
        )
        .call(() => {
          if (!monogramStrokeRef.current) return;
          const paths = monogramStrokeRef.current.querySelectorAll("path");
          gsap.to(paths, {
            strokeDashoffset: 0,
            fillOpacity: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: "power3.out",
          });
        })
        .to({}, { duration: 0.8 });
    }, containerRef);

    return () => ctx.revert();
  }, [completeIntro, runId]);

  const DISCIPLINES = [
    { desc: "30-Year Archival Title Verification" },
    { desc: "CLU, Environmental NOCs & Sanctions" },
    { desc: "Master-Planning, Zoning & FAR Yield" },
  ];

  return (
    <div
      ref={containerRef}
      className={`loader loader-clean${isDone ? " is-done" : ""}${isLanded ? " is-landed" : ""}`}
      aria-hidden={isDone}
    >
      <div className="absolute inset-0 bg-[#081310] flex flex-col justify-between items-center p-6 sm:p-14 z-0 overflow-hidden font-sans">
        <div className="w-full max-w-2xl flex items-center justify-between text-xs text-[#E1C58E] border-b border-white/15 pb-4 z-10 font-mono tabular-nums">
          <span className="tracking-widest uppercase font-semibold text-[#F2EEE5]">
            REGAL GROUP
          </span>
          <span className="text-xs text-[#C7D0C7] tracking-wider uppercase">
            {step < 3 ? `Discipline 0${step + 1} of 03` : "Authority Established"}
          </span>
        </div>

        <div className="relative my-auto flex flex-col items-center justify-center text-center max-w-4xl z-10 py-10 w-full min-h-[260px]">
          <div ref={landLockupRef} className="flex flex-col items-center space-y-4 w-full">
            <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8 w-full flex-nowrap">
              <span
                ref={landRef}
                className="font-serif text-4xl sm:text-7xl md:text-8xl text-[#F2EEE5] tracking-tight font-normal select-none leading-none flex-shrink-0"
              >
                Land
              </span>
              <span
                ref={dividerRef}
                aria-hidden="true"
                className="inline-block w-[2px] h-9 sm:h-14 md:h-20 bg-[#B49A68] flex-shrink-0"
              />
              <div className="relative h-[42px] sm:h-[82px] md:h-[104px] w-[172px] sm:w-[320px] md:w-[400px] overflow-hidden text-left flex-shrink-0">
                <span
                  ref={word0Ref}
                  className="absolute inset-0 font-serif text-4xl sm:text-7xl md:text-8xl text-[#E1C58E] tracking-tight font-normal leading-none whitespace-nowrap inline-block"
                >
                  Advisory
                </span>
                <span
                  ref={word1Ref}
                  className="absolute inset-0 font-serif text-4xl sm:text-7xl md:text-8xl text-[#E1C58E] tracking-tight font-normal leading-none whitespace-nowrap inline-block"
                >
                  Approvals
                </span>
                <span
                  ref={word2Ref}
                  className="absolute inset-0 font-serif text-4xl sm:text-7xl md:text-8xl text-[#E1C58E] tracking-tight font-normal leading-none whitespace-nowrap inline-block"
                >
                  Planning
                </span>
              </div>
            </div>

            <div ref={lineTrackerRef} className="w-48 sm:w-72 h-[1px] bg-[#B49A68]" />

            <div className="h-7 sm:h-8 w-full flex items-center justify-center overflow-hidden px-4">
              <p
                ref={descRef}
                className="text-xs sm:text-base text-[#F2EEE5] tracking-wide whitespace-nowrap truncate max-w-full leading-none"
              >
                {DISCIPLINES[step < 3 ? step : 0].desc}
              </p>
            </div>
          </div>

          <div
            ref={brandRef}
            className="absolute flex flex-col items-center text-center pointer-events-none gap-4"
          >
            <RegalFacetedMonogram
              className="w-14 h-14 sm:w-16 sm:h-16"
              strokeRef={monogramStrokeRef}
            />
            <div ref={logoRef} className="flex flex-col items-center">
              <span className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#F2EEE5] tracking-tight">
                Regal Land Clinic
              </span>
              <span className="text-xs tracking-[0.22em] uppercase text-[#E1C58E] mt-3 font-medium">
                Land Advisory · Approvals · Planning
              </span>
            </div>
          </div>
        </div>

        <div className="w-full max-w-xs flex flex-col items-center gap-3 z-10 text-xs">
          <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden">
            <div ref={progressFillRef} className="h-full bg-[#B49A68]" />
          </div>
          <span className="text-[#C7D0C7] uppercase tracking-widest text-[11px] font-mono">
            {step < 3 ? "Single-Window Governance" : "Est. 1994"}
          </span>
        </div>
      </div>

      {!isDone && (
        <button
          type="button"
          onClick={completeIntro}
          className="absolute bottom-6 right-6 z-50 min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E1C58E]/50 bg-[#081310]/85 text-[#F2EEE5] text-xs font-semibold tracking-wider uppercase transition hover:border-[#B49A68] hover:text-[#E1C58E]"
        >
          <span>Skip Intro</span>
          <IconArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

function MasterPreloader({ logoTargetRef, onIntroEnd, onLanded, mode = 2, runId = 0 }) {
  if (mode === 1) {
    return (
      <SovereignVideoPreloader
        key={`video-${runId}`}
        logoTargetRef={logoTargetRef}
        onIntroEnd={onIntroEnd}
        onLanded={onLanded}
        runId={runId}
      />
    );
  }

  return (
    <CoreDisciplinesPreloader
      key={`disciplines-${runId}`}
      logoTargetRef={logoTargetRef}
      onIntroEnd={onIntroEnd}
      onLanded={onLanded}
      runId={runId}
    />
  );
}

// =========================================================================
// FLUID ISLAND NAVIGATION (Single glass pill + accessible mobile drawer)
// =========================================================================
function FluidIslandNav({ visible, logoTargetRef, onInquire }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onEsc = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [menuOpen]);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#industries", label: "Industries" },
    { href: "#projects", label: "Corridors" },
    { href: "#team", label: "Leadership" },
    { href: "#consultation", label: "Inquire" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-4 sm:px-8 py-2.5 sm:py-3.5 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6 pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 px-5 py-2 rounded-full bg-[#0A1713]/90 backdrop-blur-xl border border-white/15">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="min-h-[44px] flex items-center text-left group"
          >
            <span
              ref={logoTargetRef}
              className="font-serif text-lg sm:text-xl text-[#F2EEE5] tracking-tight group-hover:text-[#E1C58E] transition-colors whitespace-nowrap"
            >
              Regal Land Clinic
            </span>
          </button>

          <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-6 text-sm text-[#F2EEE5]/85">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 hover:text-[#E1C58E] transition-colors underline-offset-4 hover:underline whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onInquire}
              className="hidden sm:inline-flex group min-h-[44px] items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#B49A68] text-[#172C26] text-xs font-bold uppercase tracking-wider hover:bg-[#C6AD7B] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              <span>Request Dossier</span>
              <span className="w-8 h-8 rounded-full bg-[#172C26] text-[#E1C58E] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="idea3-mobile-drawer"
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden min-h-[44px] px-4 py-2 rounded-full border border-white/25 text-xs font-semibold uppercase tracking-wider text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="idea3-mobile-drawer"
              aria-label="Mobile sections"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 p-5 rounded-2xl bg-[#0D1E19] border border-[#B49A68]/45 lg:hidden space-y-2 shadow-xl"
            >
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between px-3 py-2 rounded-xl text-base font-serif text-[#F2EEE5] hover:bg-white/10 transition"
                >
                  <span>{item.label}</span>
                  <IconArrowRight className="w-4 h-4 text-[#B49A68]" />
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onInquire();
                }}
                className="mt-2 w-full min-h-[44px] flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#B49A68] text-[#172C26] text-xs font-bold uppercase tracking-wider hover:bg-[#C6AD7B] transition"
              >
                <span>Request Dossier</span>
                <IconArrowUpRight className="w-4 h-4" />
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

// =========================================================================
// GUIDED BRIEF CONFIGURATOR FORM (Accessible validation, loading, feedback)
// =========================================================================
function GuidedBriefConfigurator({ idPrefix, preselectedScope }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(
    preselectedScope || "30-Year Forensic Title Audit"
  );
  const [holdingShape, setHoldingShape] = useState("Single Contiguous Holding");
  const [entityName, setEntityName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [geography, setGeography] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [refId, setRefId] = useState("");

  const SERVICE_OPTIONS = [
    "30-Year Forensic Title Audit",
    "Agricultural Conversion (CLU) & NOCs",
    "Contiguous Corridor Aggregation",
    "Yield Master-Planning & SPV Structuring",
  ];

  const validateAndSubmit = (e) => {
    e.preventDefault();
    const nextErr = {};
    if (entityName.trim().length < 2) {
      nextErr.entityName = "Enter your full name or legal entity (at least 2 characters).";
    }
    if (
      !contactInfo.trim() ||
      (!contactInfo.includes("@") && contactInfo.replace(/\D/g, "").length < 8)
    ) {
      nextErr.contactInfo = "Provide a valid email address or telephone number.";
    }
    if (geography.trim().length < 3) {
      nextErr.geography = "Enter the taluk, district, or corridor name.";
    }
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setStatus("submitting");
    setTimeout(() => {
      const code = `RLC-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000)
      )}`;
      setRefId(code);
      setStatus("submitted");
    }, 550);
  };

  if (status === "submitted") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-6 sm:p-8 rounded-2xl bg-[#11241E] border border-[#B49A68] space-y-4 text-sm text-[#F2EEE5]"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 w-6 h-6 rounded-full bg-[#B49A68] text-[#172C26] flex items-center justify-center flex-shrink-0">
            <IconCheck className="w-4 h-4" />
          </span>
          <div>
            <p className="font-serif text-2xl text-[#F2EEE5]">Brief Staged for Counsel</p>
            <p className="text-xs font-mono tabular-nums text-[#E1C58E] mt-1">
              DOCKET REFERENCE: {refId}
            </p>
          </div>
        </div>
        <p className="text-sm text-[#C7D0C7] leading-relaxed">
          Prototype confirmation: <strong className="text-[#F2EEE5]">{selectedService}</strong> ({holdingShape}) for{" "}
          <strong className="text-[#F2EEE5]">{entityName}</strong> in {geography}. This interactive preview stages your brief locally and does not transmit data to an external server.
        </p>
        <button
          type="button"
          onClick={() => {
            setEntityName("");
            setContactInfo("");
            setGeography("");
            setErrors({});
            setStatus("idle");
            setStep(1);
          }}
          className="min-h-[44px] px-5 py-2.5 rounded-full border border-white/25 text-xs font-semibold uppercase tracking-wider text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
        >
          Configure Another Brief
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4 text-xs font-semibold uppercase tracking-wider">
        <button
          type="button"
          onClick={() => setStep(1)}
          aria-current={step === 1 ? "step" : undefined}
          className={`min-h-[44px] px-3.5 py-1.5 rounded-lg transition ${
            step === 1 ? "bg-[#B49A68] text-[#172C26]" : "text-[#C7D0C7] hover:text-white"
          }`}
        >
          1. Mandate Scope
        </button>
        <button
          type="button"
          onClick={() => setStep(2)}
          aria-current={step === 2 ? "step" : undefined}
          className={`min-h-[44px] px-3.5 py-1.5 rounded-lg transition ${
            step === 2 ? "bg-[#B49A68] text-[#172C26]" : "text-[#C7D0C7] hover:text-white"
          }`}
        >
          2. Entity Details
        </button>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="brief-step-1"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E1C58E]">
                Primary Clinical Requirement
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICE_OPTIONS.map((opt) => {
                  const active = selectedService === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedService(opt)}
                      className={`min-h-[48px] px-4 py-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition ${
                        active
                          ? "bg-[#172C26] text-[#F2EEE5] border-[#B49A68]"
                          : "bg-[#081310] text-[#C7D0C7] border-white/15 hover:border-white/35"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E1C58E]">
                Parcel Holding Structure
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Single Contiguous Holding",
                  "Multiple Smallholdings",
                  "Family / Corporate Land Bank",
                ].map((shape) => {
                  const active = holdingShape === shape;
                  return (
                    <button
                      key={shape}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setHoldingShape(shape)}
                      className={`min-h-[44px] px-4 py-2 rounded-full border text-xs font-semibold transition ${
                        active
                          ? "bg-[#B49A68] text-[#172C26] border-[#B49A68]"
                          : "bg-[#081310] text-[#F2EEE5] border-white/20 hover:border-[#B49A68]"
                      }`}
                    >
                      {shape}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B49A68] text-[#172C26] text-xs font-bold uppercase tracking-wider hover:bg-[#C6AD7B] transition"
            >
              <span>Continue to Entity Details</span>
              <IconArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="brief-step-2"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
            onSubmit={validateAndSubmit}
            noValidate
            className="space-y-4 text-sm"
          >
            <div className="p-3 rounded-xl bg-[#081310] border border-[#B49A68]/35 text-xs text-[#C7D0C7] flex flex-wrap items-center justify-between gap-2">
              <span>
                Selected: <strong className="text-[#E1C58E]">{selectedService}</strong> ({holdingShape})
              </span>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="underline underline-offset-4 text-[#F2EEE5] hover:text-[#E1C58E]"
              >
                Edit scope
              </button>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-entity`}
                className="block text-xs font-semibold uppercase tracking-wide text-[#E1C58E] mb-1.5"
              >
                Principal Name or Organization <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${idPrefix}-entity`}
                type="text"
                value={entityName}
                onChange={(e) => {
                  setEntityName(e.target.value);
                  if (errors.entityName) setErrors((p) => ({ ...p, entityName: undefined }));
                }}
                aria-invalid={Boolean(errors.entityName)}
                aria-describedby={errors.entityName ? `${idPrefix}-entity-err` : undefined}
                placeholder="Your name or organization"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 bg-[#081310] text-[#F2EEE5] placeholder:text-[#9AA99A] focus:border-[#E1C58E]"
              />
              {errors.entityName && (
                <p id={`${idPrefix}-entity-err`} className="mt-1 text-xs text-[#F4B8A8]">
                  {errors.entityName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-contact`}
                className="block text-xs font-semibold uppercase tracking-wide text-[#E1C58E] mb-1.5"
              >
                Direct Email or Telephone <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${idPrefix}-contact`}
                type="text"
                value={contactInfo}
                onChange={(e) => {
                  setContactInfo(e.target.value);
                  if (errors.contactInfo) setErrors((p) => ({ ...p, contactInfo: undefined }));
                }}
                aria-invalid={Boolean(errors.contactInfo)}
                aria-describedby={errors.contactInfo ? `${idPrefix}-contact-err` : undefined}
                placeholder="email@organization.com or telephone"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 bg-[#081310] text-[#F2EEE5] placeholder:text-[#9AA99A] focus:border-[#E1C58E]"
              />
              {errors.contactInfo && (
                <p id={`${idPrefix}-contact-err`} className="mt-1 text-xs text-[#F4B8A8]">
                  {errors.contactInfo}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-geo`}
                className="block text-xs font-semibold uppercase tracking-wide text-[#E1C58E] mb-1.5"
              >
                Taluk, District, or Corridor <span aria-hidden="true">*</span>
              </label>
              <input
                id={`${idPrefix}-geo`}
                type="text"
                value={geography}
                onChange={(e) => {
                  setGeography(e.target.value);
                  if (errors.geography) setErrors((p) => ({ ...p, geography: undefined }));
                }}
                aria-invalid={Boolean(errors.geography)}
                aria-describedby={errors.geography ? `${idPrefix}-geo-err` : undefined}
                placeholder="Approximate acreage and corridor location"
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 bg-[#081310] text-[#F2EEE5] placeholder:text-[#9AA99A] focus:border-[#E1C58E]"
              />
              {errors.geography && (
                <p id={`${idPrefix}-geo-err`} className="mt-1 text-xs text-[#F4B8A8]">
                  {errors.geography}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B49A68] text-[#172C26] text-xs font-bold uppercase tracking-wider hover:bg-[#C6AD7B] disabled:opacity-60 transition"
            >
              <span>{status === "submitting" ? "Staging Confidential Brief..." : "Submit Land Brief"}</span>
              {status !== "submitting" && <IconArrowUpRight className="w-4 h-4" />}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

// =========================================================================
// MAIN PAGE COMPONENT: IDEA 3 (Full 12-Section Institutional Architecture)
// =========================================================================
export default function Idea3Page() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  // Preloader State (Mode 2 Default)
  const [preloaderMode, setPreloaderMode] = useState(2);
  const [preloaderRunId, setPreloaderRunId] = useState(0);
  const [navVisible, setNavVisible] = useState(false);

  // Hero Cinema Controls
  const heroVideoRef = useRef(null);
  const heroMaskRef = useRef(null);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(true);
  const [heroReel, setHeroReel] = useState(1);

  // Interactive Section States
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [activeEndorsementIdx, setActiveEndorsementIdx] = useState(0);

  // Docks & Modal States
  const [leftDockExpanded, setLeftDockExpanded] = useState(false);
  const [rightDockExpanded, setRightDockExpanded] = useState(false);
  const [hoveredLeftIdx, setHoveredLeftIdx] = useState(null);
  const [hoveredRightIdx, setHoveredRightIdx] = useState(null);
  const leftDockTimerRef = useRef(null);
  const rightDockTimerRef = useRef(null);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  const openLeftDock = () => {
    if (leftDockTimerRef.current) clearTimeout(leftDockTimerRef.current);
    setLeftDockExpanded(true);
  };
  const closeLeftDock = () => {
    if (leftDockTimerRef.current) clearTimeout(leftDockTimerRef.current);
    leftDockTimerRef.current = setTimeout(() => {
      setLeftDockExpanded(false);
      setHoveredLeftIdx(null);
    }, 110);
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

  useEffect(() => {
    return () => {
      if (leftDockTimerRef.current) clearTimeout(leftDockTimerRef.current);
      if (rightDockTimerRef.current) clearTimeout(rightDockTimerRef.current);
    };
  }, []);

  // Section Refs for GSAP
  const logoTargetRef = useRef(null);
  const servicesSectionRef = useRef(null);
  const howItWorksRef = useRef(null);
  const manifestoRef = useRef(null);
  const modalCloseBtnRef = useRef(null);
  const lastFocusRef = useRef(null);

  // Read ?preloader=1|2 and reduced motion asynchronously
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get("preloader") || "", 10);
      if (p === 1 || p === 2) {
        setPreloaderMode(p);
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setHeroVideoPlaying(false);
        heroVideoRef.current?.pause();
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Modal Focus Management
  useEffect(() => {
    if (inquiryModalOpen) {
      lastFocusRef.current = document.activeElement;
      const timer = setTimeout(() => modalCloseBtnRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
    if (lastFocusRef.current && typeof lastFocusRef.current.focus === "function") {
      lastFocusRef.current.focus();
      lastFocusRef.current = null;
    }
  }, [inquiryModalOpen]);

  // Escape handler
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (inquiryModalOpen) setInquiryModalOpen(false);
        if (leftDockExpanded) setLeftDockExpanded(false);
        if (rightDockExpanded) setRightDockExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inquiryModalOpen, leftDockExpanded, rightDockExpanded]);

  // GSAP ScrollTrigger Choreography
  useEffect(() => {
    if (!navVisible) return;

    const mm = gsap.matchMedia();

    // Always track active service plate cleanly on document scroll
    const plates = gsap.utils.toArray(".service-chapter-plate");
    plates.forEach((plate, idx) => {
      ScrollTrigger.create({
        trigger: plate,
        start: "top 52%",
        end: "bottom 48%",
        onEnter: () => setActiveServiceIdx(idx),
        onEnterBack: () => setActiveServiceIdx(idx),
      });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Section 3: Subtle chapter plate entrance on page scroll
      plates.forEach((plate) => {
        gsap.fromTo(
          plate,
          { scale: 0.97, y: 16 },
          {
            scale: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: plate,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Section 5: Scrubbed Vertical Protocol Spine
      if (howItWorksRef.current) {
        gsap.fromTo(
          ".how-spine-fill",
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: howItWorksRef.current,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.35,
            },
          }
        );
      }

      // Section 10: Scrubbed Warm Ivory Manifesto Reveal
      const segments = gsap.utils.toArray(".manifesto-scrub-seg");
      if (segments.length > 0 && manifestoRef.current) {
        gsap.fromTo(
          segments,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: manifestoRef.current,
              start: "top 78%",
              end: "bottom 55%",
              scrub: 0.35,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, [navVisible]);

  const handleToggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (heroVideoPlaying) {
      vid.pause();
      setHeroVideoPlaying(false);
    } else {
      vid.play().catch(() => {});
      setHeroVideoPlaying(true);
    }
  };

  const handleSwitchHeroReel = (nextReel) => {
    if (nextReel === heroReel) return;
    setHeroReel(nextReel);
    if (!shouldReduceMotion && heroMaskRef.current) {
      gsap.fromTo(
        heroMaskRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power3.out" }
      );
    }
    requestAnimationFrame(() => {
      if (heroVideoPlaying) heroVideoRef.current?.play().catch(() => {});
    });
  };

  const handleReplayPreloader = (mode) => {
    setPreloaderMode(mode);
    setNavVisible(false);
    setLeftDockExpanded(false);
    setPreloaderRunId((prev) => prev + 1);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.set("preloader", mode.toString());
      router.replace(`/idea-3?${params.toString()}`, { scroll: false });
    }
  };

  const scrollToServicePlate = (idx) => {
    setActiveServiceIdx(idx);
    const el = document.getElementById(`service-plate-${idx}`);
    el?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth", block: "center" });
  };

  const pillSpring = shouldReduceMotion
    ? { duration: 0.01 }
    : { type: "spring", stiffness: 460, damping: 34 };

  const activeIndustry = CLIENT_INDUSTRIES[activeIndustryIdx];
  const activeProject = SELECTED_PROJECTS[selectedProjectIdx];
  const activeEndorsement = CLIENT_ENDORSEMENTS[activeEndorsementIdx];

  return (
    <div className="bg-[#081310] text-[#F2EEE5] font-sans antialiased min-h-screen relative overflow-x-clip w-full max-w-full">
      {/* MASTER PRELOADER (Mode 2 Default) */}
      <MasterPreloader
        mode={preloaderMode}
        runId={preloaderRunId}
        logoTargetRef={logoTargetRef}
        onIntroEnd={() => {}}
        onLanded={() => setNavVisible(true)}
      />

      {/* FLUID ISLAND NAVIGATION */}
      <FluidIslandNav
        visible={navVisible}
        logoTargetRef={logoTargetRef}
        onInquire={() => setInquiryModalOpen(true)}
      />

      <main className="relative z-10 w-full overflow-x-clip">
        {/* =====================================================================
            1. HERO (Full Viewport Architectural Split with Double-Bezel Stage)
            ===================================================================== */}
        <section
          aria-labelledby="idea3-hero-title"
          className="min-h-[100dvh] flex items-center pt-20 sm:pt-24 pb-10 sm:pb-12 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h1
                id="idea3-hero-title"
                className="font-serif text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.3rem] leading-[1.04] tracking-[-0.025em] text-[#F2EEE5] font-normal max-w-2xl text-balance"
              >
                One Accountable House{" "}
                <span className="text-[#E1C58E]">for Sovereign Land.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#C7D0C7] max-w-[56ch] leading-relaxed">
                Single-window governance for institutional land acquisition, 30-year archival due diligence, statutory clearances, and yield master-planning under the REGAL Group banner.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setInquiryModalOpen(true)}
                  className="group min-h-[52px] inline-flex items-center gap-3 pl-7 pr-2.5 py-2 rounded-full bg-[#B49A68] text-[#172C26] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#C6AD7B] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
                >
                  <span>Initiate Title Mandate</span>
                  <span className="w-9 h-9 rounded-full bg-[#172C26] text-[#E1C58E] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <IconArrowUpRight className="w-4 h-4" />
                  </span>
                </button>

                <a
                  href="#services"
                  className="min-h-[52px] inline-flex items-center px-6 py-3 rounded-xl border border-white/25 text-[#F2EEE5] text-xs sm:text-sm font-medium tracking-wide hover:border-[#B49A68] hover:text-[#E1C58E] transition"
                >
                  Explore Practice Pillars
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-2 rounded-[1.5rem] bg-[#10221C] border border-[#B49A68]/35">
                <div className="relative rounded-[calc(1.5rem-0.5rem)] overflow-hidden bg-[#081310] border border-white/10 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(64dvh,560px)]">
                  <div ref={heroMaskRef} className="w-full h-full">
                    <video
                      key={`idea3-reel-${heroReel}`}
                      ref={heroVideoRef}
                      autoPlay={heroVideoPlaying}
                      muted
                      loop
                      playsInline
                      poster={heroReel === 1 ? "/video/opt/land-poster.webp" : "/video/opt/earth-poster.webp"}
                      width="1080"
                      height="960"
                      aria-label={
                        heroReel === 1
                          ? "Aerial corridor survey reel across Nashik and Thane land holdings"
                          : "Macro geographical corridor view"
                      }
                      className="w-full h-full object-cover"
                    >
                      <source
                        src={heroReel === 1 ? "/video/opt/land-720.mp4" : "/video/opt/earth-720.mp4"}
                        type="video/mp4"
                      />
                    </video>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081310]/85 via-transparent to-[#081310]/15 pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 bg-[#081310]/90 p-1 rounded-xl border border-white/20">
                      <button
                        type="button"
                        aria-pressed={heroReel === 1}
                        onClick={() => handleSwitchHeroReel(1)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                          heroReel === 1
                            ? "bg-[#B49A68] text-[#172C26]"
                            : "text-[#F2EEE5] hover:text-[#E1C58E]"
                        }`}
                      >
                        Field Survey
                      </button>
                      <button
                        type="button"
                        aria-pressed={heroReel === 2}
                        onClick={() => handleSwitchHeroReel(2)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                          heroReel === 2
                            ? "bg-[#B49A68] text-[#172C26]"
                            : "text-[#F2EEE5] hover:text-[#E1C58E]"
                        }`}
                      >
                        Corridor Macro
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleHeroVideo}
                      aria-label={heroVideoPlaying ? "Pause cinema preview" : "Play cinema preview"}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#081310]/90 border border-white/25 text-xs font-semibold text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
                    >
                      {heroVideoPlaying ? (
                        <>
                          <IconPause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <IconPlay className="w-3.5 h-3.5" />
                          <span>Play</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            2. TRUST / CREDIBILITY STRIP (Verified Institutional Record)
            ===================================================================== */}
        <section
          id="credibility"
          aria-label="Verified Practice Provenance"
          className="bg-[#0D1C17] border-y border-white/15 py-10 sm:py-12 px-5 sm:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
              {CREDIBILITY_METRICS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`py-4 sm:py-2 ${idx > 0 ? "sm:pl-8" : ""} ${idx < 3 ? "sm:pr-8" : ""}`}
                >
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#9AA99A]">
                    {item.label}
                  </dt>
                  <dd className="font-serif text-3xl sm:text-4xl text-[#E1C58E] tabular-nums mt-1">
                    {item.figure}
                  </dd>
                  <p className="text-xs text-[#C7D0C7] mt-1">{item.detail}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* =====================================================================
            3. SERVICES (Static Left Index + Scrollable Right Dossier Pane)
            ===================================================================== */}
        <section
          id="services"
          ref={servicesSectionRef}
          aria-labelledby="services-heading"
          className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="lg:min-h-[14.5rem] flex flex-col justify-start">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={SERVICE_CHAPTERS[activeServiceIdx].id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-5"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono tabular-nums text-5xl sm:text-6xl font-bold text-[#B49A68]">
                        {SERVICE_CHAPTERS[activeServiceIdx].num}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-widest text-[#9AA99A]">
                        of 04 Core Services
                      </span>
                    </div>

                    <h2
                      id="services-heading"
                      className="font-serif text-3xl sm:text-5xl text-[#F2EEE5] leading-[1.08] font-normal"
                    >
                      {SERVICE_CHAPTERS[activeServiceIdx].title}
                    </h2>

                    <p className="text-base text-[#C7D0C7] leading-relaxed max-w-[48ch]">
                      {SERVICE_CHAPTERS[activeServiceIdx].lead}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="pt-3 space-y-1.5 border-t border-white/15">
                {SERVICE_CHAPTERS.map((chap, idx) => {
                  const current = activeServiceIdx === idx;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onClick={() => scrollToServicePlate(idx)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-none flex items-center justify-between gap-3 text-left text-sm transition ${
                        current
                          ? "bg-[#172C26] text-[#E1C58E] border border-[#B49A68]/60 font-semibold"
                          : "text-[#C7D0C7] hover:bg-white/[0.04] hover:text-[#F2EEE5] border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs tabular-nums opacity-80">{chap.num}</span>
                        <span>{chap.title}</span>
                      </span>
                      <IconArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8 sm:space-y-10">
              {SERVICE_CHAPTERS.map((chap, idx) => {
                const isIvory = chap.tone === "ivory";
                const isActivePlate = activeServiceIdx === idx;
                return (
                  <article
                    key={chap.id}
                    id={`service-plate-${idx}`}
                    className={`service-chapter-plate p-2 rounded-none border transition-colors ${
                      isIvory
                        ? isActivePlate
                          ? "bg-[#E2DDD0] border-[#594520]/45"
                          : "bg-[#E2DDD0] border-[#172C26]/20"
                        : isActivePlate
                        ? "bg-[#10221C] border-[#B49A68]/65"
                        : "bg-[#10221C] border-[#B49A68]/25"
                    }`}
                  >
                    <div
                      className={`p-7 sm:p-10 rounded-none space-y-6 ${
                        isIvory ? "bg-[#F2EEE5] text-[#172C26]" : "bg-[#0A1813] text-[#F2EEE5]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`font-mono tabular-nums text-xs font-bold uppercase tracking-wider ${
                            isIvory ? "text-[#594520]" : "text-[#E1C58E]"
                          }`}
                        >
                          Service {chap.num}
                        </span>
                        <RegalFacetedMonogram
                          className="w-7 h-7"
                          strokeColor={isIvory ? "#594520" : "#B49A68"}
                          fillColor={isIvory ? "rgba(89,69,32,0.12)" : "rgba(180,154,104,0.12)"}
                        />
                      </div>

                      <h3
                        className={`font-serif text-2xl sm:text-3xl font-normal ${
                          isIvory ? "text-[#172C26]" : "text-[#F2EEE5]"
                        }`}
                      >
                        {chap.title}
                      </h3>

                      <p
                        className={`text-sm sm:text-base leading-relaxed ${
                          isIvory ? "text-[#2C473F]" : "text-[#C7D0C7]"
                        }`}
                      >
                        {chap.body}
                      </p>

                      <ChapterGeometryPlate plateId={chap.id} isIvory={isIvory} />

                      <ul
                        className={`divide-y border-t ${
                          isIvory
                            ? "divide-[#172C26]/15 border-[#172C26]/15"
                            : "divide-white/15 border-white/15"
                        }`}
                      >
                        {chap.points.map((pt, i) => (
                          <li key={i} className="py-3 flex items-start gap-3 text-sm">
                            <span
                              className={`mt-1 flex-shrink-0 ${
                                isIvory ? "text-[#594520]" : "text-[#B49A68]"
                              }`}
                            >
                              <IconCheck className="w-4 h-4" />
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. CLIENT INDUSTRIES (Warm Ivory Paper Tabbed Showcase)
            ===================================================================== */}
        <section
          id="industries"
          aria-labelledby="industries-heading"
          className="bg-[#F2EEE5] text-[#172C26] py-24 sm:py-28 px-5 sm:px-8 border-y border-[#172C26]/15"
        >
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h2
                id="industries-heading"
                className="font-serif text-3xl sm:text-5xl text-[#172C26] font-normal max-w-2xl leading-[1.1]"
              >
                Sector Expertise Across Institutional Land Classes
              </h2>
              <p className="text-sm sm:text-base text-[#2C473F] max-w-md leading-relaxed">
                Each asset class carries distinct zoning, environmental, and access constraints.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Client industry sectors">
              {CLIENT_INDUSTRIES.map((sector, idx) => {
                const selected = activeIndustryIdx === idx;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndustryIdx(idx)}
                    className={`min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition ${
                      selected
                        ? "bg-[#172C26] text-[#F2EEE5] border-[#172C26]"
                        : "bg-transparent text-[#172C26] border-[#172C26]/30 hover:border-[#172C26]"
                    }`}
                  >
                    {sector.name}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-7 sm:p-10 rounded-2xl bg-[#EAE4D7] border border-[#172C26]/20"
              >
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#594520]">
                    Sector Practice Profile
                  </p>
                  <h3 className="font-serif text-2xl sm:text-4xl text-[#172C26] font-normal">
                    {activeIndustry.heading}
                  </h3>
                  <p className="text-base text-[#2C473F] leading-relaxed max-w-[58ch]">
                    {activeIndustry.summary}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-3 border-t lg:border-t-0 lg:border-l border-[#172C26]/15 pt-6 lg:pt-0 lg:pl-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#594520]">
                    Critical Clearances Covered
                  </p>
                  <ul className="space-y-3 text-sm sm:text-base text-[#172C26]">
                    {activeIndustry.statutoryFocus.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1 text-[#594520] flex-shrink-0">
                          <IconCheck className="w-4 h-4" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* =====================================================================
            5. HOW IT WORKS (GSAP Scrubbed Vertical Sequence Spine)
            ===================================================================== */}
        <section
          id="how-it-works"
          ref={howItWorksRef}
          aria-labelledby="how-heading"
          className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <h2
                id="how-heading"
                className="font-serif text-3xl sm:text-5xl text-[#F2EEE5] font-normal leading-[1.08]"
              >
                How a Mandate Executes from Archive to SPV
              </h2>
              <p className="text-base text-[#C7D0C7] leading-relaxed">
                Five strict operational stages ensure title due diligence, ground demarcation, statutory filings, and final entity closing align without friction.
              </p>
            </div>

            <div className="lg:col-span-7 relative pl-6 border-y border-white/15">
              <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10">
                <div className="how-spine-fill w-full h-full bg-[#B49A68]" />
              </div>

              <ol className="divide-y divide-white/15">
                {HOW_IT_WORKS_STEPS.map((st) => (
                  <li key={st.step} className="py-7 flex items-start gap-5 sm:gap-7">
                    <span className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-[#E1C58E] pt-0.5">
                      {st.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#F2EEE5] font-normal">
                        {st.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#C7D0C7] mt-1.5 leading-relaxed">
                        {st.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* =====================================================================
            6. SELECTED PROJECTS GALLERY (Representative Nashik & Thane Corridors)
            ===================================================================== */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="bg-[#0D1C17] border-y border-white/15 py-24 sm:py-32 px-5 sm:px-8"
        >
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2
                  id="projects-heading"
                  className="font-serif text-3xl sm:text-5xl text-[#F2EEE5] font-normal leading-[1.1]"
                >
                  Selected Corridor Mandates
                </h2>
                <p className="text-sm sm:text-base text-[#C7D0C7] mt-2">
                  Representative mandate scales across Nashik and Thane growth corridors in Maharashtra.
                </p>
              </div>
              <span className="text-xs font-mono text-[#E1C58E]">
                Representative Portfolio Tiers
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SELECTED_PROJECTS.map((proj, idx) => {
                const isSelected = selectedProjectIdx === idx;
                return (
                  <article
                    key={proj.id}
                    className={`p-2 rounded-[1.5rem] border transition-colors ${
                      isSelected
                        ? "bg-[#172C26] border-[#B49A68]"
                        : "bg-[#10221C] border-white/15 hover:border-white/30"
                    }`}
                  >
                    <div className="p-6 sm:p-8 rounded-[calc(1.5rem-0.5rem)] bg-[#081310] space-y-5 h-full flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                          <span className="text-[#E1C58E] font-semibold">{proj.coordinates}</span>
                          <span className="text-[#9AA99A]">{proj.scale}</span>
                        </div>

                        <h3 className="font-serif text-2xl sm:text-3xl text-[#F2EEE5] font-normal">
                          {proj.corridor}
                        </h3>

                        <ProjectCorridorDiagram variant={idx} />

                        <p className="text-sm text-[#C7D0C7] leading-relaxed">{proj.summary}</p>
                      </div>

                      <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs text-[#E1C58E] max-w-[34ch]">
                          {proj.clearances}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProjectIdx(idx);
                            setInquiryModalOpen(true);
                          }}
                          className="min-h-[44px] px-4 py-2 rounded-full border border-white/25 text-xs font-semibold text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
                        >
                          Request Brief
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            7. WHY REGAL LAND CLINIC (Comparison Ledger)
            ===================================================================== */}
        <section
          id="why-regal"
          aria-labelledby="why-heading"
          className="bg-[#F2EEE5] text-[#172C26] py-24 sm:py-32 px-5 sm:px-8 border-b border-[#172C26]/15"
        >
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="max-w-3xl space-y-4">
              <h2
                id="why-heading"
                className="font-serif text-3xl sm:text-5xl text-[#172C26] font-normal leading-[1.1]"
              >
                Why Institutions Consolidate With Regal Land Clinic
              </h2>
              <p className="text-base text-[#2C473F] leading-relaxed">
                Comparing conventional multi-vendor land sourcing against single-window REGAL Group accountability.
              </p>
            </div>

            <div className="rounded-2xl border border-[#172C26]/20 overflow-hidden bg-[#EAE4D7]">
              <div className="hidden md:grid grid-cols-12 border-b border-[#172C26]/20 bg-[#172C26] text-[#F2EEE5] text-xs font-semibold uppercase tracking-wider px-6 py-4">
                <div className="col-span-3">Dimension</div>
                <div className="col-span-4 text-[#E1C58E]">Conventional Fragmented Process</div>
                <div className="col-span-5 text-[#F2EEE5]">Regal Single-Window Standard</div>
              </div>

              <div className="divide-y divide-[#172C26]/15">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.axis}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 p-6 items-start"
                  >
                    <div className="md:col-span-3 font-serif text-xl text-[#172C26]">
                      {row.axis}
                    </div>
                    <div className="md:col-span-4 text-sm text-[#594520] leading-relaxed">
                      <span className="md:hidden block text-xs font-bold uppercase tracking-wider mb-1 text-[#8A2223]">
                        Fragmented Process:
                      </span>
                      {row.fragmented}
                    </div>
                    <div className="md:col-span-5 text-sm text-[#172C26] font-medium leading-relaxed flex items-start gap-2.5">
                      <span className="mt-1 text-[#594520] flex-shrink-0">
                        <IconCheck className="w-4 h-4" />
                      </span>
                      <span>{row.regal}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            8. TEAM (Practice Leadership Chairs - Honest Non-Fabricated Roster)
            ===================================================================== */}
        <section
          id="team"
          aria-labelledby="team-heading"
          className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
            <div>
              <h2
                id="team-heading"
                className="font-serif text-3xl sm:text-5xl text-[#F2EEE5] font-normal leading-[1.1]"
              >
                Practice Leadership Chairs
              </h2>
              <p className="text-sm sm:text-base text-[#C7D0C7] mt-3 max-w-2xl leading-relaxed">
                Each mandate is led jointly across revenue counsel, statutory liaison, survey engineering, and capital structuring practices.
              </p>
            </div>
            <span className="text-xs font-mono text-[#E1C58E]">
              Verified Counsel Names Linked Upon Final Publish
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
            {PRACTICE_TEAM_CHAIRS.map((chair) => (
              <div
                key={chair.initials}
                className="p-6 rounded-2xl bg-[#0D1C17] border border-white/15 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="w-14 h-14 rounded-xl bg-[#172C26] border border-[#B49A68]/50 flex items-center justify-center font-serif text-xl text-[#E1C58E]"
                      aria-hidden="true"
                    >
                      {chair.initials}
                    </div>
                    <RegalFacetedMonogram className="w-7 h-7 opacity-70" />
                  </div>

                  <div>
                    <h3 className="font-serif text-xl text-[#F2EEE5] font-normal">
                      {chair.chair}
                    </h3>
                    <p className="text-xs text-[#E1C58E] font-semibold mt-1">{chair.role}</p>
                  </div>

                  <p className="text-sm text-[#C7D0C7] leading-relaxed">{chair.focus}</p>
                </div>

                <div className="pt-4 border-t border-white/15 text-xs font-mono text-[#9AA99A]">
                  {chair.profileStatus}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================================
            9. CLIENTS / TESTIMONIALS (Honest Endorsement Slot Carousel)
            ===================================================================== */}
        <section
          id="clients"
          aria-labelledby="clients-heading"
          className="bg-[#10221C] border-y border-white/15 py-24 sm:py-28 px-5 sm:px-8"
        >
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <h2
                  id="clients-heading"
                  className="font-serif text-3xl sm:text-5xl text-[#F2EEE5] font-normal"
                >
                  Client Mandates &amp; Endorsements
                </h2>
                <p className="text-sm sm:text-base text-[#C7D0C7] mt-2">
                  Client quotes below use explicit structural placeholders pending NDA publication sign-off.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous client endorsement"
                  onClick={() =>
                    setActiveEndorsementIdx(
                      (prev) => (prev - 1 + CLIENT_ENDORSEMENTS.length) % CLIENT_ENDORSEMENTS.length
                    )
                  }
                  className="min-h-[44px] min-w-[44px] rounded-full border border-white/25 bg-[#081310] flex items-center justify-center text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
                >
                  <IconArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next client endorsement"
                  onClick={() =>
                    setActiveEndorsementIdx((prev) => (prev + 1) % CLIENT_ENDORSEMENTS.length)
                  }
                  className="min-h-[44px] min-w-[44px] rounded-full border border-white/25 bg-[#081310] flex items-center justify-center text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
                >
                  <IconArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeEndorsement.segment}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="p-7 sm:p-10 rounded-2xl bg-[#081310] border border-[#B49A68]/40 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#E1C58E] font-bold uppercase tracking-wider">
                    Sector: {activeEndorsement.segment}
                  </span>
                  <span className="text-[#9AA99A]">{activeEndorsement.status}</span>
                </div>

                <blockquote className="font-serif text-xl sm:text-3xl text-[#F2EEE5] leading-snug font-normal">
                  &ldquo;{activeEndorsement.summary}&rdquo;
                </blockquote>

                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#C7D0C7]">
                  <span className="font-mono">{activeEndorsement.attribution}</span>
                  <span className="font-mono tabular-nums text-[#E1C58E]">
                    0{activeEndorsementIdx + 1} / 0{CLIENT_ENDORSEMENTS.length}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* =====================================================================
            10. AGENCY MANIFESTO (Full-Bleed Warm Ivory Scrubbed Statement)
            ===================================================================== */}
        <section
          id="manifesto"
          ref={manifestoRef}
          aria-labelledby="manifesto-heading"
          className="bg-[#F2EEE5] text-[#172C26] py-24 sm:py-36 px-5 sm:px-8 border-b border-[#172C26]/15"
        >
          <div className="max-w-5xl mx-auto text-center space-y-10">
            <div className="flex justify-center">
              <RegalFacetedMonogram
                className="w-14 h-14 sm:w-16 sm:h-16"
                strokeColor="#172C26"
                fillColor="rgba(89, 69, 32, 0.14)"
              />
            </div>

            <h2
              id="manifesto-heading"
              className="font-serif text-3xl sm:text-5xl md:text-[3.5rem] leading-[1.18] tracking-tight text-[#172C26] font-normal"
            >
              {MANIFESTO_SEGMENTS.map((seg, i) => (
                <span key={i} className="manifesto-scrub-seg inline-block mr-2.5 sm:mr-3.5">
                  {seg}
                </span>
              ))}
            </h2>

            <p className="text-sm sm:text-base text-[#2C473F] max-w-xl mx-auto">
              Operated by Regal Land Clinic under REGAL Group governance since 1994.
            </p>
          </div>
        </section>

        {/* =====================================================================
            11. CONSULTATION CTA (Guided 2-Step Mandate Terminal)
            ===================================================================== */}
        <section
          id="consultation"
          aria-labelledby="idea3-consult-heading"
          className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2
                id="idea3-consult-heading"
                className="font-serif text-3xl sm:text-5xl text-[#F2EEE5] font-normal leading-[1.1]"
              >
                Structure Your Land Mandate
              </h2>
              <p className="text-base text-[#C7D0C7] leading-relaxed">
                Select your primary land requirement and holding shape. Senior revenue counsel reviews title depth, survey scope, and statutory posture confidentially.
              </p>

              <div className="pt-4 border-t border-white/15 space-y-3 text-sm text-[#C7D0C7]">
                <p>
                  <strong className="text-[#F2EEE5]">Operating Vertical:</strong> Regal Land Clinic (RLC)
                </p>
                <p>
                  <strong className="text-[#F2EEE5]">Scope:</strong> Agricultural Conversion, Industrial SPVs &amp; Townships
                </p>
                <p>
                  <strong className="text-[#F2EEE5]">Primary Geography:</strong> Nashik &amp; Thane, Maharashtra
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-2 rounded-[1.5rem] bg-[#10221C] border border-[#B49A68]/35">
              <div className="p-6 sm:p-10 rounded-[calc(1.5rem-0.5rem)] bg-[#0A1813] border border-white/10">
                <GuidedBriefConfigurator
                  idPrefix="inline-idea3"
                  preselectedScope={activeProject.mandateType}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          12. FOOTER
          ===================================================================== */}
      <footer className="border-t border-white/15 bg-[#060E0C] px-5 sm:px-8 pt-10 pb-28 sm:pb-14">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-sm text-[#C7D0C7]">
          <div className="space-y-1">
            <p className="font-serif text-lg text-[#F2EEE5]">Regal Land Clinic</p>
            <p className="text-xs text-[#9AA99A]">
              REGAL Group Legal &amp; Cadastral Practice · Operating since 1994
            </p>
          </div>

          <nav aria-label="Footer directions" className="flex flex-wrap items-center gap-6 text-xs font-medium">
            <Link href="/idea-1" className="py-2 text-[#F2EEE5] hover:text-[#E1C58E] underline-offset-4 hover:underline">
              Idea 1 Portal
            </Link>
            <Link href="/idea-2" className="py-2 text-[#F2EEE5] hover:text-[#E1C58E] underline-offset-4 hover:underline">
              Idea 2 Clinic
            </Link>
            <Link href="/ui" className="py-2 text-[#F2EEE5] hover:text-[#E1C58E] underline-offset-4 hover:underline">
              Brand UI Manual
            </Link>
            <Link href="/" className="py-2 text-[#F2EEE5] hover:text-[#E1C58E] underline-offset-4 hover:underline">
              Gateway Hub
            </Link>
          </nav>
        </div>
      </footer>

      {/* =====================================================================
          FLOATING WIDGET 1 (BOTTOM-LEFT): MORPHING PRELOADER SWITCHER (1, 2)
          ===================================================================== */}
      <div
        className="fixed bottom-5 left-5 z-40"
        onMouseEnter={openLeftDock}
        onMouseLeave={closeLeftDock}
      >
        <div
          className={`flex flex-col items-start border backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            leftDockExpanded
              ? "p-3 rounded-[22px] bg-[#0C1B16]/95 border-[#B49A68]/50 shadow-[0_22px_50px_rgba(0,0,0,0.72)] gap-1.5"
              : "p-1.5 rounded-[28px] bg-[#0A1713]/92 border-white/20 shadow-lg gap-1.5"
          }`}
        >
          <AnimatePresence initial={false}>
            {leftDockExpanded && (
              <motion.div
                key="left-dock-header"
                initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="w-full overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-2 mb-1 px-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E1C58E] whitespace-nowrap">
                    Replay Preloader
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase text-[#C7D0C7] px-1.5 py-0.5 rounded bg-black/40">
                      {preloaderMode}/2
                    </span>
                    <button
                      type="button"
                      onClick={() => setLeftDockExpanded(false)}
                      aria-label="Collapse preloader selector"
                      className="md:hidden min-h-[44px] min-w-[44px] -my-2 -mr-2 flex items-center justify-center rounded-lg text-[#C7D0C7] hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <IconClose className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {[1, 2].map((m, idx) => {
            const cfg = PRELOADER_MODES[m];
            const isActive = preloaderMode === m;
            const isHovered = leftDockExpanded && hoveredLeftIdx === m;
            return (
              <button
                key={m}
                type="button"
                onMouseEnter={() => setHoveredLeftIdx(m)}
                onFocus={openLeftDock}
                onClick={() => handleReplayPreloader(m)}
                aria-label={`Replay Preloader ${m}: ${cfg.name}`}
                title={cfg.name}
                className={`group relative flex items-center min-h-[44px] min-w-[44px] p-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  leftDockExpanded
                    ? `w-full rounded-xl pr-2 ${
                        isActive ? "bg-[#152B23] border border-[#B49A68]/45" : "border border-transparent"
                      }`
                    : "justify-center rounded-full border border-transparent"
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="left-dock-glide"
                    transition={pillSpring}
                    className="absolute inset-0 rounded-xl bg-white/[0.08] border border-[#B49A68]/35 pointer-events-none"
                  />
                )}

                <span
                  className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "bg-[#B49A68] text-[#172C26] shadow-[0_0_16px_rgba(180,154,104,0.38)]"
                      : "bg-[#12241E] text-[#E1C58E] border border-white/10 group-hover:bg-[#1A332B] group-hover:border-[#B49A68]/50 group-hover:scale-105"
                  }`}
                >
                  {m}
                </span>

                <AnimatePresence initial={false}>
                  {leftDockExpanded && (
                    <motion.span
                      key={`left-label-${m}`}
                      initial={shouldReduceMotion ? false : { width: 0, opacity: 0, x: -8 }}
                      animate={{ width: "auto", opacity: 1, x: 0 }}
                      exit={shouldReduceMotion ? undefined : { width: 0, opacity: 0, x: -6 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.01 : 0.26,
                        delay: shouldReduceMotion ? 0 : idx * 0.035,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative z-10 overflow-hidden whitespace-nowrap"
                    >
                      <span className="flex flex-col text-left pl-3 pr-1.5 min-w-[196px]">
                        <span className="text-xs font-semibold text-[#F2EEE5]">{cfg.name}</span>
                        <span
                          className={`text-[11px] ${
                            isActive ? "text-[#E1C58E]" : "text-[#C7D0C7]"
                          }`}
                        >
                          {cfg.subtitle}
                        </span>
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}

          {!leftDockExpanded && (
            <button
              type="button"
              onClick={openLeftDock}
              aria-label="Expand preloader options"
              aria-expanded={leftDockExpanded}
              className="md:hidden min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-xs font-bold bg-[#081310] text-[#E1C58E] border border-white/15 hover:border-[#B49A68]/50 transition-colors"
            >
              +
            </button>
          )}
        </div>
      </div>

      {/* =====================================================================
          FLOATING WIDGET 2 (BOTTOM-RIGHT): MORPHING NAVIGATION DOCK
          ===================================================================== */}
      <div
        className="fixed bottom-5 right-5 z-40"
        onMouseEnter={openRightDock}
        onMouseLeave={closeRightDock}
      >
        <div
          className={`flex flex-col items-end border backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            rightDockExpanded
              ? "p-3 rounded-[22px] bg-[#0C1B16]/95 border-[#B49A68]/50 shadow-[0_22px_50px_rgba(0,0,0,0.72)] gap-1.5"
              : "p-1.5 rounded-[28px] bg-[#0A1713]/92 border-white/20 shadow-lg gap-1.5"
          }`}
        >
          <AnimatePresence initial={false}>
            {rightDockExpanded && (
              <motion.div
                key="right-dock-header"
                initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="w-full overflow-hidden"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-2 mb-1 px-1">
                  <button
                    type="button"
                    onClick={() => setRightDockExpanded(false)}
                    aria-label="Collapse directions panel"
                    className="md:hidden min-h-[44px] min-w-[44px] -my-2 -ml-2 flex items-center justify-center rounded-lg text-[#C7D0C7] hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <IconClose className="w-4 h-4" />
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
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  item.current
                    ? "bg-[#B49A68] text-[#172C26] shadow-[0_0_16px_rgba(180,154,104,0.38)]"
                    : "bg-[#12241E] text-[#E1C58E] border border-white/10 group-hover:bg-[#1A332B] group-hover:border-[#B49A68]/50 group-hover:scale-105"
                }`}
              >
                {item.badge === "home" ? <IconHome className="w-4 h-4" /> : item.badge}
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
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.26,
                      delay: shouldReduceMotion ? 0 : idx * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative z-10 overflow-hidden whitespace-nowrap"
                  >
                    <span className="flex items-center justify-between gap-3 pl-2 pr-3 min-w-[174px]">
                      <span
                        className={`text-xs transition-colors ${
                          item.current
                            ? "font-bold text-[#F2EEE5]"
                            : "font-medium text-[#EAE4D7] group-hover:text-white"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${
                          item.current
                            ? "bg-[#B49A68]/20 text-[#E1C58E] border border-[#B49A68]/45"
                            : "text-[#C7D0C7] group-hover:text-[#E1C58E]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            );

            const rowClasses = `group relative flex items-center justify-end min-h-[44px] min-w-[44px] p-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              rightDockExpanded
                ? `w-full rounded-xl pl-1.5 ${
                    item.current ? "bg-[#152B23] border border-[#B49A68]/45" : "border border-transparent"
                  }`
                : "justify-center rounded-full border border-transparent"
            }`;

            if (item.current) {
              return (
                <div
                  key={item.id}
                  role="status"
                  onMouseEnter={() => setHoveredRightIdx(item.id)}
                  aria-label={`${item.label} Current Page`}
                  title={`${item.label} (Active)`}
                  className={rowClasses}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="right-dock-glide"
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
                  title={item.label}
                  className={rowClasses}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="right-dock-glide"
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
              aria-expanded={rightDockExpanded}
              className="md:hidden min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-xs font-bold bg-[#081310] text-[#E1C58E] border border-white/15 hover:border-[#B49A68]/50 transition-colors"
            >
              +
            </button>
          )}
        </div>
      </div>

      {/* =====================================================================
          ACCESSIBLE MODAL INQUIRY DRAWER
          ===================================================================== */}
      <AnimatePresence>
        {inquiryModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="idea3-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
            onClick={() => setInquiryModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl max-h-[90svh] overflow-y-auto p-6 sm:p-8 rounded-2xl border border-[#B49A68]/60 bg-[#0E201B] text-[#F2EEE5] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/15">
                <div>
                  <h3 id="idea3-modal-title" className="text-2xl font-serif text-[#F2EEE5] font-normal">
                    Structure Confidential Mandate
                  </h3>
                  <p className="text-sm text-[#C7D0C7] mt-1">
                    Direct clinical review by senior revenue counsel.
                  </p>
                </div>
                <button
                  ref={modalCloseBtnRef}
                  type="button"
                  aria-label="Close inquiry dialog"
                  onClick={() => setInquiryModalOpen(false)}
                  className="min-h-[44px] min-w-[44px] rounded-full border border-white/25 bg-[#081310] flex items-center justify-center text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition flex-shrink-0"
                >
                  <IconClose className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6">
                <GuidedBriefConfigurator
                  idPrefix="modal-idea3"
                  preselectedScope={activeProject.mandateType}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
