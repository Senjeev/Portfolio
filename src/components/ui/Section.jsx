import { Reveal } from "../../motion/Reveal";
import { SplitText } from "../../motion/SplitText";

/**
 * Page section with a masked-word heading and a fade-up intro.
 * layout="split":   heading in a narrow left column (sticky on large screens).
 * layout="stacked": heading above, content at full width.
 */
export function Section({ id, title, intro, layout = "split", children }) {
  const stacked = layout === "stacked";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule py-[var(--section-y)]">
      <div className={`page-x grid gap-10 ${stacked ? "lg:gap-14" : "lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16"}`}>
        <header className={stacked ? "max-w-2xl" : "lg:sticky lg:top-24 lg:self-start"}>
          <SplitText as="h2" id={`${id}-title`} className="t-h2" text={title} by="word" />
          {intro && (
            <Reveal as="p" index={2} className="mt-4 max-w-sm text-muted">
              {intro}
            </Reveal>
          )}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
