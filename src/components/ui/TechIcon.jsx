import { useSyncExternalStore } from "react";
import { techIconKeys } from "../../lib/tech-icon-keys";
import { techLabel } from "../../lib/skills";

/*
 * Icon data is about 40 KB, so it loads as a separate chunk after the page is
 * interactive. Until then each icon has a reserved 16px slot, so nothing shifts.
 */
let loaded = null;
let pending = null;
const listeners = new Set();

function startLoading() {
  pending ??= import("../../lib/tech-icons.js").then((module) => {
    loaded = module.techIcons;
    listeners.forEach((notify) => notify());
  });
}

function subscribe(notify) {
  listeners.add(notify);
  const idle = window.requestIdleCallback ?? ((callback) => setTimeout(callback, 200));
  idle(startLoading);
  return () => listeners.delete(notify);
}

const getSnapshot = () => loaded;
const getServerSnapshot = () => null;

/** Small monochrome icon for a skill id or tech label (renders nothing if there is none). */
export function TechGlyph({ entry, size = 16, className = "" }) {
  const icons = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!techIconKeys.has(entry)) return null;
  const Icon = icons?.[entry];
  return (
    <span aria-hidden="true" className={`tech-glyph shrink-0 ${className}`} style={{ width: size, height: size }}>
      {Icon && <Icon size={size} />}
    </span>
  );
}

/** Non-interactive tech chip: icon and label. */
export function TechIcon({ entry }) {
  return (
    <span className="tech-chip chip">
      <TechGlyph entry={entry} className="tech-chip-icon" />
      {techLabel(entry)}
    </span>
  );
}

/** A wrapped row of tech chips. */
export function TechList({ entries, label = "Stack" }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {entries.map((entry) => (
        <li key={entry}>
          <TechIcon entry={entry} />
        </li>
      ))}
    </ul>
  );
}
