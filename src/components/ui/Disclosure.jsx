import { useId, useState } from "react";
import { FiChevronDown } from "react-icons/fi";

/**
 * "Show more" for a long list. The extra content stays in the DOM, so search
 * engines and prerendered HTML have it; it is collapsed only when JavaScript is
 * running (html.js), and always shown in print. The height animates through
 * grid-template-rows, so the content never needs a measured height.
 */
export function Disclosure({ count, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <div id={id} data-open={open} className="disclosure-panel">
        <div className="disclosure-inner">{children}</div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="disclosure-toggle mt-4 inline-flex min-h-[2.75rem] items-center gap-1.5 text-[0.95rem] font-semibold text-accent hover:underline hover:underline-offset-4"
      >
        {open ? "Show fewer" : `Show ${count} more`}
        <FiChevronDown aria-hidden="true" className={`transition-transform duration-short ease-out ${open ? "rotate-180" : ""}`} />
      </button>
    </>
  );
}
