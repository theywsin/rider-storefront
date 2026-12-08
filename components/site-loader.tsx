"use client";

import { animate } from "animejs";
import { useEffect, useId, useRef, useState } from "react";

export function SiteLoader() {
  const trackId = useId();
  const [loading, setLoading] = useState(true);
  const accent = useRef<SVGPathElement>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const highlight = accent.current;
    let motion: ReturnType<typeof animate> | undefined;

    function updateMotion() {
      motion?.revert();
      if (highlight && !preference.matches) {
        motion = animate(highlight, {
          strokeDashoffset: [0, -100],
          duration: 1300,
          loop: true,
          ease: "linear",
        });
      }
    }

    function finish() {
      motion?.revert();
      setLoading(false);
    }

    if (document.readyState === "complete") {
      finish();
      return;
    }

    updateMotion();
    preference.addEventListener("change", updateMotion);
    window.addEventListener("load", finish, { once: true });
    return () => {
      motion?.revert();
      preference.removeEventListener("change", updateMotion);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className="rider-loader" role="status">
      <div className="rider-loader-scene" aria-hidden="true">
        {/* Figure-eight bicycle inspired by Musa Adanur’s Bike Loader on LottieFiles. */}
        <svg className="rider-loader-bike" viewBox="0 0 220 145" fill="none" strokeLinecap="round" strokeWidth="10">
          <defs>
            <path id={trackId} pathLength="100" d="M110 100 C87 77 77 66 57 66 A35 35 0 1 0 57 136 C77 136 89 122 110 100 C131 78 143 66 163 66 A35 35 0 1 1 163 136 C143 136 132 124 110 100 Z" />
          </defs>
          <use href={`#${trackId}`} stroke="currentColor" />
          <path d="M52 34 H86 M69 34 L94 76 M57 100 L133 53 M163 100 L122 34 H150 C164 34 165 51 152 51" stroke="currentColor" />
          <path ref={accent} className="rider-loader-accent" pathLength="100" strokeDasharray="22 78" d="M110 100 C87 77 77 66 57 66 A35 35 0 1 0 57 136 C77 136 89 122 110 100 C131 78 143 66 163 66 A35 35 0 1 1 163 136 C143 136 132 124 110 100 Z" />
        </svg>
      </div>
      <span>در حال بارگذاری رایدر…</span>
    </div>
  );
}
