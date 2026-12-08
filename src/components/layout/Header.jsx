import { useEffect, useRef, useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { navItems, profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useTheme } from "../../hooks/useTheme";

const sectionIds = navItems.map((item) => item.id);

export function Header() {
  const active = useActiveSection(sectionIds);
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    menuRef.current?.querySelector("a")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const isDark = theme === "dark";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b bg-paper/85 backdrop-blur-md transition-colors ${
        scrolled || menuOpen ? "border-rule" : "border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="page-x flex h-16 items-center justify-between gap-4">
        <a href="#top" className="heading text-xl" onClick={() => setMenuOpen(false)}>
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map(({ id, label }) => {
              const current = active === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={current ? "location" : undefined}
                    className={`relative inline-flex h-11 items-center px-3 text-[0.95rem] transition-colors ${
                      current ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-2 h-0.5 origin-left rounded-full bg-accent transition-transform duration-300 ${
                        current ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggle}
            className="icon-btn theme-toggle"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Light theme" : "Dark theme"}
          >
            <FiMoon size={19} className="icon-moon" aria-hidden="true" />
            <FiSun size={19} className="icon-sun" aria-hidden="true" />
          </button>
          <a href={profile.resume} download className="btn-quiet ml-1 hidden min-h-[2.5rem] px-4 lg:inline-flex">
            Resume
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="icon-btn md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent" />

      {menuOpen && (
        <nav id="mobile-menu" ref={menuRef} aria-label="Sections" className="border-t border-rule md:hidden">
          <ul className="page-x flex flex-col py-3">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === id ? "location" : undefined}
                  className={`heading flex min-h-[3.25rem] items-center text-[1.75rem] ${
                    active === id ? "text-accent" : "text-ink"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="mt-3 border-t border-rule pt-4">
              <a href={profile.resume} download className="btn-primary w-full">
                Download resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
