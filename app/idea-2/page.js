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
// AUTHORED STROKE ICONS (Consistent 1.75px stroke geometry, aria-hidden)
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

function IconChevronDown({ className = "w-4 h-4" }) {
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
      <path d="m6 9 6 6 6-6" />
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
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function IconPause({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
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
// AUTHENTIC ARCHITECTURAL BRAND & CADASTRAL VECTOR ASSETS
// =========================================================================
function RegalFacetedMonogram({ className = "w-14 h-14", strokeRef = null }) {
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
        stroke="#E1C58E"
        strokeWidth="12"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="rgba(180, 154, 104, 0.14)"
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

function ClinicParcelBlueprint({ caseId, isResolved }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nodes = svg.querySelectorAll("[data-blueprint-draw='true']");
    if (reducedMotion || nodes.length === 0) return;

    const ctx = gsap.context(() => {
      nodes.forEach((node) => {
        const len = typeof node.getTotalLength === "function" ? node.getTotalLength() : 280;
        gsap.fromTo(
          node,
          { strokeDasharray: len, strokeDashoffset: len, opacity: 0.3 },
          { strokeDashoffset: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
        );
      });
    }, svgRef);

    return () => ctx.revert();
  }, [caseId, isResolved]);

  const ink = isResolved ? "#172C26" : "#8A2223";
  const accent = isResolved ? "#594520" : "#8A2223";
  const fillSoft = isResolved ? "rgba(23, 44, 38, 0.1)" : "rgba(138, 34, 35, 0.08)";

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-[#F2EEE5] border border-[#172C26]/20 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
        <span className="text-[#2C473F]">Architectural Parcel Diagram</span>
        <span className={isResolved ? "text-[#172C26] font-bold" : "text-[#8A2223] font-bold"}>
          {isResolved ? "Cleared Deliverable" : "Unresolved Bottleneck"}
        </span>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 460 170"
        className="w-full h-auto block"
        role="img"
        aria-label={`Parcel blueprint showing ${isResolved ? "cleared outcome" : "unresolved bottleneck"} for ${caseId}`}
      >
        <rect
          x="10"
          y="10"
          width="440"
          height="150"
          rx="6"
          fill="none"
          stroke="#172C26"
          strokeOpacity="0.18"
          strokeWidth="1"
        />

        {/* CASE 1: BLOCKED TITLE CHAIN */}
        {caseId === "blocked-title" && (
          <g>
            {[
              { x: 28, label: "1994 GRANT" },
              { x: 132, label: "2004 SALE" },
              { x: 236, label: "2014 MUTATION" },
              { x: 340, label: "2026 CLOSING" },
            ].map((node, i) => {
              const brokenNode = !isResolved && i === 1;
              return (
                <g key={node.label}>
                  <rect
                    x={node.x}
                    y="54"
                    width="84"
                    height="56"
                    rx="4"
                    fill={brokenNode ? "rgba(138, 34, 35, 0.14)" : fillSoft}
                    stroke={brokenNode ? "#8A2223" : ink}
                    strokeWidth={brokenNode ? "2" : "1.5"}
                    strokeDasharray={!isResolved && i >= 1 ? "4 3" : undefined}
                  />
                  <text
                    x={node.x + 42}
                    y="80"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={brokenNode ? "#8A2223" : "#172C26"}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + 42}
                    y="96"
                    textAnchor="middle"
                    fontSize="8.5"
                    fill={brokenNode ? "#8A2223" : "#2C473F"}
                  >
                    {isResolved ? "Verified" : i === 1 ? "Heir Gap" : i > 1 ? "At Risk" : "OK"}
                  </text>
                  {i < 3 && (
                    <line
                      data-blueprint-draw="true"
                      x1={node.x + 84}
                      y1="82"
                      x2={node.x + 104}
                      y2="82"
                      stroke={isResolved ? "#594520" : "#8A2223"}
                      strokeWidth="2"
                      strokeDasharray={isResolved ? undefined : "3 3"}
                    />
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* CASE 2: STUCK IN AGRICULTURAL ZONING */}
        {caseId === "zoning-stuck" && (
          <g>
            <polygon
              data-blueprint-draw="true"
              points="40,34 310,30 330,136 48,132"
              fill={fillSoft}
              stroke={ink}
              strokeWidth="2"
              strokeDasharray={isResolved ? undefined : "6 4"}
            />
            <text x="184" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill={ink}>
              {isResolved ? "NON-AGRI CONVERTED (CLU)" : "AGRICULTURAL CLASSIFICATION"}
            </text>
            <text x="184" y="95" textAnchor="middle" fontSize="9.5" fill="#2C473F">
              {isResolved
                ? "DC Section 95 Sanctioned · Development Permitted"
                : "Construction Prohibited · Lacks Planning Approval"}
            </text>
            {isResolved && (
              <g data-blueprint-draw="true">
                <rect x="348" y="42" width="84" height="24" rx="4" fill="#172C26" />
                <text x="390" y="57" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#F2EEE5">
                  CLU ORDER
                </text>
                <rect x="348" y="76" width="84" height="24" rx="4" fill="#594520" />
                <text x="390" y="91" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#F2EEE5">
                  BUFFER NOC
                </text>
                <rect x="348" y="110" width="84" height="24" rx="4" fill="#172C26" />
                <text x="390" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#F2EEE5">
                  PLAN APPROVED
                </text>
              </g>
            )}
          </g>
        )}

        {/* CASE 3: PATCHWORK OF SMALL PLOTS */}
        {caseId === "fragmented-plots" && (
          <g>
            {!isResolved ? (
              <g data-blueprint-draw="true">
                <rect x="32" y="34" width="88" height="48" fill={fillSoft} stroke="#8A2223" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="76" y="62" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8A2223">PLOT A</text>
                <rect x="136" y="28" width="96" height="52" fill={fillSoft} stroke="#8A2223" strokeWidth="1.5" strokeDasharray="4 3" />
                <text x="184" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8A2223">HOLDOUT</text>
                <rect x="248" y="36" width="92" height="56" fill={fillSoft} stroke="#8A2223" strokeWidth="1.5" />
                <text x="294" y="67" textAnchor="middle" fontSize="9" fontWeight="700" fill="#172C26">PLOT B</text>
                <rect x="74" y="96" width="112" height="44" fill={fillSoft} stroke="#8A2223" strokeWidth="1.5" />
                <text x="130" y="121" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8A2223">LANDLOCKED</text>
                <line x1="358" y1="24" x2="358" y2="146" stroke="#8A2223" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="404" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="#8A2223">NO ROAD</text>
              </g>
            ) : (
              <g data-blueprint-draw="true">
                <rect x="32" y="30" width="318" height="110" fill={fillSoft} stroke="#172C26" strokeWidth="2.2" />
                <line x1="138" y1="30" x2="138" y2="140" stroke="#594520" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="244" y1="30" x2="244" y2="140" stroke="#594520" strokeWidth="1" strokeDasharray="4 4" />
                <text x="191" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#172C26">
                  SINGLE CONSOLIDATED ENVELOPE
                </text>
                <text x="191" y="98" textAnchor="middle" fontSize="9.5" fill="#2C473F">
                  Unified TILR Mojni · Zero Holdout Gaps
                </text>
                <rect x="358" y="30" width="76" height="110" fill="rgba(89, 69, 32, 0.16)" stroke="#594520" strokeWidth="2" />
                <text x="396" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="#594520">DEEDED</text>
                <text x="396" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fill="#594520">PUBLIC ROAD</text>
              </g>
            )}
          </g>
        )}

        {/* CASE 4: UNDER-UTILIZED ESTATE YIELD */}
        {caseId === "estate-yield" && (
          <g>
            <line x1="34" y1="134" x2="426" y2="134" stroke="#172C26" strokeWidth="1.5" />
            {!isResolved ? (
              <g data-blueprint-draw="true">
                <rect x="64" y="102" width="332" height="32" fill={fillSoft} stroke={accent} strokeWidth="1.75" />
                <text x="230" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill={accent}>
                  LOW-YIELD RAW LAND HOLDING (OUTDATED ZONING)
                </text>
              </g>
            ) : (
              <g data-blueprint-draw="true">
                <rect x="52" y="82" width="108" height="52" fill="rgba(23,44,38,0.12)" stroke="#172C26" strokeWidth="1.75" />
                <text x="106" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fill="#172C26">LOGISTICS</text>
                <rect x="176" y="54" width="108" height="80" fill="rgba(89,69,32,0.16)" stroke="#594520" strokeWidth="2" />
                <text x="230" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#594520">OPTIMIZED FAR</text>
                <text x="230" y="107" textAnchor="middle" fontSize="8.5" fill="#172C26">RE-ZONED HBU</text>
                <rect x="300" y="68" width="108" height="66" fill="rgba(23,44,38,0.12)" stroke="#172C26" strokeWidth="1.75" />
                <text x="354" y="105" textAnchor="middle" fontSize="9" fontWeight="700" fill="#172C26">SPV READY</text>
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
}

// =========================================================================
// VERIFIED BRAND FOUNDATION DATA (From REGAL Group / Regal Land Clinic)
// =========================================================================
const BRAND_DATA = {
  name: "Regal Land Clinic",
  parentEntity: "REGAL Group",
  tagline: "Single window for all your land solutions.",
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

const CLINIC_CASES = [
  {
    id: "blocked-title",
    label: "Blocked Title Chain",
    shortHook: "Missing heir signatures or disputed family partition",
    beforeHeading: "Unverified gaps expose capital to civil suits",
    beforeSummary:
      "An unrecorded family partition, missing minor-interest court sanction, or unverified sale deed from 20 years ago can halt construction financing and trigger ownership litigation.",
    beforePoints: [
      "Unreconciled ancestral family tree across sub-registrar deeds",
      "Pending civil suits (lis pendens) hidden in district court dockets",
      "MLRC Tribal Section 36A or BTAL Section 63 / 43 compliance doubts",
    ],
    afterHeading: "30-year unbroken ownership proof ready for financing",
    afterSummary:
      "Regal Land Clinic traces every deed and revenue mutation back 30 years across physical tehsil offices, secures missing family confirmations, and delivers clear senior counsel certification.",
    afterPoints: [
      "Continuous 30-year chain of sale deeds, 7/12 (Satbara), Ferfar & Index II verified",
      "Complete genealogical affidavits signed prior to deed execution",
      "Clear legal opinion backed by district court and revenue clearances",
    ],
  },
  {
    id: "zoning-stuck",
    label: "Stuck in Agricultural Zoning",
    shortHook: "Growth-corridor land awaiting statutory conversion",
    beforeHeading: "Construction barred without land-use conversion",
    beforeSummary:
      "Even cleanly titled land in an urban corridor cannot be built upon, leased to institutional tenants, or marketed under MahaRERA until agricultural status and local buffers are cleared.",
    beforePoints: [
      "Land held under agricultural revenue status outside non-agri permissions",
      "Unverified river/nala, CRZ, or highway setback boundaries",
      "Risk of unnotified acquisition notices from MIDC, MMRDA, or urban bodies",
    ],
    afterHeading: "Converted, sanctioned, and zoned for legal development",
    afterSummary:
      "Instead of losing years in separate agency queues, our statutory team runs Collector NA Conversion, environmental consents, non-acquisition endorsements, and planning sanctions in parallel.",
    afterPoints: [
      "District Collector Section 44 Non-Agricultural (NA) conversion order secured",
      "Written non-acquisition clearances from MIDC, MMRDA, TMC, and NMRDA",
      "UDCPR zoning compatibility and Water Resources buffer NOCs finalized",
    ],
  },
  {
    id: "fragmented-plots",
    label: "Patchwork of Small Plots",
    shortHook: "Scattered holdings with holdouts and no public access",
    beforeHeading: "Odd plot shapes and missing road frontage trap projects",
    beforeSummary:
      "Buying adjacent agricultural strips often leaves unacquired holdout plots inside the boundary or blocks legal access to a main public road, stalling master-planning.",
    beforePoints: [
      "Multiple small sellers negotiating separately without coordinated closing",
      "Survey discrepancies between village Gat maps and ground fences",
      "Inner parcels cut off from statutory public road frontage",
    ],
    afterHeading: "One unified boundary with deeded public road frontage",
    afterSummary:
      "We coordinate discreet aggregation across contiguous landholders, verify physical boundaries via DGPS survey, and execute statutory approach-road deeds before closing.",
    afterPoints: [
      "Coordinated assembly into one continuous institutional footprint",
      "Physical DGPS survey and TILR Mojni demarcation locking every corner",
      "Deeded statutory right-of-way linking the site to public roads",
    ],
  },
  {
    id: "estate-yield",
    label: "Under-Utilized Estate Yield",
    shortHook: "Large holding generating below its statutory potential",
    beforeHeading: "Legacy acreage sits dormant under outdated use norms",
    beforeSummary:
      "Family offices and corporate landholders frequently sit on clean acreage that cannot attract Tier-1 developers or REIT buyers due to sub-optimal zoning or scattered entity ownership.",
    beforePoints: [
      "Outdated master-plan zoning restricting higher-value commercial or industrial use",
      "Uncalculated Floor Space Index (FSI), TDR, and infrastructure capacity",
      "Informal holding structures unsuited for institutional SPV acquisition",
    ],
    afterHeading: "Highest-and-best-use asset packaged for institutional exit",
    afterSummary:
      "Our planning and structuring teams align the holding with regional plans, maximize permissible FSI, and package the asset inside a clean SPV or joint-development structure.",
    afterPoints: [
      "Highest-and-Best-Use (HBU) zoning evaluation and conversion strategy",
      "Allowable FSI and infrastructure corridor connectivity optimization",
      "Turnkey SPV or joint-development structuring for capital partners",
    ],
  },
];

const CLINICAL_DISCIPLINES = [
  {
    id: "forensic-due-diligence",
    title: "Forensic Due Diligence",
    shortSummary: "30-year archival revenue tracing, encumbrance auditing, and litigation screening.",
    fullDescription:
      "Exhaustive title reconstruction across tehsil revenue offices, civil court dockets, and sub-registrar archives. Designed to isolate ancestral defects, Tribal Section 36A / BTAL exposure, ceiling violations, and undisclosed encumbrances prior to term-sheet execution.",
    deliverables: [
      "30-year continuous chain-of-title & Index II verification report",
      "MLRC Tribal Section 36A, Class I/II & BTAL Section 63/43 audit",
      "Civil court and revenue tribunal lis pendens clearance",
      "Complete vendor KYC and genealogical affidavit set",
    ],
    outcome: "Bedrock title certainty prior to capital deployment",
  },
  {
    id: "fast-track-clearances",
    title: "Fast-Track Statutory Clearances",
    shortSummary: "Single-window execution for Non-Agricultural (NA) conversion, NOCs, and MahaRERA registration.",
    fullDescription:
      "Coordinated filing and follow-through across Collector revenue departments, planning authorities, pollution boards, and highway agencies so conversion and project sanctions move in parallel rather than sequential bottlenecks.",
    deliverables: [
      "District Collector Section 44 agricultural-to-non-agricultural (NA) order",
      "MMRDA, TMC, NMC, NMRDA, or local authority UDCPR layout and building sanction",
      "Maharashtra Pollution Control Board (MPCB) CTE/CTO and SEIAA NOC",
      "MahaRERA project registration and statutory disclosure preparation",
    ],
    outcome: "Unified regulatory accountability across agencies",
  },
  {
    id: "strategic-aggregation",
    title: "Strategic Land Aggregation",
    shortSummary: "Over 500 contiguous acres assembled into monolithic corridors.",
    fullDescription:
      "Discreet multi-parcel land assembly uniting fragmented smallholdings into contiguous institutional footprints for industrial manufacturing, logistics parks, data centers, and master-planned townships across Nashik and Thane, Maharashtra.",
    deliverables: [
      "Contiguous parcel mapping and owner-by-owner title cure",
      "TILR Mojni, Gat Book, and DGPS physical boundary fortification",
      "Statutory approach road acquisition and right-of-way deeds",
      "Single-window SPV conveyance and escrow disbursement structure",
    ],
    outcome: "Monolithic parcels without holdouts or gap strips",
  },
  {
    id: "yield-master-planning",
    title: "Yield Master-Planning & Monetization",
    shortSummary: "Highest-and-best-use modeling and FSI optimization for legacy estates.",
    fullDescription:
      "Translating raw acreage into financeable real estate assets through UDCPR Regional Plan zone alignment, Floor Space Index (FSI) maximization, infrastructure corridor integration, and institutional disposition structuring.",
    deliverables: [
      "Highest-and-Best-Use (HBU) feasibility and zoning evaluation",
      "FSI, transferable development rights (TDR), and setback modeling",
      "Joint-development (JDA) or outright SPV structuring",
      "Institutional buyer and sovereign fund readiness packaging",
    ],
    outcome: "Engineered land capital efficiency",
  },
];

const MANDATE_TEMPLATES = [
  {
    id: "clu-conversion",
    label: "Agricultural Conversion (NA)",
    typicalSetting: "Greenfield peri-urban parcels across Nashik and Thane transitioning to residential, commercial, or mixed-use zones.",
    authorities: [
      "District Collector / SDO (Revenue)",
      "ADTP / MMRDA / NMRDA / UDCPR",
      "TILR (Land Records & Survey)",
      "State Environmental & Local Bodies",
    ],
    checklist: [
      { id: "rtc-30", label: "30-year 7/12 (Satbara), Ferfar & Index II search chain" },
      { id: "ptcl", label: "MLRC Tribal Section 36A & BTAL Section 63 non-violation audit" },
      { id: "survey", label: "Gat Book, Tipan, and physical DGPS / Mojni reconciliation" },
      { id: "dc-order", label: "District Collector Section 44 Non-Agricultural (NA) Order" },
      { id: "road-noc", label: "Verified statutory public approach road width confirmation" },
    ],
  },
  {
    id: "industrial-spv",
    label: "Industrial & Logistics Corridor",
    typicalSetting: "Contiguous industrial acreage requiring MIDC / MSRDC liaison, highway access, and environmental consent.",
    authorities: [
      "MIDC / State Industrial Development",
      "NHAI / MSRDC Highway Authority",
      "MPCB (Pollution Control Board)",
      "Directorate of Industrial Safety",
    ],
    checklist: [
      { id: "kiadb-noc", label: "MIDC non-acquisition or industrial allotment endorsement" },
      { id: "nhai-access", label: "Highway access permission and deceleration lane NOC" },
      { id: "kspcb-cte", label: "MPCB Consent to Establish (CTE) environmental clearance" },
      { id: "contiguous-phodi", label: "Consolidated Gat 8A holding and continuous TILR Mojni lock" },
      { id: "spv-vesting", label: "Corporate Special Purpose Vehicle (SPV) vesting audit" },
    ],
  },
  {
    id: "integrated-township",
    label: "Master-Planned Township",
    typicalSetting: "Multi-hundred acre contiguous aggregation demanding phased layout sanctions, SEIAA EIA, and MahaRERA filing.",
    authorities: [
      "TMC / NMC / MMRDA / NMRDA Planning",
      "SEIAA Maharashtra (Impact Assessment)",
      "MahaRERA Authority",
      "Forest & Irrigation Departments",
    ],
    checklist: [
      { id: "cdp-zoning", label: "UDCPR Regional Plan zoning compatibility and amenity allocation" },
      { id: "seiaa-ec", label: "SEIAA Environmental Clearance (EC) for built-up area threshold" },
      { id: "lake-forest", label: "Forest boundary NOC and flood-line / nala buffer map" },
      { id: "phased-rera", label: "Phased MahaRERA project registration & title affidavit suite" },
      { id: "utility-corridor", label: "High-tension line shifting and water utility sanctions" },
    ],
  },
];

const PROTOCOL_STEPS = [
  {
    step: "01",
    title: "Forensic Title Lineage Tracing",
    detail: "Verify 30 years of tehsil revenue registers, 7/12 (Satbara) & Ferfar entries, Index II searches, and court dockets.",
  },
  {
    step: "02",
    title: "Cadastral & Satellite Survey Audit",
    detail: "Run DGPS physical measurement against village maps to eliminate encroachment and boundary drift.",
  },
  {
    step: "03",
    title: "Single-Window Statutory Filings",
    detail: "Coordinate CLU conversion orders, planning sanctions, highway NOCs, and environmental approvals in parallel.",
  },
  {
    step: "04",
    title: "Contiguous Parcel Consolidation",
    detail: "Assemble fragmented smallholdings into one unencumbered development envelope with deeded road access.",
  },
  {
    step: "05",
    title: "Yield Master-Planning & Transfer",
    detail: "Optimize FAR and structure SPV conveyance ready for institutional capital deployment.",
  },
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
// PRELOADER 2: SNAPPY GSAP KINETIC LOCKUP (Land | Advisory -> Approvals -> Planning)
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
    {
      desc: "30-Year Archival Title Verification",
    },
    {
      desc: "CLU, Environmental NOCs & Sanctions",
    },
    {
      desc: "Master-Planning, Zoning & FAR Yield",
    },
  ];

  return (
    <div
      ref={containerRef}
      className={`loader loader-clean${isDone ? " is-done" : ""}${isLanded ? " is-landed" : ""}`}
      aria-hidden={isDone}
    >
      <div className="absolute inset-0 bg-[#081310] flex flex-col justify-between items-center p-6 sm:p-14 z-0 overflow-hidden font-sans">
        {/* Top Header */}
        <div className="w-full max-w-2xl flex items-center justify-between text-xs text-[#E1C58E] border-b border-white/15 pb-4 z-10 font-mono tabular-nums">
          <span className="tracking-widest uppercase font-semibold text-[#F2EEE5]">
            REGAL GROUP
          </span>
          <span className="text-xs text-[#C7D0C7] tracking-wider uppercase">
            {step < 3 ? `Discipline 0${step + 1} of 03` : "Authority Established"}
          </span>
        </div>

        {/* Center Stage: Fixed "Land" + Rotating Right Discipline -> Brand Reveal */}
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

            <div
              ref={lineTrackerRef}
              className="w-48 sm:w-72 h-[1px] bg-[#B49A68]"
            />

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

        {/* Bottom Progress Bar */}
        <div className="w-full max-w-xs flex flex-col items-center gap-3 z-10 text-xs">
          <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden">
            <div
              ref={progressFillRef}
              className="h-full bg-[#B49A68]"
            />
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

// =========================================================================
// MASTER PRELOADER ROUTER (Defaults to Mode 2: Land Disciplines)
// =========================================================================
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
// ARCHITECTURAL NAVIGATION (Single glass accent, mobile menu with Escape)
// =========================================================================
function ArchitecturalNav({ visible, logoTargetRef, onInquire }) {
  const [time, setTime] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }) + " IST"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "#clinic-cases", label: "Case Diagnosis" },
    { href: "#disciplines", label: "Disciplines" },
    { href: "#mandate-planner", label: "Statutory Checklist" },
    { href: "#consultation", label: "Protocol & Brief" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-4 sm:px-8 py-2.5 sm:py-3.5 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6 pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 px-5 py-2.5 rounded-full bg-[#0A1713]/90 backdrop-blur-xl border border-white/15">
          {/* Minimal Typographic Brand */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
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
            <span className="hidden xl:inline-block w-px h-4 bg-white/20" aria-hidden="true" />
            <span className="hidden xl:inline-block text-xs font-mono tabular-nums text-[#E1C58E] tracking-wide">
              {time || "IST"} · Nashik &amp; Thane Practice
            </span>
          </div>

          {/* Desktop Navigation (All real section anchors per R-24) */}
          <nav aria-label="Primary sections" className="hidden md:flex items-center gap-6 text-sm text-[#F2EEE5]/85">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2 hover:text-[#E1C58E] transition-colors whitespace-nowrap underline-offset-4 hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onInquire}
              className="hidden sm:inline-flex min-h-[44px] items-center gap-2 px-5 py-2 rounded-full bg-[#B49A68] text-[#172C26] text-xs font-bold uppercase tracking-wider hover:bg-[#C6AD7B] active:scale-[0.98] transition"
            >
              <span>Request Mandate</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden min-h-[44px] px-4 py-2 rounded-full border border-white/25 text-xs font-semibold uppercase tracking-wider text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile sections"
            className="mt-2 p-5 rounded-2xl bg-[#0D1E19] border border-[#B49A68]/40 md:hidden space-y-2 shadow-xl"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between px-3 py-2 rounded-xl text-base font-serif text-[#F2EEE5] hover:bg-white/10 transition"
              >
                <span>{item.label}</span>
                <IconArrowRight className="w-4 h-4 text-[#B49A68]" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onInquire();
              }}
              className="mt-2 w-full min-h-[44px] flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#B49A68] text-[#172C26] text-xs font-bold uppercase tracking-wider hover:bg-[#C6AD7B] transition"
            >
              <span>Request Mandate</span>
              <IconArrowRight className="w-4 h-4" />
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}

// =========================================================================
// REUSABLE ACCESSIBLE CONSULTATION FORM (Validation, Loading, Feedback)
// =========================================================================
function ConsultationForm({ idPrefix, preselectedMandate, preselectedPending, onSuccessDone }) {
  const [entityName, setEntityName] = useState("");
  const [contact, setContact] = useState("");
  const [corridor, setCorridor] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | submitted | error
  const [refCode, setRefCode] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (entityName.trim().length < 2) {
      nextErrors.entityName = "Enter your full name or legal entity (at least 2 characters).";
    }
    if (!contact.trim() || (!contact.includes("@") && contact.replace(/\D/g, "").length < 8)) {
      nextErrors.contact = "Provide a valid email address or reachable telephone number.";
    }
    if (corridor.trim().length < 3) {
      nextErrors.corridor = "Specify the location, taluk, or approximate acreage.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setTimeout(() => {
      const generated = `RLC-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
      setRefCode(generated);
      setStatus("submitted");
      if (onSuccessDone) onSuccessDone(generated);
    }, 550);
  };

  const handleReset = () => {
    setEntityName("");
    setContact("");
    setCorridor("");
    setNotes("");
    setErrors({});
    setStatus("idle");
  };

  if (status === "submitted") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-6 rounded-2xl bg-[#142721] border border-[#B49A68] space-y-4 text-sm text-[#F2EEE5]"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 w-6 h-6 rounded-full bg-[#B49A68] text-[#172C26] flex items-center justify-center flex-shrink-0">
            <IconCheck className="w-4 h-4" />
          </span>
          <div>
            <p className="font-serif text-xl text-[#F2EEE5]">Brief Recorded for Review</p>
            <p className="text-xs font-mono tabular-nums text-[#E1C58E] mt-1">
              DOCKET REFERENCE: {refCode}
            </p>
          </div>
        </div>
        <p className="text-sm text-[#C7D0C7] leading-relaxed">
          Prototype confirmation: your inquiry parameters for <strong className="text-[#F2EEE5]">{entityName}</strong> ({corridor}) have been staged locally for Senior Land Counsel review. No data has been transmitted to a live backend in this preview build.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] px-5 py-2.5 rounded-full border border-white/25 text-xs font-semibold uppercase tracking-wider text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
        >
          Prepare Another Brief
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 text-sm">
      {preselectedMandate && (
        <div className="p-3.5 rounded-xl bg-[#081310] border border-[#B49A68]/40 text-xs space-y-1">
          <p className="font-semibold text-[#E1C58E] uppercase tracking-wider">
            Attached Scope: {preselectedMandate}
          </p>
          <p className="text-[#C7D0C7]">
            {preselectedPending && preselectedPending.length > 0
              ? `${preselectedPending.length} unverified checklist item(s) linked from statutory planner.`
              : "All planner items marked secured for closing verification."}
          </p>
        </div>
      )}
      <div>
        <label htmlFor={`${idPrefix}-entity`} className="block text-xs font-semibold tracking-wide uppercase text-[#E1C58E] mb-1.5">
          Principal Name or Entity <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${idPrefix}-entity`}
          type="text"
          value={entityName}
          onChange={(e) => {
            setEntityName(e.target.value);
            if (errors.entityName) setErrors((prev) => ({ ...prev, entityName: undefined }));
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
        <label htmlFor={`${idPrefix}-contact`} className="block text-xs font-semibold tracking-wide uppercase text-[#E1C58E] mb-1.5">
          Direct Phone or Email <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${idPrefix}-contact`}
          type="text"
          value={contact}
          onChange={(e) => {
            setContact(e.target.value);
            if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
          }}
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? `${idPrefix}-contact-err` : undefined}
          placeholder="email@organization.com or telephone"
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 bg-[#081310] text-[#F2EEE5] placeholder:text-[#9AA99A] focus:border-[#E1C58E]"
        />
        {errors.contact && (
          <p id={`${idPrefix}-contact-err`} className="mt-1 text-xs text-[#F4B8A8]">
            {errors.contact}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-corridor`} className="block text-xs font-semibold tracking-wide uppercase text-[#E1C58E] mb-1.5">
          Acreage and Location Corridor <span aria-hidden="true">*</span>
        </label>
        <input
          id={`${idPrefix}-corridor`}
          type="text"
          value={corridor}
          onChange={(e) => {
            setCorridor(e.target.value);
            if (errors.corridor) setErrors((prev) => ({ ...prev, corridor: undefined }));
          }}
          aria-invalid={Boolean(errors.corridor)}
          aria-describedby={errors.corridor ? `${idPrefix}-corridor-err` : undefined}
          placeholder="Approximate acreage and taluk or district"
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-white/20 bg-[#081310] text-[#F2EEE5] placeholder:text-[#9AA99A] focus:border-[#E1C58E]"
        />
        {errors.corridor && (
          <p id={`${idPrefix}-corridor-err`} className="mt-1 text-xs text-[#F4B8A8]">
            {errors.corridor}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${idPrefix}-notes`} className="block text-xs font-semibold tracking-wide uppercase text-[#E1C58E] mb-1.5">
          Scope Notes (Optional)
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Outline conversion stage, pending clearances, or survey context"
          className="w-full px-4 py-2.5 rounded-xl border border-white/20 bg-[#081310] text-[#F2EEE5] placeholder:text-[#9AA99A] focus:border-[#E1C58E]"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full min-h-[48px] flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B49A68] text-[#172C26] text-xs font-bold uppercase tracking-wider hover:bg-[#C6AD7B] disabled:opacity-60 transition"
      >
        <span>{status === "submitting" ? "Staging Confidential Brief..." : "Submit Consultation Brief"}</span>
        {status !== "submitting" && <IconArrowRight className="w-4 h-4" />}
      </button>
    </form>
  );
}

// =========================================================================
// MAIN PAGE COMPONENT: IDEA 2 (Editorial Ledger & Architectural Specification)
// =========================================================================
export default function Idea2Page() {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  // Preloader State (Default: Mode 2, Land Disciplines Kinetic Lockup)
  const [preloaderMode, setPreloaderMode] = useState(2);
  const [preloaderRunId, setPreloaderRunId] = useState(0);
  const [navVisible, setNavVisible] = useState(false);

  // Ambient Hero Video State (Dual survey reels + Pause/Play control per R-39)
  const heroVideoRef = useRef(null);
  const heroMediaWrapRef = useRef(null);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(true);
  const [heroReel, setHeroReel] = useState(1);

  // Interactive Section States
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [parcelResolved, setParcelResolved] = useState(true);
  const [expandedDisciplineIdx, setExpandedDisciplineIdx] = useState(0);
  const [selectedMandateIdx, setSelectedMandateIdx] = useState(0);
  const [heldApprovals, setHeldApprovals] = useState({});

  // Modal & Floating Docks State (Click/Tap + Hover accessible per R-03/R-32)
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [leftDockExpanded, setLeftDockExpanded] = useState(false);
  const [rightDockExpanded, setRightDockExpanded] = useState(false);

  // Refs for FLIP, GSAP & Modal Focus Return
  const logoTargetRef = useRef(null);
  const heroRef = useRef(null);
  const ledgerSectionRef = useRef(null);
  const disciplinesSectionRef = useRef(null);
  const protocolSectionRef = useRef(null);
  const modalCloseBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  // Read initial ?preloader=1|2 query param asynchronously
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

  // Manage Modal focus on open & restore on close
  useEffect(() => {
    if (inquiryModalOpen) {
      lastFocusedRef.current = document.activeElement;
      const timer = setTimeout(() => {
        modalCloseBtnRef.current?.focus();
      }, 40);
      return () => clearTimeout(timer);
    }
    if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === "function") {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [inquiryModalOpen]);

  // Close Modal or Expanded Docks via Escape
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

  const handleSwitchHeroReel = (nextReel) => {
    if (nextReel === heroReel) return;
    setHeroReel(nextReel);
    if (!shouldReduceMotion && heroMediaWrapRef.current) {
      gsap.fromTo(
        heroMediaWrapRef.current,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "power3.out" }
      );
    }
    requestAnimationFrame(() => {
      if (heroVideoPlaying) {
        heroVideoRef.current?.play().catch(() => {});
      }
    });
  };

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

  const handleReplayPreloader = (mode) => {
    setPreloaderMode(mode);
    setNavVisible(false);
    setLeftDockExpanded(false);
    setPreloaderRunId((prev) => prev + 1);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.set("preloader", mode.toString());
      router.replace(`/idea-2?${params.toString()}`, { scroll: false });
    }
  };

  // Purposeful GSAP choreography respecting prefers-reduced-motion
  useEffect(() => {
    if (!navVisible) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (heroRef.current) {
        gsap.fromTo(
          ".hero-stage-frame",
          { y: 12 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      gsap.from(".ledger-reveal-item", {
        y: 14,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ledgerSectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      if (disciplinesSectionRef.current) {
        gsap.fromTo(
          ".discipline-rule-line",
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: disciplinesSectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      if (protocolSectionRef.current) {
        gsap.fromTo(
          ".protocol-spine-fill",
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: protocolSectionRef.current,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.35,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [navVisible]);

  const activeClinicCase = CLINIC_CASES[selectedCaseIdx];
  const activeMandate = MANDATE_TEMPLATES[selectedMandateIdx];
  const pendingChecklistItems = activeMandate.checklist
    .filter((item) => !heldApprovals[item.id])
    .map((item) => item.label);
  const heldCount = activeMandate.checklist.length - pendingChecklistItems.length;

  const toggleApprovalItem = (id) => {
    setHeldApprovals((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="bg-[#081310] text-[#F2EEE5] font-sans antialiased min-h-screen relative overflow-x-hidden w-full max-w-full">
      {/* MASTER PRELOADER */}
      <MasterPreloader
        mode={preloaderMode}
        runId={preloaderRunId}
        logoTargetRef={logoTargetRef}
        onIntroEnd={() => {}}
        onLanded={() => setNavVisible(true)}
      />

      {/* ARCHITECTURAL NAVIGATION */}
      <ArchitecturalNav
        visible={navVisible}
        logoTargetRef={logoTargetRef}
        onInquire={() => setInquiryModalOpen(true)}
      />

      <main className="relative z-10 w-full overflow-x-hidden">
        {/* =====================================================================
            SECTION 1: ASYMMETRIC EDITORIAL FOLIO HERO
            ===================================================================== */}
        <section
          ref={heroRef}
          aria-labelledby="hero-heading"
          className="min-h-[100dvh] flex items-center pt-20 sm:pt-24 pb-10 sm:pb-12 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Column (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <h1
                id="hero-heading"
                className="font-serif text-[2.4rem] sm:text-5xl md:text-6xl lg:text-[4.15rem] leading-[1.05] tracking-[-0.02em] text-[#F2EEE5] font-normal max-w-3xl text-balance"
              >
                Sovereign Land Advisory{" "}
                <span className="text-[#E1C58E] font-normal">for Institutional Title.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#C7D0C7] max-w-[60ch] leading-relaxed">
                Single-window governance for institutional land acquisition, 30-year archival title verification, statutory clearances, and yield master-planning. Operated by Regal Land Clinic under the REGAL Group banner across Nashik and Thane, Maharashtra.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setInquiryModalOpen(true)}
                  className="min-h-[48px] inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#B49A68] text-[#172C26] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#C6AD7B] transition"
                >
                  <span>Request Title Mandate</span>
                  <IconArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#mandate-planner"
                  className="min-h-[48px] inline-flex items-center px-6 py-3 rounded-xl border border-white/25 text-[#F2EEE5] text-xs sm:text-sm font-medium tracking-wide hover:border-[#B49A68] hover:text-[#E1C58E] transition"
                >
                  Inspect Statutory Checklist
                </a>
              </div>

              {/* Integrated Typographic Provenance Line (Strict verified figures only) */}
              <div className="pt-5 border-t border-white/15">
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 text-left">
                  <div>
                    <dt className="text-xs text-[#9AA99A]">Founded</dt>
                    <dd className="font-serif text-2xl text-[#E1C58E] tabular-nums mt-0.5">1994</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9AA99A]">Land Governed</dt>
                    <dd className="font-serif text-2xl text-[#F2EEE5] tabular-nums mt-0.5">8,000+ Acres</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9AA99A]">Mandates Delivered</dt>
                    <dd className="font-serif text-2xl text-[#F2EEE5] tabular-nums mt-0.5">200+ Projects</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9AA99A]">Contiguous Assembly</dt>
                    <dd className="font-serif text-2xl text-[#F2EEE5] tabular-nums mt-0.5">500+ Acres</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Framed Architectural Aerial Stage (5 cols) */}
            <div className="lg:col-span-5">
              <div className="hero-stage-frame relative rounded-2xl overflow-hidden border border-[#B49A68]/40 bg-[#0E201B] aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[min(64dvh,560px)]">
                <div ref={heroMediaWrapRef} className="w-full h-full">
                  <video
                    key={`reel-${heroReel}`}
                    ref={heroVideoRef}
                    autoPlay={heroVideoPlaying}
                    muted
                    loop
                    playsInline
                    poster={heroReel === 1 ? "/video/opt/land-poster.webp" : "/video/opt/earth-poster.webp"}
                    width="960"
                    height="1200"
                    aria-label={
                      heroReel === 1
                        ? "Aerial survey view of contiguous land holdings in Nashik and Thane"
                        : "Macro orbital terrain view across development corridors"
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
                  className="absolute inset-0 bg-gradient-to-t from-[#081310]/85 via-transparent to-[#081310]/20 pointer-events-none"
                />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 bg-[#081310]/90 p-1 rounded-xl border border-white/20">
                    <button
                      type="button"
                      aria-pressed={heroReel === 1}
                      onClick={() => handleSwitchHeroReel(1)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        heroReel === 1
                          ? "bg-[#B49A68] text-[#172C26] font-bold"
                          : "text-[#F2EEE5] hover:text-[#E1C58E]"
                      }`}
                    >
                      Corridor Reel
                    </button>
                    <button
                      type="button"
                      aria-pressed={heroReel === 2}
                      onClick={() => handleSwitchHeroReel(2)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        heroReel === 2
                          ? "bg-[#B49A68] text-[#172C26] font-bold"
                          : "text-[#F2EEE5] hover:text-[#E1C58E]"
                      }`}
                    >
                      Orbital View
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleToggleHeroVideo}
                    aria-label={heroVideoPlaying ? "Pause aerial video" : "Play aerial video"}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#081310]/90 border border-white/25 text-xs font-medium text-[#F2EEE5] hover:border-[#B49A68] hover:text-[#E1C58E] transition"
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
        </section>

        {/* =====================================================================
            SECTION 2: WHAT WE CURE AT THE LAND CLINIC (Before vs After Transformation)
            ===================================================================== */}
        <section
          id="clinic-cases"
          ref={ledgerSectionRef}
          aria-labelledby="clinic-cases-heading"
          className="bg-[#F2EEE5] text-[#172C26] py-20 sm:py-28 px-5 sm:px-8 border-y border-[#172C26]/15"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Scenario Picker (5 cols) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 ledger-reveal-item">
              <h2
                id="clinic-cases-heading"
                className="font-serif text-3xl sm:text-5xl text-[#172C26] leading-[1.1] tracking-tight font-normal"
              >
                From Stalled Parcel to Cleared Asset
              </h2>
              <p className="text-base text-[#2C473F] leading-relaxed max-w-[52ch]">
                Select a real-world land bottleneck below to compare the stalled parcel risk against what Regal Land Clinic clears and hands over.
              </p>

              {/* Accessible Vertical Scenario Selector */}
              <div
                role="tablist"
                aria-label="Land bottlenecks cured by Regal Land Clinic"
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    setSelectedCaseIdx((prev) => (prev + 1) % CLINIC_CASES.length);
                  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    setSelectedCaseIdx(
                      (prev) => (prev - 1 + CLINIC_CASES.length) % CLINIC_CASES.length
                    );
                  }
                }}
                className="space-y-2.5 pt-2"
              >
                {CLINIC_CASES.map((item, idx) => {
                  const selected = selectedCaseIdx === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`case-panel-${item.id}`}
                      id={`case-tab-${item.id}`}
                      onClick={() => setSelectedCaseIdx(idx)}
                      className={`w-full min-h-[56px] px-4 py-3.5 rounded-xl border text-left transition flex items-center justify-between gap-3 ${
                        selected
                          ? "bg-[#172C26] text-[#F2EEE5] border-[#172C26]"
                          : "bg-[#EAE4D7]/60 text-[#172C26] border-[#172C26]/20 hover:border-[#172C26]"
                      }`}
                    >
                      <div>
                        <span className="block font-serif text-lg font-normal">
                          {item.label}
                        </span>
                        <span
                          className={`block text-xs mt-0.5 ${
                            selected ? "text-[#E1C58E]" : "text-[#2C473F]"
                          }`}
                        >
                          {item.shortHook}
                        </span>
                      </div>
                      <IconArrowRight
                        className={`w-4 h-4 flex-shrink-0 transition-transform ${
                          selected ? "text-[#E1C58E] translate-x-0.5" : "text-[#594520]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Before / After Parcel Transformation Panel (7 cols) */}
            <div className="lg:col-span-7 ledger-reveal-item">
              <div
                role="tabpanel"
                id={`case-panel-${activeClinicCase.id}`}
                aria-labelledby={`case-tab-${activeClinicCase.id}`}
                className="p-6 sm:p-10 rounded-2xl bg-[#EAE4D7] border border-[#172C26]/20 space-y-6"
              >
                {/* Before vs After Toggle Control */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#172C26]/15 pb-5">
                  <div
                    role="group"
                    aria-label="Compare bottleneck vs cleared outcome"
                    className="inline-flex p-1 rounded-xl bg-[#F2EEE5] border border-[#172C26]/20"
                  >
                    <button
                      type="button"
                      aria-pressed={!parcelResolved}
                      onClick={() => setParcelResolved(false)}
                      className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                        !parcelResolved
                          ? "bg-[#8A2223] text-[#F2EEE5]"
                          : "text-[#172C26] hover:bg-[#172C26]/5"
                      }`}
                    >
                      Before Clinic (Risk)
                    </button>
                    <button
                      type="button"
                      aria-pressed={parcelResolved}
                      onClick={() => setParcelResolved(true)}
                      className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                        parcelResolved
                          ? "bg-[#172C26] text-[#F2EEE5]"
                          : "text-[#172C26] hover:bg-[#172C26]/5"
                      }`}
                    >
                      After Clinic (Cleared)
                    </button>
                  </div>

                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      parcelResolved ? "text-[#594520]" : "text-[#8A2223]"
                    }`}
                  >
                    {parcelResolved ? "Cleared Institutional State" : "Blocked / Risk State"}
                  </span>
                </div>

                {/* Plain-English Case Explanation */}
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#172C26] font-normal">
                    {parcelResolved ? activeClinicCase.afterHeading : activeClinicCase.beforeHeading}
                  </h3>
                  <p className="text-base text-[#2C473F] leading-relaxed">
                    {parcelResolved ? activeClinicCase.afterSummary : activeClinicCase.beforeSummary}
                  </p>
                </div>

                {/* Labeled Interactive Architectural Parcel Blueprint */}
                <ClinicParcelBlueprint
                  caseId={activeClinicCase.id}
                  isResolved={parcelResolved}
                />

                {/* Outcome Checklist (Paired with clear headings, never color alone) */}
                <div className="pt-1 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#594520]">
                    {parcelResolved ? "What You Hold at Closing" : "What Blocks the Transaction"}
                  </p>
                  <ul className="divide-y divide-[#172C26]/15 border-y border-[#172C26]/15">
                    {(parcelResolved ? activeClinicCase.afterPoints : activeClinicCase.beforePoints).map(
                      (pt, i) => (
                        <li key={i} className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-[#172C26]">
                          <span
                            className={`mt-1 flex-shrink-0 ${
                              parcelResolved ? "text-[#594520]" : "text-[#8A2223]"
                            }`}
                          >
                            {parcelResolved ? (
                              <IconCheck className="w-4 h-4" />
                            ) : (
                              <IconClose className="w-4 h-4" />
                            )}
                          </span>
                          <span>{pt}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#2C473F]">
                    Facing a similar parcel issue?
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquiryModalOpen(true)}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#172C26] text-[#F2EEE5] text-xs font-bold uppercase tracking-wider hover:bg-[#234138] transition"
                  >
                    <span>Discuss This Scenario</span>
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 3: FOUR CLINICAL DISCIPLINES (Ruled Interactive Specification Index)
            ===================================================================== */}
        <section
          id="disciplines"
          ref={disciplinesSectionRef}
          aria-labelledby="disciplines-heading"
          className="py-20 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/20">
            <h2
              id="disciplines-heading"
              className="font-serif text-3xl sm:text-5xl text-[#F2EEE5] font-normal tracking-tight max-w-2xl"
            >
              Four Disciplines Inside One Accountable Practice
            </h2>
            <p className="text-sm sm:text-base text-[#C7D0C7] max-w-md leading-relaxed">
              Instead of splitting title legal counsel, surveyors, regulatory consultants, and planners across separate vendors, each discipline operates under one brief.
            </p>
          </div>

          <div className="border-b border-white/15">
            {CLINICAL_DISCIPLINES.map((item, idx) => {
              const isOpen = expandedDisciplineIdx === idx;
              return (
                <div key={item.id} className="relative py-2">
                  <div
                    aria-hidden="true"
                    className="discipline-rule-line h-[1px] w-full bg-white/15"
                  />
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`discipline-body-${item.id}`}
                    onClick={() => setExpandedDisciplineIdx(isOpen ? -1 : idx)}
                    className="w-full min-h-[64px] py-5 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left group hover:bg-white/[0.03] rounded-xl transition"
                  >
                    <div className="space-y-1">
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#F2EEE5] group-hover:text-[#E1C58E] transition font-normal">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#C7D0C7]">
                        {item.shortSummary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E1C58E] flex-shrink-0">
                      <span>{isOpen ? "Hide Scope" : "View Scope"}</span>
                      <IconChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`discipline-body-${item.id}`}
                        initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-2 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8">
                          <div className="lg:col-span-6 space-y-4">
                            <p className="text-base text-[#F2EEE5]/90 leading-relaxed max-w-[58ch]">
                              {item.fullDescription}
                            </p>
                            <p className="text-sm font-medium text-[#E1C58E]">
                              Primary Deliverable Standard: {item.outcome}
                            </p>
                          </div>
                          <div className="lg:col-span-6 p-6 rounded-xl bg-[#0F211C] border border-white/15">
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#E1C58E] mb-3">
                              Included Statutory &amp; Technical Deliverables
                            </p>
                            <ul className="space-y-2.5 text-sm text-[#F2EEE5]">
                              {item.deliverables.map((deliv, i) => (
                                <li key={i} className="flex items-start gap-2.5">
                                  <span className="mt-1 text-[#B49A68] flex-shrink-0">
                                    <IconCheck className="w-4 h-4" />
                                  </span>
                                  <span>{deliv}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            SECTION 4: INTERACTIVE STATUTORY CHECKLIST & MANDATE PLANNER
            ===================================================================== */}
        <section
          id="mandate-planner"
          aria-labelledby="planner-heading"
          className="py-16 sm:py-24 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="p-6 sm:p-10 lg:p-14 rounded-2xl bg-[#0E201B] border border-[#B49A68]/40 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/15 pb-8">
              <div className="space-y-3 max-w-2xl">
                <h2
                  id="planner-heading"
                  className="font-serif text-3xl sm:text-4xl text-[#F2EEE5] font-normal"
                >
                  Interactive Statutory Clearance Checklist
                </h2>
                <p className="text-sm sm:text-base text-[#C7D0C7] leading-relaxed">
                  Select a representative mandate classification and mark the documents already secured on your parcel. Transfer any remaining items directly into your consultation brief.
                </p>
              </div>
              <p className="text-xs font-mono text-[#E1C58E] flex-shrink-0">
                Representative Statutory Scope (Illustrative Matrix)
              </p>
            </div>

            {/* Typology Switcher */}
            <div className="flex flex-wrap gap-3" role="group" aria-label="Mandate typology">
              {MANDATE_TEMPLATES.map((tpl, idx) => {
                const active = selectedMandateIdx === idx;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedMandateIdx(idx)}
                    className={`min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition ${
                      active
                        ? "bg-[#B49A68] text-[#172C26] border-[#B49A68]"
                        : "bg-[#081310] text-[#F2EEE5] border-white/20 hover:border-[#B49A68]"
                    }`}
                  >
                    {tpl.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Interactive Checklist Controls (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm text-[#C7D0C7]">{activeMandate.typicalSetting}</p>
                <div className="space-y-2.5">
                  {activeMandate.checklist.map((chk) => {
                    const checked = Boolean(heldApprovals[chk.id]);
                    return (
                      <label
                        key={chk.id}
                        htmlFor={`chk-${chk.id}`}
                        className={`flex min-h-[52px] items-center gap-3.5 p-4 rounded-xl border transition cursor-pointer ${
                          checked
                            ? "bg-[#172C26] border-[#B49A68]"
                            : "bg-[#081310] border-white/15 hover:border-white/35"
                        }`}
                      >
                        <input
                          id={`chk-${chk.id}`}
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleApprovalItem(chk.id)}
                          className="w-5 h-5 accent-[#B49A68] rounded flex-shrink-0"
                        />
                        <span className="text-sm sm:text-base text-[#F2EEE5] flex-1">
                          {chk.label}
                        </span>
                        <span className="text-xs font-mono text-[#E1C58E] flex-shrink-0">
                          {checked ? "Secured" : "Pending"}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Governing Bodies & Pre-Fill Action Summary (5 cols) */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-[#081310] border border-white/15 space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-[#F2EEE5] font-normal">
                    Governing Authorities Involved
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#C7D0C7]">
                    {activeMandate.authorities.map((auth) => (
                      <li key={auth} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B49A68]" aria-hidden="true" />
                        <span>{auth}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-white/15 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#C7D0C7]">Items marked secured:</span>
                    <span className="font-mono tabular-nums font-bold text-[#E1C58E]">
                      {heldCount} of {activeMandate.checklist.length}
                    </span>
                  </div>
                  {/* Stepped Vector Completion Ledger Meter */}
                  <div
                    className="grid grid-cols-5 gap-1.5"
                    aria-hidden="true"
                  >
                    {activeMandate.checklist.map((chk, idx) => {
                      const filled = idx < heldCount;
                      return (
                        <motion.span
                          key={chk.id}
                          animate={{
                            backgroundColor: filled ? "#B49A68" : "rgba(255,255,255,0.12)",
                            scaleY: filled ? 1 : 0.75,
                          }}
                          transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                          className="h-2 rounded-sm block"
                        />
                      );
                    })}
                  </div>
                  <p className="text-xs text-[#C7D0C7]">
                    {pendingChecklistItems.length > 0
                      ? `${pendingChecklistItems.length} item(s) remain unverified and can be attached directly to your consultation brief.`
                      : "All listed clearances are marked secured. Counsel can perform final closing audit."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquiryModalOpen(true)}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#B49A68] text-[#172C26] text-xs font-bold uppercase tracking-wider hover:bg-[#C6AD7B] transition"
                  >
                    <span>Attach Scope to Consultation Brief</span>
                    <IconArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 5: FIVE-STEP PROTOCOL LEDGER & DIRECT CONSULTATION
            ===================================================================== */}
        <section
          id="consultation"
          ref={protocolSectionRef}
          aria-labelledby="consultation-heading"
          className="py-20 sm:py-28 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* 5-Step Sovereign Protocol Sequence (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <h2
                id="consultation-heading"
                className="font-serif text-3xl sm:text-4xl text-[#F2EEE5] font-normal"
              >
                Five-Stage Execution Protocol
              </h2>
              <p className="text-sm sm:text-base text-[#C7D0C7] leading-relaxed">
                Every institutional mandate proceeds in strict sequence so survey, title cure, statutory conversion, and capital vesting never contradict one another.
              </p>

              <div className="relative pl-5 border-y border-white/15">
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10"
                >
                  <div className="protocol-spine-fill w-full h-full bg-[#B49A68]" />
                </div>
                <ol className="divide-y divide-white/15">
                  {PROTOCOL_STEPS.map((st) => (
                    <li key={st.step} className="py-5 flex items-start gap-5">
                      <span className="font-mono tabular-nums text-lg font-bold text-[#E1C58E] pt-0.5">
                        {st.step}
                      </span>
                      <div>
                        <h3 className="font-serif text-xl text-[#F2EEE5] font-normal">
                          {st.title}
                        </h3>
                        <p className="text-sm text-[#C7D0C7] mt-1 leading-relaxed">
                          {st.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Direct Inline Confidential Form (6 cols) */}
            <div className="lg:col-span-6 p-7 sm:p-10 rounded-2xl bg-[#0E201B] border border-white/20 space-y-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F2EEE5] font-normal">
                  Initiate Confidential Land Brief
                </h3>
                <p className="text-sm text-[#C7D0C7] mt-1.5 leading-relaxed">
                  Outline your target corridor, acreage profile, and current title posture for review by senior revenue counsel.
                </p>
              </div>

              <ConsultationForm
                idPrefix="footer-brief"
                preselectedMandate={activeMandate.label}
                preselectedPending={pendingChecklistItems}
              />
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          CLEAN FOOTER (Single purposeful closing bar, extra bottom pad for mobile docks)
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
            <Link href="/idea-3" className="py-2 text-[#F2EEE5] hover:text-[#E1C58E] underline-offset-4 hover:underline">
              Idea 3 Monograph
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
          FLOATING WIDGET 1 (BOTTOM-LEFT): PRELOADER MODE SWITCHER (1, 2)
          Idle state: ONLY circular number bubbles (min 44x44px target).
          Accessible on hover, focus, AND tap/click!
          ===================================================================== */}
      <div
        className="fixed bottom-5 left-5 z-40"
        onMouseEnter={() => setLeftDockExpanded(true)}
        onMouseLeave={() => setLeftDockExpanded(false)}
      >
        {!leftDockExpanded ? (
          <div className="flex flex-col gap-2 p-1.5 rounded-full bg-[#0A1713]/95 border border-white/20 shadow-lg">
            {[1, 2].map((m) => {
              const isActive = preloaderMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    handleReplayPreloader(m);
                  }}
                  className={`w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold transition ${
                    isActive
                      ? "bg-[#B49A68] text-[#172C26]"
                      : "bg-[#12241E] text-[#E1C58E] hover:bg-white/20 hover:text-white"
                  }`}
                  aria-label={`Replay Preloader ${m}: ${PRELOADER_MODES[m].name}`}
                  title={PRELOADER_MODES[m].name}
                >
                  {m}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setLeftDockExpanded(true)}
              aria-label="Expand preloader options"
              aria-expanded={leftDockExpanded}
              className="md:hidden w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold bg-[#081310] text-[#E1C58E] border border-white/15"
            >
              +
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 p-4 rounded-2xl bg-[#0D1E19] border border-[#B49A68]/50 shadow-2xl min-w-[270px] max-w-xs">
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E1C58E]">
                Replay Preloader
              </span>
              <button
                type="button"
                onClick={() => setLeftDockExpanded(false)}
                aria-label="Collapse preloader selector"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#C7D0C7] hover:text-white hover:bg-white/10"
              >
                <IconClose className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {[1, 2].map((m) => {
                const cfg = PRELOADER_MODES[m];
                const isActive = preloaderMode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleReplayPreloader(m)}
                    className={`min-h-[44px] flex items-center gap-3 p-2.5 rounded-xl text-xs transition text-left ${
                      isActive
                        ? "bg-[#B49A68] text-[#172C26] font-bold"
                        : "text-[#F2EEE5] hover:bg-white/10"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 ${
                        isActive
                          ? "bg-[#172C26] text-[#E1C58E]"
                          : "bg-[#081310] text-[#E1C58E]"
                      }`}
                    >
                      {m}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="truncate font-semibold">{cfg.name}</span>
                      <span
                        className={`text-[11px] truncate ${
                          isActive ? "text-[#172C26]" : "text-[#C7D0C7]"
                        }`}
                      >
                        {cfg.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          FLOATING WIDGET 2 (BOTTOM-RIGHT): NAVIGATION DOCK (1, 2, UI, Home)
          Idle state: ONLY circular destination bubbles (min 44x44px target).
          Accessible on hover, focus, AND tap/click!
          ===================================================================== */}
      <div
        className="fixed bottom-5 right-5 z-40"
        onMouseEnter={() => setRightDockExpanded(true)}
        onMouseLeave={() => setRightDockExpanded(false)}
      >
        {!rightDockExpanded ? (
          <div className="flex flex-col gap-2 p-1.5 rounded-full bg-[#0A1713]/95 border border-white/20 shadow-lg">
            <Link
              href="/idea-1"
              className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-[#12241E] text-[#E1C58E] hover:bg-white/20 hover:text-white transition"
              aria-label="Idea 1 Portal"
              title="Idea 1 Portal"
            >
              1
            </Link>
            <span
              className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-[#B49A68] text-[#172C26] cursor-default"
              aria-label="Idea 2 Current Page"
              title="Idea 2 Current Page"
            >
              2
            </span>
            <Link
              href="/idea-3"
              className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-[#12241E] text-[#E1C58E] hover:bg-white/20 hover:text-white transition"
              aria-label="Idea 3 Editorial"
              title="Idea 3 Editorial"
            >
              3
            </Link>
            <Link
              href="/idea-4"
              className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-[#12241E] text-[#E1C58E] hover:bg-white/20 hover:text-white transition"
              aria-label="Idea 4 Broadsheet"
              title="Idea 4 Broadsheet"
            >
              4
            </Link>
            <Link
              href="/ui"
              className="w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-[#12241E] text-[#E1C58E] hover:bg-white/20 hover:text-white transition"
              aria-label="Brand UI Manual"
              title="Brand UI Manual"
            >
              UI
            </Link>
            <Link
              href="/"
              className="w-11 h-11 rounded-full flex items-center justify-center bg-[#12241E] text-[#E1C58E] hover:bg-white/20 hover:text-white transition"
              aria-label="Home Gateway"
              title="Home Gateway"
            >
              <IconHome className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setRightDockExpanded(true)}
              aria-label="Expand route directions"
              aria-expanded={rightDockExpanded}
              className="md:hidden w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold bg-[#081310] text-[#E1C58E] border border-white/15"
            >
              +
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5 p-4 rounded-2xl bg-[#0D1E19] border border-[#B49A68]/50 shadow-2xl min-w-[230px]">
            <div className="flex items-center justify-between border-b border-white/15 pb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E1C58E]">
                Explore Directions
              </span>
              <button
                type="button"
                onClick={() => setRightDockExpanded(false)}
                aria-label="Collapse directions panel"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-[#C7D0C7] hover:text-white hover:bg-white/10"
              >
                <IconClose className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-1.5">
              <Link
                href="/idea-1"
                className="min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#F2EEE5] hover:bg-white/10 transition"
              >
                <span>Idea 1 (Portal)</span>
                <span className="text-[11px] text-[#E1C58E] font-mono uppercase">Live</span>
              </Link>
              <div className="min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-xs bg-[#B49A68] text-[#172C26] font-bold">
                <span>Idea 2 (Clinic)</span>
                <span className="text-[11px] font-mono uppercase bg-[#172C26] text-[#E1C58E] px-2 py-0.5 rounded">
                  Active
                </span>
              </div>
              <Link
                href="/idea-3"
                className="min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#F2EEE5] hover:bg-white/10 transition"
              >
                <span>Idea 3 (Editorial)</span>
                <span className="text-[11px] text-[#E1C58E] font-mono uppercase">Live</span>
              </Link>
              <Link
                href="/idea-4"
                className="min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#F2EEE5] hover:bg-white/10 transition"
              >
                <span>Idea 4 (Broadsheet)</span>
                <span className="text-[11px] text-[#E1C58E] font-mono uppercase">New</span>
              </Link>
              <Link
                href="/ui"
                className="min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#F2EEE5] hover:bg-white/10 transition"
              >
                <span>Brand UI Manual</span>
                <span className="text-[11px] text-[#E1C58E] font-mono uppercase">Spec</span>
              </Link>
              <Link
                href="/"
                className="min-h-[44px] flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-[#F2EEE5] hover:bg-white/10 transition"
              >
                <span>Home Gateway</span>
                <span className="text-[11px] text-[#C7D0C7] font-mono uppercase">Hub</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          ACCESSIBLE CONSULTATION MODAL (aria-modal, Escape close, visible labels)
          ===================================================================== */}
      <AnimatePresence>
        {inquiryModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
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
                  <h3 id="modal-title" className="text-2xl font-serif text-[#F2EEE5] font-normal">
                    Initiate Confidential Inquiry
                  </h3>
                  <p className="text-sm text-[#C7D0C7] mt-1">
                    Direct brief intake for senior revenue counsel review.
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
                <ConsultationForm
                  idPrefix="modal-brief"
                  preselectedMandate={activeMandate.label}
                  preselectedPending={pendingChecklistItems}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
