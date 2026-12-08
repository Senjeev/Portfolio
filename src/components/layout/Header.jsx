import { useCallback, useRef, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { navItems, profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useScrolledPast } from "../../hooks/useScrolledPast";
import { useTheme } from "../../hooks/useTheme";
import { MobileMenu } from "./MobileMenu";
import { NavIndicator } from "./NavIndicator";

const sectionIds = navItems.map((item) => item.id);

export function Header() {
  const active = useActiveSection(sectionIds);
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolledPast("1px");
  const toggleRef = useRef(null);
  const listRef = useRef(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const isDark = theme === "dark";

  return (
    <header
      role="banner"
      data-scrolled={scrolled || menuOpen ? "true" : "false"}
      className="site-header fixed inset-x-0 top-0 z-40 border-b bg-paper/85 backdrop-blur-md"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="page-x flex h-[3.75rem] items-center justify-between gap-4 md:h-16">
        <a href="#top" className="t-h3 text-xl" onClick={closeMenu}>
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul ref={listRef} className="relative flex items-center gap-1">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className="nav-link relative inline-flex h-11 items-center px-3 text-[0.95rem] font-medium"
                >
                  {label}
                </a>
              </li>
            ))}
            <NavIndicator containerRef={listRef} active={active} />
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
            ref={toggleRef}
            type="button"
            className="icon-btn menu-toggle md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" className="menu-bars">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent" />

      <MobileMenu open={menuOpen} onClose={closeMenu} toggleRef={toggleRef} active={active} />
    </header>
  );
}
