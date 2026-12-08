import { useEffect, useState } from "react";
import { FiCheck, FiCopy, FiFolder, FiLock } from "react-icons/fi";
import { copyText } from "../../lib/clipboard";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

const PERIOD = 30;
const RING = 2 * Math.PI * 18;

// Demo entries only: this is an illustration, not real data.
const entries = [
  { site: "admin.example.com", user: "ops@example.com", role: "Admin" },
  { site: "reports.example.com", user: "finance@example.com", role: "Editor" },
  { site: "status.example.com", user: "team@example.com", role: "Viewer" },
];

/** A deterministic six-digit demo code for each 30-second window. */
function demoCode(windowIndex) {
  let x = (windowIndex * 2654435761) % 4294967296;
  x = (x ^ (x >>> 15)) * 2246822519;
  return String(Math.abs(x) % 1000000).padStart(6, "0");
}

function readClock() {
  const seconds = Date.now() / 1000;
  return { window: Math.floor(seconds / PERIOD), left: PERIOD - Math.floor(seconds % PERIOD) };
}

export function VaultSketch() {
  const reducedMotion = usePrefersReducedMotion();
  // null until mounted: the prerendered HTML and first client render must match.
  const [clock, setClock] = useState(null);
  const [copied, setCopied] = useState(false);
  const code = clock ? demoCode(clock.window) : null;
  const left = clock?.left ?? PERIOD;

  useEffect(() => {
    setClock(readClock());
    const timer = setInterval(() => setClock(readClock()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyCode = async () => {
    if (!code) return;
    setCopied((await copyText(code)) === "copied");
  };

  return (
    <figure className="w-full max-w-[25rem]">
      <div className="overflow-hidden rounded-2xl border border-rule bg-surface shadow-[0_30px_60px_-30px_rgb(var(--ink)/0.35)]">
        <div className="flex items-center justify-between border-b border-rule px-5 py-3.5">
          <span className="flex items-center gap-2 font-semibold">
            <FiLock aria-hidden="true" className="text-accent" />
            Vault
          </span>
          <span className="flex items-center gap-1.5 text-sm text-muted">
            <FiFolder aria-hidden="true" />
            Shared with team
          </span>
        </div>

        <ul className="divide-y divide-rule" aria-label="Example saved logins">
          {entries.map((entry, index) => (
            <li
              key={entry.site}
              className="flex animate-rise items-center justify-between gap-3 px-5 py-3"
              style={{ animationDelay: `${450 + index * 120}ms` }}
            >
              <span className="min-w-0">
                <span className="block truncate text-[0.95rem] font-medium">{entry.site}</span>
                <span className="block truncate text-sm text-muted">{entry.user}</span>
              </span>
              <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-[0.8rem] font-medium text-ink">
                {entry.role}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 border-t border-rule bg-paper/60 px-5 py-4">
          <svg viewBox="0 0 44 44" className="h-11 w-11 shrink-0 -rotate-90" aria-hidden="true">
            <circle cx="22" cy="22" r="18" fill="none" strokeWidth="3" className="stroke-rule" />
            <circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              className="stroke-accent"
              strokeDasharray={RING}
              strokeDashoffset={RING * (1 - left / PERIOD)}
              style={{ transition: reducedMotion || left === PERIOD ? "none" : "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">One-time code, {left}s left</p>
            <p className="text-[1.6rem] font-semibold tabular-nums tracking-[0.12em]" aria-live="off">
              {code ? `${code.slice(0, 3)} ${code.slice(3)}` : "––– –––"}
            </p>
          </div>
          <button
            type="button"
            onClick={copyCode}
            disabled={!code}
            className="icon-btn"
            aria-label={copied ? "Code copied" : "Copy demo code"}
          >
            {copied ? <FiCheck size={18} className="text-ok" /> : <FiCopy size={18} />}
          </button>
        </div>
      </div>
      <figcaption className="mt-4 max-w-[25rem] text-sm text-muted">
        A sketch of the kind of tool I build: a browser extension that keeps logins encrypted, shares them by role and
        signs in with a time-based code. Demo data only.
      </figcaption>
    </figure>
  );
}
