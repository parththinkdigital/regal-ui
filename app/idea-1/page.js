"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";
import { motion, AnimatePresence } from "motion/react";

// 2 Preloader Variations (Mode 1: Sovereign Crest Video, Mode 2: Core Disciplines Typography)
const PRELOADER_MODES = {
  1: {
    id: 1,
    name: "01 • Sovereign Crest",
    shortLabel: "1",
    subtitle: "Crest Monogram Film & Title Immunity",
    video: "/video/opt/intro.mp4",
    poster: "/video/opt/intro-poster.webp",
    message: "REGAL Group • Initializing Sovereign Authority",
  },
  2: {
    id: 2,
    name: "02 • Land Disciplines",
    shortLabel: "2",
    subtitle: "Land — Advisory • Approvals • Planning",
    message: "REGAL Group • Single Window Governance",
  },
};

// Strategic Brand Configuration (Direction 1: Sovereign Authority)
const BRAND_DATA = {
  id: "sovereign",
  name: "The Sovereign Authority",
  masterBrand: "REGAL GROUP",
  operatingEntity: "Regal Land Clinic (RLC)",
  eyebrow: "EST. 1994 • REGAL GROUP • REGAL LAND CLINIC",
  heroTitleLine1: "Sovereign Land Advisory",
  heroTitleLine2: "& Statutory Clearances",
  heroDesc:
    "Single-window governance for institutional land acquisition, forensic title due diligence, and statutory sanctions. Backed by three decades and 8,000+ acres, we deliver absolute regulatory certainty for funds, developers, and private estates.",
  disciplines: [
    {
      code: "DISCIPLINE 01",
      name: "Forensic Due Diligence",
      desc: "30-year archival title verification & litigation immunity",
    },
    {
      code: "DISCIPLINE 02",
      name: "Fast-Track Clearances",
      desc: "Master-plan zoning, environmental NOCs & MahaRERA sanctions",
    },
    {
      code: "DISCIPLINE 03",
      name: "Strategic Aggregation",
      desc: "500+ contiguous acres assembled for institutional parks",
    },
    {
      code: "DISCIPLINE 04",
      name: "Yield Master-Planning",
      desc: "FAR optimization & highest-and-best-use monetization",
    },
  ],
  stats: [
    { num: "30+", label: "Years Bedrock Authority", sub: "Est. 1994" },
    { num: "8,000+", label: "Acres Governed", sub: "Nashik & Thane" },
    { num: "200+", label: "Projects Delivered", sub: "Institutional Scale" },
    { num: "500+", label: "Acres Aggregated", sub: "Contiguous Corridors" },
  ],
  primaryColor: "#172C26",
  accentColor: "#B49A68",
  accentGlow: "#E1C58E",
  textColor: "#F2EEE5",
  cardBg: "rgba(23, 44, 38, 0.75)",
};

// Interactive Acreage & Due-Diligence Simulator Tiers
const SIMULATOR_TIERS = [
  {
    id: "50-acres",
    name: "50–100 Acres",
    type: "Logistics Corridor & Data Center",
    sla: "14 Days",
    parcels: "12–18 Contiguous Parcels",
    approvals: "Collector NA Order, MPCB NOC, MMRDA / UDCPR Clearance",
    estimatedMonetization: "₹240Cr – ₹450Cr",
    coordinates: "19°17'N 73°03'E • Bhiwandi-Thane Logistics Corridor",
  },
  {
    id: "150-acres",
    name: "150–250 Acres",
    type: "Industrial Manufacturing & Logistics Park",
    sla: "21 Days",
    parcels: "25–40 Contiguous Parcels",
    approvals: "MIDC / Revenue Liaison, Highway Access NOC, SEIAA EIA Clearance",
    estimatedMonetization: "₹650Cr – ₹1,100Cr",
    coordinates: "19°51'N 73°59'E • Nashik-Sinnar Industrial Belt",
  },
  {
    id: "300-acres",
    name: "300–450 Acres",
    type: "Integrated Master-Planned Township",
    sla: "28 Days",
    parcels: "45–70 Contiguous Parcels",
    approvals: "UDCPR Regional Plan Rezoning, CRZ/Forest Buffer NOC, MahaRERA Phased Filing",
    estimatedMonetization: "₹1,400Cr – ₹2,200Cr",
    coordinates: "19°14'N 73°07'E • Thane-Kalyan Metropolitan Belt",
  },
  {
    id: "500-acres",
    name: "500+ Acres",
    type: "Sovereign Industrial Corridors & Institutional Aggregation",
    sla: "35 Days",
    parcels: "80+ Contiguous Parcels",
    approvals: "High-Level Committee Sanction, Multi-Zonal NA, Institutional SPV Formation",
    estimatedMonetization: "₹2,500Cr+",
    coordinates: "19°42'N 73°36'E • Mumbai-Nashik Growth Corridor",
  },
];

// 5-Step Sovereign Protocol Timeline
const SOVEREIGN_PROTOCOL_STEPS = [
  {
    step: "01",
    title: "Forensic Title Lineage Tracing",
    subtitle: "30-Year Archival Immunity",
    desc: "Exhaustive verification across tehsil revenue records, 7/12 (Satbara) & Ferfar entries, Index II search reports, partition deeds, and court registries. Complete elimination of ceiling, litigation, and benami risks.",
    tag: "Bedrock Defense",
  },
  {
    step: "02",
    title: "Cadastral Telemetry & Satellite Audit",
    subtitle: "GIS Centimeter Boundary Precision",
    desc: "Deployment of DGPS field telemetry, satellite boundary overlay, and physical boundary demarcation to guarantee zero encroachment and 100% acreage veracity.",
    tag: "Spatial Rigor",
  },
  {
    step: "03",
    title: "Single-Window Statutory Clearances",
    subtitle: "Zoning, NOCs & Sanctions",
    desc: "Accelerated navigation of Collector NA (Non-Agricultural conversion), pollution clearances, forest buffer NOCs, irrigation authority certificates, and statutory MahaRERA filings without fragmented agency delays.",
    tag: "Regulatory Speed",
  },
  {
    step: "04",
    title: "Contiguous Acreage Aggregation",
    subtitle: "Over 500+ Acres Consolidated",
    desc: "Strategic negotiation, quiet acquisition, and consolidation of multiple smallholdings into monolithic, institution-ready development parcels with statutory right-of-way guarantees.",
    tag: "Scale Creation",
  },
  {
    step: "05",
    title: "Yield Master-Planning & Monetization",
    subtitle: "Highest & Best Use (HBU) Optimization",
    desc: "Scientific FAR optimization, infrastructure connectivity planning, and institutional capital structuring to maximize exit multiples and permanent land asset value.",
    tag: "Capital Alpha",
  },
];

// ReactBits-inspired Spotlight Card Component
function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(225, 197, 142, 0.16)",
}) {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: -400, y: -400 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(450px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

// ReactBits-inspired Magnetic Button Component with GSAP Elastic Physics
function MagneticButton({ children, onClick, className = "", style = {} }) {
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    const btn = buttonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.28, y: y * 0.28, duration: 0.35, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1.1, 0.4)" });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-colors ${className}`}
      style={style}
    >
      {children}
    </button>
  );
}

// Fixed High-End Site Navigation
function SiteNav({ visible, logoVisible, onChat, logoRef }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const navItems = ["Overview", "Capabilities", "Simulator", "Protocol", "Inquire"];

  const handleNavClick = (item) => {
    setMenuOpen(false);
    if (item === "Overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (item === "Capabilities") {
      document.getElementById("capabilities-section")?.scrollIntoView({ behavior: "smooth" });
    } else if (item === "Simulator") {
      document.getElementById("simulator-section")?.scrollIntoView({ behavior: "smooth" });
    } else if (item === "Protocol") {
      document.getElementById("protocol-section")?.scrollIntoView({ behavior: "smooth" });
    } else if (item === "Inquire") {
      onChat();
    }
  };

  return (
    <header className={`site-nav${visible ? " is-visible" : ""}${menuOpen ? " is-open" : ""}`}>
      <span ref={logoRef} className={`site-nav-logo${logoVisible ? " is-visible" : ""}`}>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="site-nav-title-text"
          aria-label="Regal Land Clinic Home"
        >
          Regal Land Clinic
        </button>
      </span>

      <nav aria-label="Primary" className="site-nav-links" id="site-menu">
        {navItems.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => handleNavClick(item)}
            className="hover:text-white transition-colors"
          >
            {item}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className="site-nav-cta"
        onClick={onChat}
        style={{ borderColor: BRAND_DATA.accentColor }}
      >
        <span>Consult Land Clinic</span>
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        >
          <path d="M4 12h15M13 6l6 6-6 6" />
        </svg>
      </button>

      <button
        type="button"
        className="site-nav-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}

// Preloader 1: Cinematic Monogram Intro Video
function SovereignVideoPreloader({ logoTargetRef, onIntroEnd, onLanded, runId }) {
  const logoRef = useRef(null);
  const videoRef = useRef(null);
  const finishedRef = useRef(false);

  const [isDone, setIsDone] = useState(false);
  const [isLanded, setIsLanded] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);

  useEffect(() => {
    finishedRef.current = false;

    const progressTimer = setTimeout(() => setShowProgress(true), 150);
    const logoTimer = setTimeout(() => setShowLogo(true), 250);
    return () => {
      clearTimeout(progressTimer);
      clearTimeout(logoTimer);
    };
  }, [runId]);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onIntroEnd();
    setIsDone(true);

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
          duration: 800,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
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
    const video = videoRef.current;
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
            const fallbackTimer = setTimeout(completeIntro, 1800);
            return () => clearTimeout(fallbackTimer);
          });
      }
    }

    const maxTimer = setTimeout(completeIntro, 4200);
    return () => clearTimeout(maxTimer);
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
        <div className="loader-progress" role="status" aria-label="Loading">
          <div className="loader-progress-track" aria-hidden="true">
            <span className="loader-progress-fill" style={{ backgroundColor: BRAND_DATA.accentColor }} />
          </div>
          <p className="loader-progress-message">REGAL Group • Initializing Sovereign Authority</p>
        </div>
      )}

      {showLogo && (
        <span ref={logoRef} className="loader-logo flex flex-col items-center text-center">
          <span className="site-nav-title-text text-3xl sm:text-4xl text-[#f2eee5] tracking-tight">
            Regal Land Clinic
          </span>
          <span className="text-[10px] tracking-[0.24em] uppercase text-[#b49a68] mt-2 font-medium">
            Single Window for Sovereign Land
          </span>
        </span>
      )}

      {!isDone && (
        <button
          type="button"
          onClick={completeIntro}
          className="absolute bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-white text-xs font-medium tracking-wider uppercase transition hover:border-[#b49a68] hover:text-[#b49a68]"
        >
          Skip Intro →
        </button>
      )}
    </div>
  );
}

// Preloader 2: Snappy GSAP-Powered Kinetic Lockup [Land — Advisory -> Approvals -> Planning] -> Brand Reveal
function CoreDisciplinesPreloader({ logoTargetRef, onIntroEnd, onLanded, runId }) {
  const containerRef = useRef(null);
  const landLockupRef = useRef(null);
  const landRef = useRef(null);
  const dashRef = useRef(null);
  const word0Ref = useRef(null);
  const word1Ref = useRef(null);
  const word2Ref = useRef(null);
  const tagRef = useRef(null);
  const descRef = useRef(null);
  const lineTrackerRef = useRef(null);
  const brandRef = useRef(null);
  const logoRef = useRef(null);
  const pulseRingRef = useRef(null);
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
        duration: 0.7,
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

    const ctx = gsap.context(() => {
      // Snappy Initial Transforms with 3D perspective
      gsap.set([word0Ref.current, word1Ref.current, word2Ref.current], {
        opacity: 0,
        yPercent: 120,
        rotateX: -35,
        transformPerspective: 800,
        display: "none",
      });
      gsap.set(brandRef.current, { opacity: 0, scale: 0.86, y: 24 });
      gsap.set(landRef.current, { opacity: 0, y: 35, scale: 0.94 });
      gsap.set(dashRef.current, { opacity: 0, scaleX: 0, transformOrigin: "left center" });
      gsap.set(tagRef.current, { opacity: 0, y: 16 });
      gsap.set(descRef.current, { opacity: 0, y: 12 });
      gsap.set(lineTrackerRef.current, { scaleX: 0, opacity: 0, transformOrigin: "left center" });
      gsap.set(pulseRingRef.current, { scale: 0.6, opacity: 0 });
      gsap.set(progressFillRef.current, { width: "0%" });

      const tl = gsap.timeline({
        onComplete: completeIntro,
      });

      // 0.0s — Punchy Entry of Fixed "Land" & Dash
      tl.to(landRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.42,
        ease: "power4.out",
      })
      .to(dashRef.current, {
        opacity: 0.7,
        scaleX: 1,
        duration: 0.32,
        ease: "expo.out",
      }, "-=0.22")
      .to(tagRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.32,
        ease: "power3.out",
      }, "-=0.2")

      // ==========================================
      // STAGE 1: ADVISORY (Land — Advisory)
      // ==========================================
      .call(() => {
        setStep(0);
        if (word0Ref.current) word0Ref.current.style.display = "inline-block";
      })
      .to(word0Ref.current, {
        opacity: 1,
        yPercent: 0,
        rotateX: 0,
        duration: 0.44,
        ease: "power4.out",
      }, "+=0.02")
      .to(descRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: "power2.out",
      }, "-=0.28")
      .to(lineTrackerRef.current, {
        opacity: 1,
        scaleX: 1,
        duration: 0.4,
        ease: "power3.out",
      }, "-=0.35")
      .to(progressFillRef.current, {
        width: "33%",
        duration: 0.55,
        ease: "power2.out",
      }, "-=0.38")

      // Hold Advisory
      .to({}, { duration: 0.62 })

      // Snappy Exit 1
      .to(word0Ref.current, {
        opacity: 0,
        yPercent: -120,
        rotateX: 30,
        duration: 0.26,
        ease: "power3.in",
        onComplete: () => {
          if (word0Ref.current) word0Ref.current.style.display = "none";
        },
      })
      .to(descRef.current, { opacity: 0, y: -6, duration: 0.18 }, "-=0.2")

      // ==========================================
      // STAGE 2: APPROVALS (Land — Approvals)
      // ==========================================
      .call(() => {
        setStep(1);
        if (word1Ref.current) word1Ref.current.style.display = "inline-block";
      })
      .to(word1Ref.current, {
        opacity: 1,
        yPercent: 0,
        rotateX: 0,
        duration: 0.44,
        ease: "power4.out",
      })
      .to(descRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: "power2.out",
      }, "-=0.28")
      .to(progressFillRef.current, {
        width: "66%",
        duration: 0.55,
        ease: "power2.out",
      }, "-=0.38")

      // Hold Approvals
      .to({}, { duration: 0.62 })

      // Snappy Exit 2
      .to(word1Ref.current, {
        opacity: 0,
        yPercent: -120,
        rotateX: 30,
        duration: 0.26,
        ease: "power3.in",
        onComplete: () => {
          if (word1Ref.current) word1Ref.current.style.display = "none";
        },
      })
      .to(descRef.current, { opacity: 0, y: -6, duration: 0.18 }, "-=0.2")

      // ==========================================
      // STAGE 3: PLANNING (Land — Planning)
      // ==========================================
      .call(() => {
        setStep(2);
        if (word2Ref.current) word2Ref.current.style.display = "inline-block";
      })
      .to(word2Ref.current, {
        opacity: 1,
        yPercent: 0,
        rotateX: 0,
        duration: 0.44,
        ease: "power4.out",
      })
      .to(descRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.28,
        ease: "power2.out",
      }, "-=0.28")
      .to(progressFillRef.current, {
        width: "95%",
        duration: 0.55,
        ease: "power2.out",
      }, "-=0.38")

      // Hold Planning
      .to({}, { duration: 0.65 })

      // ==========================================
      // CLIMAX: DISSOLVE LOCKUP & REVEAL "REGAL LAND CLINIC"
      // ==========================================
      .to([landLockupRef.current, tagRef.current, descRef.current, lineTrackerRef.current], {
        opacity: 0,
        y: -22,
        scale: 0.95,
        duration: 0.32,
        ease: "power3.inOut",
        onComplete: () => {
          if (landLockupRef.current) landLockupRef.current.style.display = "none";
        },
      })
      .call(() => {
        setStep(3);
      })
      .to(progressFillRef.current, {
        width: "100%",
        backgroundColor: "#b49a68",
        duration: 0.35,
        ease: "power3.out",
      }, "-=0.15")
      .to(brandRef.current, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        ease: "back.out(2.2)",
      }, "-=0.1")
      .fromTo(pulseRingRef.current, {
        scale: 0.7,
        opacity: 0.9,
      }, {
        scale: 2.4,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
      }, "-=0.38")

      // Hold brand reveal with high authority before FLIP
      .to({}, { duration: 0.75 });
    }, containerRef);

    return () => ctx.revert();
  }, [completeIntro, runId]);

  const DISCIPLINES = [
    {
      num: "01",
      pillar: "Forensic Title",
      action: "Advisory",
      desc: "30-Year Archival Title Verification & Litigation Immunity",
    },
    {
      num: "02",
      pillar: "Regulatory Clearances",
      action: "Approvals",
      desc: "CLU, Environmental NOCs & Fast-Track Sanctions",
    },
    {
      num: "03",
      pillar: "Master-Planning",
      action: "Planning",
      desc: "Master-Planning, Zoning & FAR Yield Optimization",
    },
  ];

  return (
    <div
      ref={containerRef}
      className={`loader loader-clean${isDone ? " is-done" : ""}${isLanded ? " is-landed" : ""}`}
    >
      <div className="absolute inset-0 bg-[#081310] flex flex-col justify-between items-center p-6 sm:p-14 z-0 overflow-hidden font-sans">
        {/* Subtle Ambient Radial Glow */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[450px] rounded-full blur-[140px] opacity-15"
          style={{
            background: "radial-gradient(circle, #b49a68 0%, #172c26 60%, transparent 80%)",
          }}
        />

        {/* Top Header Telemetry HUD */}
        <div className="w-full max-w-2xl flex items-center justify-between text-xs text-[#b49a68] border-b border-white/10 pb-4 z-10 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#b49a68] animate-ping" />
            <span className="tracking-widest uppercase font-bold text-white/80">REGAL GROUP // CORE MANDATE</span>
          </div>
          <div className="text-[11px] text-white/50 tracking-wider uppercase">
            {step < 3 ? `DISCIPLINE 0${step + 1} OF 03` : "AUTHORITY ESTABLISHED"}
          </div>
        </div>

        {/* Center Stage: Fixed "Land" + Rotating Right Word -> Brand Reveal */}
        <div className="relative my-auto flex flex-col items-center justify-center text-center max-w-4xl z-10 py-10 w-full min-h-[280px]">
          {/* Main Kinetic Typography Lockup */}
          <div ref={landLockupRef} className="flex flex-col items-center space-y-4 w-full">
            {/* Category Pill Tag */}
            <span
              ref={tagRef}
              className="text-[10px] sm:text-[11px] font-mono font-bold tracking-[0.28em] uppercase text-[#b49a68] px-3.5 py-1 rounded-full border border-[#b49a68]/30 bg-[#172c26]/60 shadow-lg"
            >
              Pillar {DISCIPLINES[step < 3 ? step : 0].num} • {DISCIPLINES[step < 3 ? step : 0].pillar}
            </span>

            {/* The Fixed "Land" + Rotating Word Container */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-4 md:gap-6 w-full flex-nowrap">
              <span
                ref={landRef}
                className="font-serif text-4xl sm:text-7xl md:text-8xl text-white tracking-tight font-medium select-none leading-none flex-shrink-0"
              >
                Land
              </span>
              <span
                ref={dashRef}
                className="font-serif text-3xl sm:text-6xl md:text-7xl text-[#b49a68]/70 font-light select-none leading-none flex-shrink-0"
              >
                —
              </span>
              <div className="relative h-[42px] sm:h-[80px] md:h-[105px] overflow-hidden w-[170px] sm:w-[300px] md:w-[380px] text-left flex-shrink-0">
                <span
                  ref={word0Ref}
                  className="absolute inset-0 font-serif text-4xl sm:text-7xl md:text-8xl text-[#e1c58e] tracking-tight font-normal leading-none whitespace-nowrap inline-block"
                >
                  Advisory
                </span>
                <span
                  ref={word1Ref}
                  className="absolute inset-0 font-serif text-4xl sm:text-7xl md:text-8xl text-[#e1c58e] tracking-tight font-normal leading-none whitespace-nowrap inline-block"
                >
                  Approvals
                </span>
                <span
                  ref={word2Ref}
                  className="absolute inset-0 font-serif text-4xl sm:text-7xl md:text-8xl text-[#e1c58e] tracking-tight font-normal leading-none whitespace-nowrap inline-block"
                >
                  Planning
                </span>
              </div>
            </div>

            {/* Gilded Underline Laser Tracker */}
            <div
              ref={lineTrackerRef}
              className="w-48 sm:w-72 h-[2px] bg-gradient-to-r from-transparent via-[#b49a68] to-transparent shadow-[0_0_12px_#b49a68]"
            />

            {/* Single-Line Locked Action Description */}
            <div className="h-6 sm:h-7 w-full flex items-center justify-center overflow-hidden px-4">
              <p
                ref={descRef}
                className="text-xs sm:text-sm text-[#f2eee5]/80 tracking-wide whitespace-nowrap truncate max-w-full leading-none"
              >
                {DISCIPLINES[step < 3 ? step : 0].desc}
              </p>
            </div>
          </div>

          {/* Climax Brand Reveal: "Regal Land Clinic" (FLIP Target) */}
          <div
            ref={brandRef}
            className="absolute flex flex-col items-center text-center pointer-events-none"
          >
            {/* Monogram Crest with Expanding Shockwave Ring */}
            <div className="relative flex items-center justify-center mb-3">
              <div
                ref={pulseRingRef}
                className="absolute w-20 h-20 rounded-full border border-[#e1c58e]"
              />
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1c3830] to-[#0f211c] border border-[#b49a68] shadow-[0_12px_40px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(225,197,142,0.4)] flex items-center justify-center font-serif text-3xl font-black text-[#e1c58e]">
                R
              </div>
            </div>

            <div ref={logoRef} className="flex flex-col items-center">
              <span className="site-nav-title-text text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                Regal Land Clinic
              </span>
              <span className="text-[11px] tracking-[0.24em] uppercase text-[#b49a68] mt-2 font-medium">
                Land Advisory • Approvals • Planning
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Step Dots & GSAP Progress Bar */}
        <div className="w-full max-w-xs flex flex-col items-center gap-3 z-10 font-mono text-[10px]">
          {/* Snappy GSAP Progress Bar */}
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              ref={progressFillRef}
              className="h-full bg-gradient-to-r from-[#b49a68] to-[#e1c58e] shadow-[0_0_8px_rgba(225,197,142,0.5)]"
            />
          </div>

          <div className="flex items-center gap-2">
            {[0, 1, 2, 3].map((s) => (
              <span
                key={s}
                className={`transition-all duration-300 rounded-full ${
                  step === s
                    ? "w-8 h-1.5 bg-[#b49a68]"
                    : step > s
                    ? "w-3 h-1.5 bg-[#e1c58e]/60"
                    : "w-3 h-1.5 bg-white/15"
                }`}
              />
            ))}
          </div>
          <span className="text-white/40 uppercase tracking-widest">
            {step < 3 ? "Direct Single-Window Capabilities" : "Single Window for Sovereign Land"}
          </span>
        </div>
      </div>

      {!isDone && (
        <button
          type="button"
          onClick={completeIntro}
          className="absolute bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-white text-xs font-medium tracking-wider uppercase transition hover:border-[#b49a68] hover:text-[#b49a68]"
        >
          Skip Intro →
        </button>
      )}
    </div>
  );
}

// Master Preloader Router Component
// Master Preloader Router Component (Mode 1: Sovereign Crest Video, Mode 2: Core Disciplines Typography)
function MasterPreloader({ logoTargetRef, onIntroEnd, onLanded, mode = 1, runId = 0 }) {
  if (mode === 2) {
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

// Sculpted Editorial Hero Section with Clinical HUD Capsule
function HeroSection({ ready, onChat }) {
  const [activeDisciplineIndex, setActiveDisciplineIndex] = useState(0);

  useEffect(() => {
    const list = BRAND_DATA.disciplines;
    if (!list || list.length === 0) return;

    const timer = setInterval(() => {
      setActiveDisciplineIndex((prev) => (prev + 1) % list.length);
    }, 4200);

    return () => clearInterval(timer);
  }, []);

  const activeDiscipline =
    (BRAND_DATA.disciplines && BRAND_DATA.disciplines[activeDisciplineIndex]) ||
    BRAND_DATA.disciplines[0];

  const rise = (className, delay) => ({
    className: `${className} rise${ready ? " is-in" : ""}`,
    style: { "--rise-delay": `${delay}s` },
  });

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        {/* Double-Bezel Eyebrow Badge */}
        <div {...rise("hero-eyebrow-wrapper", 0.08)}>
          <div className="hero-eyebrow-shell">
            <span className="hero-eyebrow-dot" />
            <span className="hero-eyebrow-text">{BRAND_DATA.eyebrow}</span>
          </div>
        </div>

        {/* Sculpted Typographic Editorial Headline */}
        <h1 id="hero-title" className="hero-editorial-h1">
          <span {...rise("hero-title-line-1", 0.16)}>
            {BRAND_DATA.heroTitleLine1}
          </span>
          <span {...rise("hero-title-line-2", 0.24)}>
            <span className="hero-title-accent-wrap">
              {BRAND_DATA.heroTitleLine2}
            </span>
          </span>
        </h1>

        {/* Machined Clinical Discipline Capsule (Dynamic Kinetic HUD) */}
        <div {...rise("hero-discipline-capsule-wrapper", 0.32)}>
          <div className="hero-discipline-capsule">
            <div className="hero-discipline-meta">
              <span className="hero-discipline-pulse" />
              <span className="hero-discipline-code">{activeDiscipline.code}</span>
            </div>
            <div className="hero-discipline-divider" />
            <div className="hero-discipline-content">
              <span className="hero-discipline-name">{activeDiscipline.name}</span>
              <span className="hero-discipline-desc-sep">—</span>
              <span className="hero-discipline-desc">{activeDiscipline.desc}</span>
            </div>
            <div className="hero-discipline-ticks" aria-label="Select clinical discipline">
              {(BRAND_DATA.disciplines || []).map((d, idx) => (
                <button
                  key={d.code}
                  type="button"
                  aria-label={`Select ${d.name}`}
                  onClick={() => setActiveDisciplineIndex(idx)}
                  className={`hero-discipline-tick ${
                    idx === activeDisciplineIndex ? "is-active" : ""
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Stately Value Proposition */}
        <p {...rise("hero-about", 0.4)}>
          {BRAND_DATA.heroDesc}
        </p>

        {/* Hero Actions Group with Button-in-Button Architecture */}
        <div {...rise("hero-cta-group", 0.48)}>
          <button
            type="button"
            onClick={onChat}
            className="hero-primary-btn group"
            style={{
              backgroundColor: BRAND_DATA.accentColor,
              color: BRAND_DATA.primaryColor,
            }}
          >
            <span className="hero-btn-label">Consult Land Clinic</span>
            <span className="hero-btn-icon-wrapper">
              <svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path d="M5 19L19 5M19 5H9M19 5V15" />
              </svg>
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              document.getElementById("capabilities-section")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hero-secondary-btn"
          >
            <span>Explore 4 Disciplines</span>
            <span className="hero-secondary-icon">↓</span>
          </button>
        </div>
      </div>

      {/* Double-Bezel Metrics Shelf (Doppelrand Architecture) */}
      <div {...rise("hero-shelf-wrapper", 0.56)}>
        <div className="hero-shelf-shell">
          <dl className="hero-shelf-grid">
            {BRAND_DATA.stats.map((s) => (
              <div key={s.label} className="hero-shelf-stat">
                <dt className="hero-stat-label">{s.label}</dt>
                <dd className="hero-stat-num">{s.num}</dd>
                {s.sub && <span className="hero-stat-sub">{s.sub}</span>}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export default function IdeaOnePage() {
  const logoTargetRef = useRef(null);
  const land1VideoRef = useRef(null);
  const land2VideoRef = useRef(null);

  const [pageReady, setPageReady] = useState(false);
  const [logoVisible, setLogoVisible] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // Background Video State: 1 = land-1.mp4, 2 = land-2.mp4
  const [activeVideo, setActiveVideo] = useState(1);

  // Preloader State: Mode 1, 2, or 3
  const [preloaderMode, setPreloaderMode] = useState(1);
  const [preloaderRunId, setPreloaderRunId] = useState(0);

  // Interactive Simulator & Protocol States
  const [activeTier, setActiveTier] = useState(SIMULATOR_TIERS[0]);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Floating Docks Hover-Spread States (Number bubbles on idle -> spread on hover)
  const [leftDockHovered, setLeftDockHovered] = useState(false);
  const [rightDockHovered, setRightDockHovered] = useState(false);

  const switchToVideo = useCallback((index) => {
    setActiveVideo(index);
    if (index === 1 && land1VideoRef.current) {
      land1VideoRef.current.play().catch(() => {});
    } else if (index === 2 && land2VideoRef.current) {
      land2VideoRef.current.play().catch(() => {});
    }
  }, []);

  const handleIntroEnd = useCallback(() => {
    setPageReady(true);
    if (land1VideoRef.current) {
      land1VideoRef.current.play().catch(() => {});
    }
    if (land2VideoRef.current) {
      land2VideoRef.current.load();
    }
  }, []);

  const handleLanded = useCallback(() => {
    setLogoVisible(true);
  }, []);

  // Bottom-Left Preloader Replay Handler for Modes 1, 2, 3
  const handleReplayPreloader = (mode) => {
    setPreloaderMode(mode);
    setPageReady(false);
    setLogoVisible(false);
    setActiveVideo(1);
    setPreloaderRunId((prev) => prev + 1);
  };

  // Read initial query parameter (?preloader=1|2) if present
  useEffect(() => {
    if (typeof window === "undefined") return;
    const rafId = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const p = parseInt(params.get("preloader") || "", 10);
      if (p === 1) {
        setPreloaderMode(1);
      } else if (p === 2 || p === 3 || p === 4) {
        setPreloaderMode(2);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Automatic gentle crossfade between Scene 1 and Scene 2
  useEffect(() => {
    if (!pageReady) return;
    const interval = setInterval(() => {
      setActiveVideo((prev) => {
        const next = prev === 1 ? 2 : 1;
        if (next === 1 && land1VideoRef.current) {
          land1VideoRef.current.play().catch(() => {});
        } else if (next === 2 && land2VideoRef.current) {
          land2VideoRef.current.play().catch(() => {});
        }
        return next;
      });
    }, 24000);

    return () => clearInterval(interval);
  }, [pageReady]);

  return (
    <div
      style={{
        backgroundColor: BRAND_DATA.primaryColor,
        color: BRAND_DATA.textColor,
        transition: "background-color 0.4s ease, color 0.4s ease",
      }}
      className="min-h-screen relative overflow-x-hidden"
    >
      {/* Cinematic Background Stage with land-1.mp4 and land-2.mp4 */}
      <div className="stage" aria-hidden="true">
        <div
          className={`stage-video stage-poster${pageReady ? " is-visible" : ""}`}
          style={{ backgroundImage: "url(/video/opt/land-poster.webp)" }}
        />

        <video
          ref={land1VideoRef}
          className={`stage-video${pageReady && activeVideo === 1 ? " is-visible" : ""}`}
          muted
          playsInline
          loop
          preload="auto"
          onEnded={() => switchToVideo(2)}
        >
          <source src="/video/land-1.mp4" type="video/mp4" />
        </video>

        <video
          ref={land2VideoRef}
          className={`stage-video${pageReady && activeVideo === 2 ? " is-visible" : ""}`}
          muted
          playsInline
          loop
          preload="auto"
          onEnded={() => switchToVideo(1)}
        >
          <source src="/video/land-2.mp4" type="video/mp4" />
        </video>

        <div className="stage-shade" />
      </div>

      {/* Master Preloader Router (Modes 1, 2, or 3) */}
      <MasterPreloader
        key={`${preloaderMode}-${preloaderRunId}`}
        logoTargetRef={logoTargetRef}
        onIntroEnd={handleIntroEnd}
        onLanded={handleLanded}
        mode={preloaderMode}
        runId={preloaderRunId}
      />

      {/* Fixed Site Navigation */}
      <SiteNav
        visible={pageReady}
        logoVisible={logoVisible}
        onChat={() => setChatOpen(true)}
        logoRef={logoTargetRef}
      />

      {/* Main Landing Experience */}
      <main className="relative z-10 space-y-24 sm:space-y-36 pb-32">
        <HeroSection ready={pageReady} onChat={() => setChatOpen(true)} />

        {/* =========================================================================
            SECTION 2: SPOTLIGHT BENTO GRID (4 CLINICAL CAPABILITIES)
            ========================================================================= */}
        <section id="capabilities-section" className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#b49a68]">
                Discipline Matrix
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#f2eee5] mt-1">
                Single-Window Clinical Architecture
              </h2>
            </div>
            <p className="text-sm text-[#f2eee5]/70 max-w-md">
              Replacing fragmented agencies with one accountable institution governing title, statutory sanctions, and institutional realization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SpotlightCard className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-[#12221e]/85 backdrop-blur-md flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#b49a68] tracking-widest">
                    DISCIPLINE 01
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#b49a6820] text-[#e1c58e] border border-[#b49a6850]">
                    30-Year Lineage
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif text-white">
                  Forensic Archival Due Diligence
                </h3>
                <p className="text-sm text-[#f2eee5]/80 leading-relaxed">
                  Rigorous archival revenue tracing, encumbrance auditing, lineage genealogy verification, and litigation immunity checks before capital deployment. Eliminates ceiling violations, revenue disputes, and third-party claims.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#e1c58e]">
                <span>Archival Lineage Immunity</span>
                <span>Verified Protocol →</span>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-[#12221e]/85 backdrop-blur-md flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#b49a68] tracking-widest">
                    DISCIPLINE 02
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#b49a6820] text-[#e1c58e] border border-[#b49a6850]">
                    Fast-Track Sanctions
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif text-white">
                  Fast-Track Statutory Approvals
                </h3>
                <p className="text-sm text-[#f2eee5]/80 leading-relaxed">
                  Direct single-window navigation of master-plan zoning conversions (NA), pollution control board certifications, environmental impact NOCs, and comprehensive municipal MahaRERA sanctions without delays.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#e1c58e]">
                <span>Direct Government Liaison</span>
                <span>Verified Protocol →</span>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-[#12221e]/85 backdrop-blur-md flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#b49a68] tracking-widest">
                    DISCIPLINE 03
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#b49a6820] text-[#e1c58e] border border-[#b49a6850]">
                    500+ Acres Assembled
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif text-white">
                  Strategic Land Aggregation
                </h3>
                <p className="text-sm text-[#f2eee5]/80 leading-relaxed">
                  Quiet, coordinated consolidation of fragmented smallholdings into contiguous, large-scale industrial and logistics corridors for Fortune 500 corporations, private equity funds, and sovereign developers.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#e1c58e]">
                <span>Contiguous Boundary Delivery</span>
                <span>Verified Protocol →</span>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-8 sm:p-10 rounded-3xl border border-white/10 bg-[#12221e]/85 backdrop-blur-md flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#b49a68] tracking-widest">
                    DISCIPLINE 04
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#b49a6820] text-[#e1c58e] border border-[#b49a6850]">
                    Highest &amp; Best Use
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif text-white">
                  Yield Master-Planning &amp; Monetization
                </h3>
                <p className="text-sm text-[#f2eee5]/80 leading-relaxed">
                  Scientific highest-and-best-use (HBU) valuation modeling, FAR statutory optimization, and infrastructure connectivity planning to monetize legacy acreage and maximize long-term generational wealth.
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#e1c58e]">
                <span>Capital Monetization Model</span>
                <span>Verified Protocol →</span>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* =========================================================================
            SECTION 3: INTERACTIVE ACREAGE SIMULATOR
            ========================================================================= */}
        <section id="simulator-section" className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#b49a68]">
                Interactive Tool
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#f2eee5] mt-1">
                Acreage Due-Diligence &amp; SLA Simulator
              </h2>
            </div>
            <span className="text-xs text-white/50 font-mono">
              Select project acreage scale to calculate statutory parameters
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {SIMULATOR_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveTier(tier)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all ${
                    activeTier.id === tier.id
                      ? "border-[#b49a68] bg-[#1a322b] shadow-xl"
                      : "border-white/10 bg-[#12221e]/70 hover:bg-[#12221e] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xl font-bold text-white">{tier.name}</span>
                    <span
                      className={`text-xs font-mono uppercase px-2 py-0.5 rounded ${
                        activeTier.id === tier.id
                          ? "bg-[#b49a68] text-[#172c26] font-bold"
                          : "text-white/40"
                      }`}
                    >
                      {tier.sla} SLA
                    </span>
                  </div>
                  <div className="text-xs text-[#e1c58e] mt-1 font-medium">{tier.type}</div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 p-8 rounded-3xl border border-[#b49a6850] bg-gradient-to-b from-[#142621] to-[#0d1a16] shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-[11px] font-mono text-[#b49a68] uppercase tracking-wider">
                    Target Corridor Telemetry
                  </div>
                  <div className="font-serif text-2xl text-white mt-0.5">{activeTier.type}</div>
                </div>
                <span className="font-mono text-xs text-[#00e599] bg-[#00e59918] px-3 py-1 rounded-full border border-[#00e59940]">
                  Live Specification
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-white/10 bg-black/30 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-white/50">
                    Due Diligence SLA
                  </div>
                  <div className="text-2xl font-serif text-[#e1c58e] font-bold">{activeTier.sla}</div>
                  <div className="text-[11px] text-white/60">30-year archival audit turnaround</div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-black/30 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-white/50">
                    Contiguous Parcel Aggregation
                  </div>
                  <div className="text-2xl font-serif text-[#e1c58e] font-bold">
                    {activeTier.parcels}
                  </div>
                  <div className="text-[11px] text-white/60">Consolidated right-of-way</div>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-black/30 space-y-2">
                <div className="text-[10px] font-mono uppercase text-white/50">
                  Required Statutory Clearances Covered
                </div>
                <div className="text-sm font-medium text-[#f2eee5]">{activeTier.approvals}</div>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-black/30 space-y-1">
                <div className="text-[10px] font-mono uppercase text-white/50">
                  Estimated Asset Capital Realization
                </div>
                <div className="text-2xl font-serif text-white font-bold">
                  {activeTier.estimatedMonetization}
                </div>
                <div className="font-mono text-[11px] text-[#b49a68]">{activeTier.coordinates}</div>
              </div>

              <div className="pt-2">
                <MagneticButton
                  onClick={() => setChatOpen(true)}
                  className="w-full py-3.5 rounded-full bg-[#b49a68] text-[#172c26] text-xs uppercase font-bold tracking-widest hover:bg-[#c5ad7b] shadow-lg text-center"
                >
                  Request Full Dossier for {activeTier.name} →
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 4: 5-STEP SOVEREIGN PROTOCOL TIMELINE
            ========================================================================= */}
        <section id="protocol-section" className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="border-b border-white/10 pb-6">
            <span className="text-xs uppercase font-bold tracking-widest text-[#b49a68]">
              Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#f2eee5] mt-1">
              The 5-Step Sovereign Protocol
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {SOVEREIGN_PROTOCOL_STEPS.map((step, idx) => (
              <div
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  activeStepIndex === idx
                    ? "border-[#b49a68] bg-[#183028] shadow-xl"
                    : "border-white/10 bg-[#12221e]/75 hover:border-white/30"
                }`}
              >
                <div className="space-y-3">
                  <span className="font-mono text-2xl font-bold text-[#b49a68]">{step.step}</span>
                  <div className="font-serif text-lg text-white font-semibold">{step.title}</div>
                  <div className="text-xs text-[#e1c58e] font-medium">{step.subtitle}</div>
                  <p className="text-xs text-[#f2eee5]/70 leading-relaxed pt-2">{step.desc}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 text-[10px] font-mono uppercase text-[#b49a68]">
                  {step.tag}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* =========================================================================
          FLOATING WIDGET 1 (BOTTOM-LEFT): STACKED PRELOADER RELOADERS (1, 2)
          Idle state: ONLY the circular number bubbles (1, 2) are visible!
          Hover state: Spreads out smoothly to reveal full titles, details, and scene controller!
          ========================================================================= */}
      <div
        className="fixed bottom-6 left-6 z-40"
        onMouseEnter={() => setLeftDockHovered(true)}
      >
        {!leftDockHovered ? (
          /* IDLE COMPACT STATE: ONLY CIRCULAR NUMBER BUBBLES */
          <div className="flex flex-col gap-2 p-1.5 rounded-full bg-[#0a1512]/90 backdrop-blur-xl border border-white/15 shadow-2xl transition-all duration-300">
            {[1, 2].map((m) => {
              const isActive = preloaderMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleReplayPreloader(m)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#b49a68] text-[#172c26] shadow-[0_0_14px_rgba(180,154,104,0.6)]"
                      : "bg-black/50 text-[#e1c58e] hover:bg-white/20 hover:text-white"
                  }`}
                  aria-label={`Play Preloader ${m}`}
                  title={PRELOADER_MODES[m].name}
                >
                  {m}
                </button>
              );
            })}
          </div>
        ) : (
          /* EXPANDED HOVER STATE: SPREADS OUT WITH FULL TITLES & CONTROLS */
          <div
            onMouseLeave={() => setLeftDockHovered(false)}
            className="flex flex-col gap-3 p-4 rounded-3xl bg-[#0d1b17]/95 backdrop-blur-2xl border border-[#b49a68]/40 shadow-[0_24px_60px_rgba(0,0,0,0.85)] min-w-[280px] max-w-xs transition-all duration-300 animate-in fade-in zoom-in-95"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#e1c58e]">
                Replay Preloader:
              </span>
              <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-black/40 text-white/50">
                Mode {preloaderMode}/2
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {[1, 2].map((m) => {
                const cfg = PRELOADER_MODES[m];
                const isActive = preloaderMode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleReplayPreloader(m)}
                    className={`flex items-center gap-3 p-2.5 rounded-2xl text-xs transition-all text-left ${
                      isActive
                        ? "bg-[#b49a68] text-[#172c26] font-bold shadow-md"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 ${
                        isActive
                          ? "bg-[#172c26] text-[#e1c58e]"
                          : "bg-black/50 text-[#e1c58e]"
                      }`}
                    >
                      {m}
                    </span>
                    <div className="flex flex-col min-w-0">
                      <span className="truncate font-semibold">{cfg.name}</span>
                      <span
                        className={`text-[10px] truncate ${
                          isActive ? "text-[#172c26]/80 font-normal" : "text-[#e1c58e]/80"
                        }`}
                      >
                        {cfg.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Aerial Video Scene Controller */}
            {pageReady && (
              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#e1c58e]">
                  Aerial Scene:
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => switchToVideo(1)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition-all ${
                      activeVideo === 1
                        ? "bg-[#b49a68] text-[#172c26] font-bold shadow"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    Scene 01
                  </button>
                  <button
                    type="button"
                    onClick={() => switchToVideo(2)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition-all ${
                      activeVideo === 2
                        ? "bg-[#b49a68] text-[#172c26] font-bold shadow"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    Scene 02
                  </button>
                </div>
              </div>
            )}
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
              className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold bg-[#b49a68] text-[#172c26] shadow-[0_0_14px_rgba(180,154,104,0.6)] cursor-default"
              aria-label="Idea 1 (Prototype)"
              title="Idea 1 (Prototype Active)"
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
              <div
                className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium bg-[#b49a68] text-[#172c26] font-bold shadow-md"
              >
                <span>Idea 1 (Prototype)</span>
                <span className="text-[10px] font-mono uppercase bg-[#172c26] text-[#e1c58e] px-1.5 py-0.5 rounded">ACTIVE</span>
              </div>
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

      {/* Consultation Drawer / Chat Modal */}
      <AnimatePresence>
        {chatOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setChatOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-xl p-8 rounded-3xl border border-[#b49a6860] bg-[#12221e] text-[#f2eee5] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full border border-white/20 bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
              >
                ✕
              </button>
              <div className="text-xs uppercase tracking-widest text-[#b49a68] font-bold">
                Direct Land Clinic Consultation
              </div>
              <h3 className="text-2xl font-serif text-white mt-1">Initiate Confidential Inquiry</h3>
              <p className="text-xs text-[#f2eee5]/70 mt-1">
                Direct access to our senior revenue counsels and cadastral planners.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Inquiry registered. Our Senior Land Counsel will connect within 24 hours.");
                  setChatOpen(false);
                }}
                className="mt-6 space-y-4 text-xs"
              >
                <div>
                  <label className="block text-white/60 mb-1">Your Full Name / Entity</label>
                  <input
                    required
                    placeholder="e.g. Prestige Estates / Sovereign Family Office"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#b49a68]"
                  />
                </div>
                <div>
                  <label className="block text-white/60 mb-1">Direct Phone / Email</label>
                  <input
                    required
                    placeholder="+91 98XXX XXXXX / counsel@entity.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#b49a68]"
                  />
                </div>
                <div>
                  <label className="block text-white/60 mb-1">Acreage &amp; Location Geography</label>
                  <input
                    required
                    placeholder="e.g. 120 Acres, Bhiwandi-Thane or Nashik Corridor"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/15 bg-black/40 text-white focus:outline-none focus:border-[#b49a68]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#b49a68] text-[#172c26] font-bold uppercase tracking-wider hover:bg-[#c5ad7b] transition mt-2 shadow-lg"
                >
                  Submit Confidential Inquiry →
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}