import { useEffect, useState } from "react";

/**
 * IAPA page loader: "Seedling"
 *
 * A shoot grows inside a progress ring on a cream background.
 * Pure CSS/SVG animation (no animation libraries), so it stays light.
 *
 * Usage (render once, near the root of your app or layout):
 *   <PageLoader />
 *
 * Next.js App Router: add "use client"; as the first line of this file.
 */

export interface PageLoaderProps {
  /** Shortest time the loader stays visible, in ms. Avoids a flash on fast loads. */
  minDuration?: number;
  /** Fade-out duration, in ms. Keep in sync with the CSS transition below. */
  fadeDuration?: number;
  /** Optional logo image. Falls back to the IAPA wordmark when omitted. */
  logoSrc?: string;
  logoAlt?: string;
  /** Keep visible until the parent removes it (useful for router pending UI). */
  dismissOnLoad?: boolean;
  /** Called once the loader has fully faded out and been removed. */
  onComplete?: () => void;
}

type Phase = "loading" | "leaving" | "done";

let scrollLockCount = 0;
let previousBodyOverflow: string | undefined;

function lockPageScroll() {
  if (typeof document === "undefined") return () => {};

  if (scrollLockCount === 0) {
    previousBodyOverflow = document.body.style.overflow;
  }
  scrollLockCount += 1;
  document.body.style.overflow = "hidden";

  return () => {
    scrollLockCount = Math.max(0, scrollLockCount - 1);
    if (scrollLockCount === 0) {
      document.body.style.overflow = previousBodyOverflow ?? "";
      previousBodyOverflow = undefined;
    }
  };
}

export default function PageLoader({
  minDuration = 1600,
  fadeDuration = 600,
  logoSrc,
  logoAlt = "IAPA",
  dismissOnLoad = true,
  onComplete,
}: PageLoaderProps) {
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    if (!dismissOnLoad) return;

    const startedAt = performance.now();
    let hideTimer: number | undefined;
    let removeTimer: number | undefined;

    const finish = () => {
      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, minDuration - elapsed);

      hideTimer = window.setTimeout(() => {
        setPhase("leaving");
        removeTimer = window.setTimeout(() => {
          setPhase("done");
          onComplete?.();
        }, fadeDuration);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(hideTimer);
      window.clearTimeout(removeTimer);
    };
    // Runs once on mount. Props are read at mount time on purpose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dismissOnLoad]);

  // Lock page scroll while the loader is on screen.
  useEffect(() => {
    if (phase === "done") return;
    return lockPageScroll();
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className="iapa-loader"
      data-phase={phase}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      style={{ ["--iapa-fade" as string]: `${fadeDuration}ms` }}
    >
      <style>{css}</style>

      <svg
        className="iapa-loader__mark"
        viewBox="0 0 120 120"
        width="120"
        height="120"
        aria-hidden="true"
        focusable="false"
      >
        {/* Ring track */}
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="var(--iapa-green)"
          strokeOpacity="0.15"
          strokeWidth="3"
        />
        {/* Ring progress */}
        <circle
          className="iapa-loader__ring"
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="var(--iapa-green)"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={100}
        />
        {/* Soil */}
        <path
          d="M40 92 Q60 82 80 92"
          stroke="var(--iapa-soil)"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Plant */}
        <g className="iapa-loader__plant">
          <path
            className="iapa-loader__stem"
            d="M60 88 V50"
            pathLength={1}
            stroke="var(--iapa-green)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            className="iapa-loader__leaf iapa-loader__leaf--left"
            d="M60 66 C44 66 33 56 31 43 C47 43 58 51 60 66Z"
            fill="var(--iapa-green)"
          />
          <path
            className="iapa-loader__leaf iapa-loader__leaf--right"
            d="M60 56 C76 56 87 46 89 33 C73 33 62 41 60 56Z"
            fill="var(--iapa-gold)"
          />
        </g>
      </svg>

      {logoSrc ? (
        <img className="iapa-loader__logo" src={logoSrc} alt={logoAlt} />
      ) : (
        <span className="iapa-loader__wordmark">IAPA</span>
      )}
    </div>
  );
}

export function RoutePendingLoader() {
  return <PageLoader dismissOnLoad={false} />;
}

const css = `
.iapa-loader {
  --iapa-cream: #faf7ef;
  --iapa-green: #3d7a14;
  --iapa-gold: #e3b341;
  --iapa-soil: #d68a3f;
  --iapa-ink: #16301a;

  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  background: var(--iapa-cream);
  color: var(--iapa-ink);
  opacity: 1;
  transition: opacity var(--iapa-fade, 600ms) ease, visibility var(--iapa-fade, 600ms) ease;
}

.iapa-loader[data-phase="leaving"] {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.iapa-loader__mark {
  width: clamp(104px, 18vw, 148px);
  height: auto;
  overflow: visible;
}

.iapa-loader__wordmark {
  font-family: "Open Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: 0.5em;
  text-indent: 0.5em;
}

.iapa-loader__logo {
  height: 28px;
  width: auto;
}

/* Progress ring */
.iapa-loader__ring {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  transform: rotate(-90deg);
  transform-origin: 60px 60px;
  transform-box: view-box;
  animation: iapa-ring 3.2s ease-in-out infinite;
}

/* Stem draws upward */
.iapa-loader__stem {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: iapa-stem 3.2s ease-out infinite;
}

/* Leaves unfurl from the stem */
.iapa-loader__leaf {
  transform: scale(0);
  transform-box: fill-box;
  animation: iapa-leaf 3.2s cubic-bezier(0.3, 1.5, 0.5, 1) infinite;
}
.iapa-loader__leaf--left { transform-origin: 100% 100%; }
.iapa-loader__leaf--right { transform-origin: 0 100%; animation-delay: 0.25s; }

/* Gentle sway once grown */
.iapa-loader__plant {
  transform-origin: 60px 90px;
  transform-box: view-box;
  animation: iapa-sway 3.2s ease-in-out infinite;
}

@keyframes iapa-ring {
  0%   { stroke-dashoffset: 100; }
  80%, 100% { stroke-dashoffset: 0; }
}
@keyframes iapa-stem {
  0%   { stroke-dashoffset: 1; }
  30%, 100% { stroke-dashoffset: 0; }
}
@keyframes iapa-leaf {
  0%, 28% { transform: scale(0); }
  55%, 100% { transform: scale(1); }
}
@keyframes iapa-sway {
  0%, 60% { transform: rotate(0deg); }
  75% { transform: rotate(2.5deg); }
  90%, 100% { transform: rotate(-1.5deg); }
}

@media (prefers-reduced-motion: reduce) {
  .iapa-loader__ring,
  .iapa-loader__stem,
  .iapa-loader__leaf,
  .iapa-loader__plant {
    animation: none;
  }
  .iapa-loader__ring { stroke-dashoffset: 0; }
  .iapa-loader__stem { stroke-dashoffset: 0; }
  .iapa-loader__leaf { transform: scale(1); }
}
`;
