"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus, X } from "lucide-react";

export const PRELOADER_MODES = {
  1: { id: 1, name: "Parcel Facet Assembly", subtitle: "6-Plate Monogram Lock & Column Lift" },
  2: { id: 2, name: "Land Disciplines", subtitle: "Land: Advisory, Approvals, Planning" },
  3: { id: 3, name: "Sovereign Anthem", subtitle: "Strike-Through Drama & Halo Pulse" },
  4: { id: 4, name: "Forest Parchment", subtitle: "Dark REGAL Green Seal & Split Gates" },
};

const PRELOADER_IDS = [1, 2, 3, 4];

const PRELOADER_FACETS = [
  { id: "stem-top", d: "M168 163H322V345L168 467Z", sx: -130, sy: -90, sr: -12 },
  { id: "stem-btm", d: "M168 495L322 380V606H168Z", sx: -135, sy: 95, sr: 10 },
  { id: "dome-top", d: "M347 163H430C520 163 580 215 580 298H347Z", sx: 125, sy: -95, sr: 11 },
  { id: "arm-mid", d: "M347 322H582C582 400 548 462 492 488L347 388Z", sx: 145, sy: 20, sr: -8 },
  { id: "wedge-in", d: "M347 402L475 505H347Z", sx: -45, sy: 130, sr: 14 },
  { id: "leg-btm", d: "M347 527H495L592 606H347Z", sx: 130, sy: 105, sr: -10 },
];

const CURTAIN_COLUMNS = [0, 1, 2, 3, 4];

export function RegalCrestSVG({
  className = "w-7 h-7",
  stroke = "currentColor",
  fill = "rgba(180,154,104,0.16)",
  strokeRef,
}) {
  return (
    <svg viewBox="100 95 560 580" className={className} fill="none" aria-hidden="true">
      <g
        ref={strokeRef}
        stroke={stroke}
        strokeWidth="12"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill={fill}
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

// =========================================================================
// PRELOADER 1: CADASTRAL FACET ASSEMBLY (6-PLATE MONOGRAM LOCK & COLUMN LIFT)
// =========================================================================
function CadastralAssemblyPreloader({ logoTargetRef, onIntroEnd, onLanded, runId }) {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const titleMaskRef = useRef(null);
  const subMaskRef = useRef(null);
  const chromeGroupRef = useRef(null);
  const reticleBoxRef = useRef(null);
  const lockRingRef = useRef(null);
  const statusTextRef = useRef(null);
  const facetRefs = useRef([]);
  const colRefs = useRef([]);
  const entryTlRef = useRef(null);
  const finishedRef = useRef(false);

  const [isDone, setIsDone] = useState(false);
  const [isLanded, setIsLanded] = useState(false);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsDone(true);
    onIntroEnd?.();

    if (entryTlRef.current) {
      entryTlRef.current.kill();
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setIsLanded(true);
      onLanded?.();
      return;
    }

    if (titleMaskRef.current) {
      gsap.set(titleMaskRef.current, { yPercent: 0, opacity: 1 });
    }

    requestAnimationFrame(() => {
      const logoEl = logoRef.current;
      const targetEl = logoTargetRef?.current;
      const cols = colRefs.current.filter(Boolean);

      const exitTl = gsap.timeline({
        onComplete: () => {
          setIsLanded(true);
          onLanded?.();
        },
      });

      if (chromeGroupRef.current) {
        exitTl.to(chromeGroupRef.current, { opacity: 0, duration: 0.24, ease: "power2.out" }, 0);
      }

      if (cols.length > 0) {
        exitTl.to(
          cols,
          { yPercent: -100, duration: 0.64, stagger: 0.045, ease: "power4.inOut" },
          0.08
        );
      }

      if (logoEl && targetEl) {
        const startRect = logoEl.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();
        if (startRect.width > 0 && targetRect.width > 0) {
          const dx = targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2);
          const dy = targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2);
          const sx = targetRect.width / startRect.width;
          const sy = targetRect.height / startRect.height;

          exitTl.to(
            logoEl,
            { x: dx, y: dy, scaleX: sx, scaleY: sy, opacity: 0.98, duration: 0.68, ease: "power4.inOut" },
            0.05
          );
        }
      }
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
      const facets = facetRefs.current.filter(Boolean);

      facets.forEach((el, idx) => {
        const cfg = PRELOADER_FACETS[idx];
        gsap.set(el, {
          x: cfg.sx,
          y: cfg.sy,
          rotation: cfg.sr,
          opacity: 0.22,
          fillOpacity: 0.14,
          transformOrigin: "center center",
        });
      });

      gsap.set(reticleBoxRef.current, { scale: 1.14, opacity: 0.45 });
      gsap.set(lockRingRef.current, { scale: 0.65, opacity: 0 });
      gsap.set(titleMaskRef.current, { yPercent: 115, opacity: 0 });
      gsap.set(subMaskRef.current, { yPercent: 115, opacity: 0 });

      const tl = gsap.timeline({ onComplete: completeIntro });
      entryTlRef.current = tl;

      tl.to(
        facets,
        { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.72, stagger: 0.045, ease: "expo.out" },
        0.08
      )
        .to(reticleBoxRef.current, { scale: 1, opacity: 1, duration: 0.56, ease: "power3.out" }, 0.18)
        .to(facets, { fillOpacity: 0.92, duration: 0.34, ease: "power2.out" }, 0.66)
        .call(
          () => {
            if (statusTextRef.current) {
              statusTextRef.current.textContent = "Footprint Locked";
            }
          },
          [],
          0.74
        )
        .fromTo(
          lockRingRef.current,
          { scale: 0.72, opacity: 0.75 },
          { scale: 1.38, opacity: 0, duration: 0.7, ease: "power2.out" },
          0.72
        )
        .to(titleMaskRef.current, { yPercent: 0, opacity: 1, duration: 0.5, ease: "power4.out" }, 0.8)
        .to(subMaskRef.current, { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, 0.95)
        .to({}, { duration: 0.58 });
    }, containerRef);

    const safetyTimer = setTimeout(completeIntro, 3600);
    return () => {
      clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [completeIntro, runId]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden ${
        isDone ? "pointer-events-none" : ""
      } ${isLanded ? "hidden" : ""}`}
      aria-hidden={isDone}
    >
      <div className="absolute inset-0 grid grid-cols-5 pointer-events-none">
        {CURTAIN_COLUMNS.map((colIdx) => (
          <div
            key={colIdx}
            ref={(el) => {
              colRefs.current[colIdx] = el;
            }}
            className={`relative h-full w-full ${colIdx < 4 ? "border-r border-[#B49A68]/12" : ""}`}
            style={{
              background: "linear-gradient(180deg, #0D1E18 0%, #091410 55%, #060E0B 100%)",
            }}
          />
        ))}
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center px-6 w-full max-w-4xl pointer-events-none">
        <div ref={chromeGroupRef} className="flex flex-col items-center justify-center w-full">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
            <div ref={lockRingRef} className="absolute inset-2 border border-[#E1C58E]/65 pointer-events-none" />
            <div ref={reticleBoxRef} className="absolute inset-0 border border-[#B49A68]/25 pointer-events-none">
              <span className="absolute -top-1 -left-1 w-3.5 h-3.5 border-t-2 border-l-2 border-[#E1C58E]" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 border-t-2 border-r-2 border-[#E1C58E]" />
              <span className="absolute -bottom-1 -left-1 w-3.5 h-3.5 border-b-2 border-l-2 border-[#E1C58E]" />
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 border-b-2 border-r-2 border-[#E1C58E]" />
              <span className="absolute inset-x-0 top-1/2 h-[1px] bg-[#B49A68]/15" />
              <span className="absolute inset-y-0 left-1/2 w-[1px] bg-[#B49A68]/15" />
            </div>

            <svg
              viewBox="100 95 560 580"
              className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 overflow-visible"
              aria-hidden="true"
            >
              <g stroke="#E1C58E" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" fill="#E1C58E">
                {PRELOADER_FACETS.map((facet, idx) => (
                  <path
                    key={facet.id}
                    ref={(el) => {
                      facetRefs.current[idx] = el;
                    }}
                    d={facet.d}
                  />
                ))}
              </g>
            </svg>
          </div>
        </div>

        <div className="mt-5 overflow-hidden py-1">
          <div ref={logoRef} className="inline-block">
            <span
              ref={titleMaskRef}
              className="inline-block font-serif text-3xl sm:text-5xl md:text-6xl text-[#F5F1E8] tracking-tight whitespace-nowrap"
            >
              Regal Land Clinic
            </span>
          </div>
        </div>

        <div className="overflow-hidden mt-1.5">
          <p
            ref={subMaskRef}
            className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#E1C58E] whitespace-nowrap text-center"
          >
            Contiguous Assembly · 30-Year Title
          </p>
        </div>
      </div>

      {!isDone && (
        <>
          <div className="absolute top-6 inset-x-6 sm:inset-x-12 max-w-4xl mx-auto z-20 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#E1C58E] border-b border-white/15 pb-3">
            <span>REGAL Group · Est. 1994</span>
            <span className="text-[#C7D0C7] hidden sm:inline">19°59&apos;N · Nashik &amp; Thane</span>
            <span className="text-[#C7D0C7] sm:hidden">Nashik &amp; Thane</span>
          </div>

          <div
            role="status"
            aria-label="Assembling land footprint"
            className="absolute bottom-7 left-6 sm:left-12 right-44 sm:right-auto z-20 flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-wider text-[#C7D0C7] truncate"
          >
            <span className="w-2 h-2 rounded-full bg-[#E1C58E] animate-pulse flex-shrink-0" aria-hidden="true" />
            <span ref={statusTextRef} className="truncate">
              Assembling 6 Plots
            </span>
          </div>

          <button
            type="button"
            onClick={completeIntro}
            className="absolute bottom-6 right-6 z-50 min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E1C58E]/50 bg-[#081310]/85 text-[#F2EEE5] text-xs font-semibold tracking-wider uppercase transition hover:border-[#B49A68] hover:text-[#E1C58E]"
          >
            <span>Skip Intro</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </>
      )}
    </div>
  );
}

// =========================================================================
// PRELOADER 2: SNAPPY GSAP LOCKUP (Land | Advisory / Approvals / Planning)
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
  const entryTlRef = useRef(null);
  const finishedRef = useRef(false);

  const [step, setStep] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isLanded, setIsLanded] = useState(false);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsDone(true);
    onIntroEnd?.();

    if (entryTlRef.current) {
      entryTlRef.current.kill();
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setIsLanded(true);
      onLanded?.();
      return;
    }

    if (brandRef.current) {
      gsap.set(brandRef.current, { opacity: 1, scale: 1, y: 0 });
    }

    requestAnimationFrame(() => {
      const logoEl = logoRef.current;
      const targetEl = logoTargetRef?.current;

      if (!logoEl || !targetEl) {
        setIsLanded(true);
        onLanded?.();
        return;
      }

      const startRect = logoEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      if (startRect.width <= 0 || targetRect.width <= 0) {
        setIsLanded(true);
        onLanded?.();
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
          onLanded?.();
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

      const tl = gsap.timeline({ onComplete: completeIntro });
      entryTlRef.current = tl;

      tl.to(landRef.current, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "power4.out" })
        .to(dividerRef.current, { opacity: 0.85, scaleY: 1, duration: 0.3, ease: "expo.out" }, "-=0.22")
        .call(() => {
          setStep(0);
          if (word0Ref.current) word0Ref.current.style.display = "inline-block";
        })
        .to(word0Ref.current, { opacity: 1, yPercent: 0, rotateX: 0, duration: 0.42, ease: "power4.out" }, "+=0.02")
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
        .call(() => {
          setStep(1);
          if (word1Ref.current) word1Ref.current.style.display = "inline-block";
        })
        .to(word1Ref.current, { opacity: 1, yPercent: 0, rotateX: 0, duration: 0.42, ease: "power4.out" })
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
        .call(() => {
          setStep(2);
          if (word2Ref.current) word2Ref.current.style.display = "inline-block";
        })
        .to(word2Ref.current, { opacity: 1, yPercent: 0, rotateX: 0, duration: 0.42, ease: "power4.out" })
        .to(descRef.current, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, "-=0.26")
        .to(progressFillRef.current, { width: "95%", duration: 0.5, ease: "power2.out" }, "-=0.34")
        .to({}, { duration: 0.6 })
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
        .to(progressFillRef.current, { width: "100%", backgroundColor: "#B49A68", duration: 0.32, ease: "power3.out" }, "-=0.15")
        .to(brandRef.current, { opacity: 1, scale: 1, y: 0, duration: 0.44, ease: "back.out(1.6)" }, "-=0.1")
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
    { desc: "NA Conversion, Environmental NOCs & Sanctions" },
    { desc: "Master-Planning, Zoning & FSI Yield" },
  ];

  return (
    <div
      ref={containerRef}
      className={`loader loader-clean${isDone ? " is-done" : ""}${isLanded ? " is-landed" : ""}`}
      aria-hidden={isDone}
    >
      <div className="absolute inset-0 bg-[#081310] flex flex-col justify-between items-center p-6 sm:p-14 z-0 overflow-hidden font-sans">
        <div className="w-full max-w-2xl flex items-center justify-between text-xs text-[#E1C58E] border-b border-white/15 pb-4 z-10 font-mono tabular-nums">
          <span className="tracking-widest uppercase font-semibold text-[#F2EEE5]">REGAL GROUP</span>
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

          <div ref={brandRef} className="absolute flex flex-col items-center text-center pointer-events-none gap-4">
            <RegalCrestSVG className="w-14 h-14 sm:w-16 sm:h-16" stroke="#E1C58E" strokeRef={monogramStrokeRef} />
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
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

// =========================================================================
// PRELOADER 3: EXPRESSIVE SOVEREIGN ANTHEM & BOUNDARY TRANSFORMATION
// =========================================================================
function ExpressiveSovereignPreloader({ logoTargetRef, onIntroEnd, onLanded, runId }) {
  const containerRef = useRef(null);
  const backdropRef = useRef(null);
  const watermarkRef = useRef(null);
  const conflictGroupRef = useRef(null);
  const conflictWordRef = useRef(null);
  const strikeBarRef = useRef(null);
  const beatGroupRef = useRef(null);
  const beat0Ref = useRef(null);
  const beat1Ref = useRef(null);
  const beat2Ref = useRef(null);
  const pulseRingRef = useRef(null);
  const finalBrandRef = useRef(null);
  const crestDrawRef = useRef(null);
  const subTagRef = useRef(null);
  const logoRef = useRef(null);
  const entryTlRef = useRef(null);
  const finishedRef = useRef(false);

  const [isDone, setIsDone] = useState(false);
  const [isLanded, setIsLanded] = useState(false);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsDone(true);
    onIntroEnd?.();

    if (entryTlRef.current) {
      entryTlRef.current.kill();
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setIsLanded(true);
      onLanded?.();
      return;
    }

    if (finalBrandRef.current) {
      gsap.set(finalBrandRef.current, { opacity: 1, scale: 1, y: 0 });
    }

    requestAnimationFrame(() => {
      const logoEl = logoRef.current;
      const targetEl = logoTargetRef?.current;

      gsap.to(backdropRef.current, { opacity: 0, duration: 0.5, ease: "power2.out" });

      if (!logoEl || !targetEl) {
        setTimeout(() => {
          setIsLanded(true);
          onLanded?.();
        }, 500);
        return;
      }

      const startRect = logoEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      if (startRect.width <= 0 || targetRect.width <= 0) {
        setTimeout(() => {
          setIsLanded(true);
          onLanded?.();
        }, 500);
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
          onLanded?.();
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
      const t = setTimeout(completeIntro, 0);
      return () => clearTimeout(t);
    }

    const ctx = gsap.context(() => {
      if (crestDrawRef.current) {
        const paths = crestDrawRef.current.querySelectorAll("path");
        paths.forEach((p) => {
          const len = typeof p.getTotalLength === "function" ? p.getTotalLength() : 420;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
        });
      }

      gsap.set(watermarkRef.current, { scale: 1.08, opacity: 0 });
      gsap.set(conflictWordRef.current, { yPercent: 110, opacity: 0 });
      gsap.set(strikeBarRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set([beat0Ref.current, beat1Ref.current, beat2Ref.current], { yPercent: 115, opacity: 0 });
      gsap.set(pulseRingRef.current, { scale: 0.45, opacity: 0 });
      gsap.set(finalBrandRef.current, { opacity: 0, scale: 0.9, y: 18 });
      gsap.set(subTagRef.current, { opacity: 0, y: 10 });

      const tl = gsap.timeline({ onComplete: completeIntro });
      entryTlRef.current = tl;

      tl.to(watermarkRef.current, { scale: 1, opacity: 0.06, duration: 1.2, ease: "power2.out" }, 0)
        .to(conflictWordRef.current, { yPercent: 0, opacity: 1, duration: 0.45, ease: "power4.out" }, 0.05)
        .to(strikeBarRef.current, { scaleX: 1, duration: 0.34, ease: "expo.inOut" }, "+=0.22")
        .to(conflictWordRef.current, { opacity: 0.32, duration: 0.25 }, "-=0.2")
        .to(conflictGroupRef.current, { opacity: 0, y: -22, duration: 0.3, ease: "power3.in" }, "+=0.18")
        .to([beat0Ref.current, beat1Ref.current, beat2Ref.current], { yPercent: 0, opacity: 1, stagger: 0.14, duration: 0.44, ease: "power4.out" }, "-=0.05")
        .fromTo(pulseRingRef.current, { scale: 0.45, opacity: 0.7 }, { scale: 1.85, opacity: 0, duration: 0.85, ease: "power2.out" }, "-=0.35")
        .to(beatGroupRef.current, { opacity: 0, y: -18, duration: 0.28, ease: "power3.in" }, "+=0.32")
        .to(finalBrandRef.current, { opacity: 1, scale: 1, y: 0, duration: 0.48, ease: "back.out(1.5)" }, "-=0.05");

      if (crestDrawRef.current) {
        tl.to(
          crestDrawRef.current.querySelectorAll("path"),
          { strokeDashoffset: 0, fillOpacity: 1, duration: 0.55, stagger: 0.04, ease: "power3.out" },
          "-=0.38"
        );
      }

      tl.to(subTagRef.current, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, "-=0.35")
        .to({}, { duration: 0.7 });
    }, containerRef);

    return () => ctx.revert();
  }, [completeIntro, runId]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden ${
        isDone ? "pointer-events-none" : ""
      } ${isLanded ? "hidden" : ""}`}
      aria-hidden={isDone}
    >
      <div
        ref={backdropRef}
        className="absolute inset-0 flex flex-col justify-between items-center p-6 sm:p-12 overflow-hidden"
        style={{ background: "radial-gradient(circle at 50% 48%, #1A332B 0%, #0D1C17 58%, #07100D 100%)" }}
      >
        <div className="w-full max-w-4xl flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#E1C58E] border-b border-white/15 pb-3 z-10">
          <span>REGAL Group · Est. 1994</span>
          <span className="text-[#C7D0C7]">Nashik &amp; Thane</span>
        </div>

        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none select-none font-serif text-[7.5rem] sm:text-[13rem] md:text-[16rem] leading-none tracking-tight text-[#E1C58E] opacity-0"
        >
          REGAL
        </div>

        <div className="w-full max-w-4xl flex items-center justify-between text-[11px] font-mono uppercase text-[#C7D0C7] border-t border-white/15 pt-3 z-10">
          <span>8,000+ Acres Governed</span>
          <span>Single Window</span>
        </div>
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 w-full max-w-4xl pointer-events-none">
        <div
          ref={pulseRingRef}
          className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-[#E1C58E]/60 pointer-events-none"
        />

        <div ref={conflictGroupRef} className="absolute flex items-center justify-center overflow-hidden max-w-full px-4">
          <div ref={conflictWordRef} className="relative inline-block px-2">
            <span className="font-serif text-3xl sm:text-6xl md:text-7xl text-[#F5F1E8] tracking-tight whitespace-nowrap">
              Fragmented Land.
            </span>
            <span
              ref={strikeBarRef}
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[4px] bg-[#E1C58E] shadow-[0_0_16px_#E1C58E]"
            />
          </div>
        </div>

        <div ref={beatGroupRef} className="absolute flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-8 gap-y-2">
          <div className="overflow-hidden">
            <span ref={beat0Ref} className="inline-block font-serif text-4xl sm:text-6xl md:text-7xl text-[#F5F1E8]">
              Cleared.
            </span>
          </div>
          <div className="overflow-hidden">
            <span ref={beat1Ref} className="inline-block font-serif italic text-4xl sm:text-6xl md:text-7xl text-[#E1C58E]">
              Unified.
            </span>
          </div>
          <div className="overflow-hidden">
            <span ref={beat2Ref} className="inline-block font-serif text-4xl sm:text-6xl md:text-7xl text-[#F5F1E8]">
              Bankable.
            </span>
          </div>
        </div>

        <div ref={finalBrandRef} className="flex flex-col items-center gap-4">
          <RegalCrestSVG className="w-16 h-16 sm:w-20 sm:h-20" stroke="#E1C58E" fill="rgba(180,154,104,0.22)" strokeRef={crestDrawRef} />
          <div ref={logoRef} className="inline-block">
            <span className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#F5F1E8] tracking-tight whitespace-nowrap">
              Regal Land Clinic
            </span>
          </div>
          <p ref={subTagRef} className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#E1C58E] whitespace-nowrap">
            Bedrock Deed To Build-Ready Asset
          </p>
        </div>
      </div>

      {!isDone && (
        <button
          type="button"
          onClick={completeIntro}
          className="absolute bottom-6 right-6 z-50 min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E1C58E]/50 bg-[#081310]/85 text-[#F2EEE5] text-xs font-semibold tracking-wider uppercase transition hover:border-[#B49A68] hover:text-[#E1C58E]"
        >
          <span>Skip Intro</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

// =========================================================================
// PRELOADER 4: DARK BRAND GREEN PARCHMENT (REGAL FOREST SEAL & SPLIT GATES)
// =========================================================================
function ParchmentCurtainPreloader({ onIntroEnd, onLanded, runId }) {
  const containerRef = useRef(null);
  const leftGateRef = useRef(null);
  const rightGateRef = useRef(null);
  const ringRef = useRef(null);
  const crestDrawRef = useRef(null);
  const titleMaskRef = useRef(null);
  const subMaskRef = useRef(null);
  const centerStageRef = useRef(null);
  const entryTlRef = useRef(null);
  const finishedRef = useRef(false);

  const [isDone, setIsDone] = useState(false);
  const [isLanded, setIsLanded] = useState(false);

  const completeIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsDone(true);
    onIntroEnd?.();

    if (entryTlRef.current) {
      entryTlRef.current.kill();
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setIsLanded(true);
      onLanded?.();
      return;
    }

    const exitTl = gsap.timeline({
      onComplete: () => {
        setIsLanded(true);
        onLanded?.();
      },
    });
    exitTl
      .to(centerStageRef.current, { opacity: 0, scale: 0.96, duration: 0.28, ease: "power2.in" })
      .to(leftGateRef.current, { xPercent: -100, duration: 0.65, ease: "power4.inOut" }, "-=0.05")
      .to(rightGateRef.current, { xPercent: 100, duration: 0.65, ease: "power4.inOut" }, "<");
  }, [onIntroEnd, onLanded]);

  useEffect(() => {
    finishedRef.current = false;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const t = setTimeout(completeIntro, 0);
      return () => clearTimeout(t);
    }

    const ctx = gsap.context(() => {
      if (crestDrawRef.current) {
        const paths = crestDrawRef.current.querySelectorAll("path");
        paths.forEach((p) => {
          const len = typeof p.getTotalLength === "function" ? p.getTotalLength() : 400;
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
        });
      }
      gsap.set(ringRef.current, { scale: 0.72, opacity: 0, rotation: -30 });
      gsap.set(titleMaskRef.current, { yPercent: 115, opacity: 0 });
      gsap.set(subMaskRef.current, { yPercent: 115, opacity: 0 });

      const tl = gsap.timeline({ onComplete: completeIntro });
      entryTlRef.current = tl;

      tl.to(ringRef.current, { scale: 1, opacity: 1, rotation: 0, duration: 0.7, ease: "power3.out" });

      if (crestDrawRef.current) {
        tl.to(
          crestDrawRef.current.querySelectorAll("path"),
          { strokeDashoffset: 0, fillOpacity: 1, duration: 0.65, stagger: 0.05, ease: "power3.out" },
          "-=0.45"
        );
      }

      tl.to(titleMaskRef.current, { yPercent: 0, opacity: 1, duration: 0.5, ease: "power4.out" }, "-=0.3")
        .to(subMaskRef.current, { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, "-=0.3")
        .to({}, { duration: 0.55 });
    }, containerRef);

    return () => ctx.revert();
  }, [completeIntro, runId]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 overflow-hidden ${isDone ? "pointer-events-none" : ""} ${isLanded ? "hidden" : ""}`}
      aria-hidden={isDone}
    >
      <div
        ref={leftGateRef}
        className="absolute inset-y-0 left-0 w-1/2 border-r border-[#B49A68]/35"
        style={{ background: "radial-gradient(circle at 100% 50%, #172C26 0%, #10211C 62%, #091410 100%)" }}
      />
      <div
        ref={rightGateRef}
        className="absolute inset-y-0 right-0 w-1/2 border-l border-[#B49A68]/35"
        style={{ background: "radial-gradient(circle at 0% 50%, #172C26 0%, #10211C 62%, #091410 100%)" }}
      />

      <div ref={centerStageRef} className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center text-[#F5F1E8]">
        <div
          ref={ringRef}
          className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#B49A68]/55 flex items-center justify-center mb-6 bg-[#10211C] shadow-[0_0_40px_rgba(10,20,17,0.7)] ring-1 ring-[#E1C58E]/15 ring-offset-4 ring-offset-[#172C26]"
        >
          <RegalCrestSVG className="w-12 h-12 sm:w-14 sm:h-14" stroke="#E1C58E" fill="rgba(180,154,104,0.22)" strokeRef={crestDrawRef} />
        </div>

        <div className="overflow-hidden py-1">
          <div ref={titleMaskRef} className="font-serif text-4xl sm:text-6xl text-[#F5F1E8] tracking-tight">
            Regal Land Clinic
          </div>
        </div>

        <div className="overflow-hidden mt-2">
          <p ref={subMaskRef} className="text-xs font-mono uppercase tracking-[0.22em] text-[#E1C58E] whitespace-nowrap">
            REGAL Group · Since 1994 · Nashik &amp; Thane
          </p>
        </div>
      </div>

      {!isDone && (
        <button
          type="button"
          onClick={completeIntro}
          className="absolute bottom-6 right-6 z-50 min-h-[44px] flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E1C58E]/50 bg-[#081310]/85 text-[#F2EEE5] text-xs font-semibold tracking-wider uppercase transition hover:border-[#B49A68] hover:text-[#E1C58E]"
        >
          <span>Skip Intro</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

// =========================================================================
// UNIFIED PRELOADER ROUTER (All 4 Preloaders Available Everywhere)
// =========================================================================
export function MasterPreloader({ mode = 2, runId = 0, logoTargetRef, onIntroEnd, onLanded }) {
  if (mode === 1) {
    return (
      <CadastralAssemblyPreloader
        key={`m1-${runId}`}
        logoTargetRef={logoTargetRef}
        onIntroEnd={onIntroEnd}
        onLanded={onLanded}
        runId={runId}
      />
    );
  }
  if (mode === 2) {
    return (
      <CoreDisciplinesPreloader
        key={`m2-${runId}`}
        logoTargetRef={logoTargetRef}
        onIntroEnd={onIntroEnd}
        onLanded={onLanded}
        runId={runId}
      />
    );
  }
  if (mode === 3) {
    return (
      <ExpressiveSovereignPreloader
        key={`m3-${runId}`}
        logoTargetRef={logoTargetRef}
        onIntroEnd={onIntroEnd}
        onLanded={onLanded}
        runId={runId}
      />
    );
  }
  return (
    <ParchmentCurtainPreloader
      key={`m4-${runId}`}
      onIntroEnd={onIntroEnd}
      onLanded={onLanded}
      runId={runId}
    />
  );
}

// =========================================================================
// SHARED BOTTOM-LEFT 4-PRELOADER SWITCHER DOCK
// Idle: Compact vertical stack of 4 numbered pills (1, 2, 3, 4).
// Hover/Focus/Tap: Expands rightward with full names, descriptions & optional footer.
// =========================================================================
export function PreloaderDock({
  preloaderMode,
  onSelectPreloader,
  dockId = "global",
  extraSection = null,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const closeTimerRef = useRef(null);

  const openDock = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setExpanded(true);
  };

  const closeDock = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setExpanded(false);
      setHoveredId(null);
    }, 110);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const pillSpring = shouldReduceMotion
    ? { duration: 0.01 }
    : { type: "spring", stiffness: 460, damping: 34 };

  return (
    <div
      className="fixed bottom-5 left-5 z-40"
      onMouseEnter={openDock}
      onMouseLeave={closeDock}
    >
      <div
        className={`flex flex-col items-start border backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          expanded
            ? "p-3 rounded-[22px] bg-[#0C1B16]/95 border-[#B49A68]/50 shadow-2xl gap-1.5"
            : "p-1.5 rounded-[28px] bg-[#0A1713]/95 border-[#B49A68]/45 shadow-lg gap-1.5"
        }`}
      >
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key={`${dockId}-dock-header`}
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-2 mb-1 px-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E1C58E] whitespace-nowrap">
                  Replay Preloader ({preloaderMode}/4)
                </span>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Collapse preloader selector"
                  className="md:hidden min-h-[44px] min-w-[44px] -my-2 -mr-2 flex items-center justify-center rounded-lg text-[#C7D0C7] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {PRELOADER_IDS.map((m, idx) => {
          const cfg = PRELOADER_MODES[m];
          const isActive = preloaderMode === m;
          const isHovered = expanded && hoveredId === m;
          return (
            <button
              key={m}
              type="button"
              onMouseEnter={() => setHoveredId(m)}
              onFocus={openDock}
              onClick={() => {
                setExpanded(false);
                onSelectPreloader(m);
              }}
              aria-label={`Replay Preloader ${m}: ${cfg.name}`}
              title={`${m}: ${cfg.name}`}
              className={`group relative flex items-center min-h-[44px] min-w-[44px] p-1 transition-all duration-300 ${
                expanded
                  ? `w-full rounded-xl pr-2 ${isActive ? "bg-[#152B23] border border-[#B49A68]/45" : "border border-transparent"}`
                  : "justify-center rounded-full border border-transparent"
              }`}
            >
              {isHovered && (
                <motion.span
                  layoutId={`${dockId}-preloader-glide`}
                  transition={pillSpring}
                  className="absolute inset-0 rounded-xl bg-white/[0.08] border border-[#B49A68]/35 pointer-events-none"
                />
              )}
              <span
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 transition-transform duration-300 ${
                  isActive
                    ? "bg-[#B49A68] text-[#172C26]"
                    : "bg-[#12241E] text-[#E1C58E] border border-white/10 group-hover:scale-105"
                }`}
              >
                {m}
              </span>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.span
                    key={`${dockId}-label-${m}`}
                    initial={shouldReduceMotion ? false : { width: 0, opacity: 0, x: -8 }}
                    animate={{ width: "auto", opacity: 1, x: 0 }}
                    exit={shouldReduceMotion ? undefined : { width: 0, opacity: 0, x: -6 }}
                    transition={{ duration: 0.22, delay: idx * 0.025, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 overflow-hidden whitespace-nowrap"
                  >
                    <span className="flex flex-col text-left pl-3 pr-1.5 min-w-[192px]">
                      <span className="text-xs font-semibold text-[#F2EEE5]">{cfg.name}</span>
                      <span className="text-[11px] text-[#C7D0C7]">{cfg.subtitle}</span>
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}

        {!expanded && (
          <button
            type="button"
            onClick={openDock}
            aria-label="Expand preloader names"
            className="md:hidden min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center bg-[#081310] text-[#E1C58E] border border-white/15"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}

        {expanded && extraSection && (
          <div className="w-full pt-2 mt-1 border-t border-white/15">{extraSection}</div>
        )}
      </div>
    </div>
  );
}
