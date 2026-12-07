/**
 * Page section: heading in a narrow left column (sticky on large screens),
 * content on the right. Keeps every section on the same grid.
 */
export function Section({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule py-20 sm:py-24 lg:py-28">
      <div className="page-x grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <h2 id={`${id}-title`} className="heading heading-reveal text-[2.25rem] sm:text-[2.75rem]">
            {title}
          </h2>
          {intro && <p className="rise-in mt-3 max-w-sm text-[0.975rem] text-muted" style={{ "--i": 1 }}>{intro}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
