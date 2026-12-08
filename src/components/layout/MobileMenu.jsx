import { useEffect, useRef } from "react";
import { navItems, profile } from "../../data/profile";

const OUTSIDE = ["main", "footer", ".back-to-top"];

/**
 * Full-height mobile navigation sheet. Always mounted so it can animate out;
 * `inert` keeps it out of the tab order and the accessibility tree while closed.
 * While open: the rest of the page is inert, the page does not scroll, Tab wraps
 * from the last link back to the toggle, Escape closes and returns focus.
 */
export function MobileMenu({ open, onClose, toggleRef, active }) {
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const menu = menuRef.current;
    const outside = OUTSIDE.flatMap((selector) => [...document.querySelectorAll(selector)]);
    outside.forEach((element) => {
      element.inert = true;
    });
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    menu.querySelector("a")?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = [...menu.querySelectorAll("a[href]")];
      const last = items.at(-1);
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        toggleRef.current?.focus();
      } else if (event.shiftKey && document.activeElement === toggleRef.current) {
        event.preventDefault();
        last?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && onClose();
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      root.style.overflow = previousOverflow;
      outside.forEach((element) => {
        element.inert = false;
      });
    };
  }, [open, onClose, toggleRef]);

  return (
    <nav
      id="mobile-menu"
      ref={menuRef}
      aria-label="Sections menu"
      data-state={open ? "open" : "closed"}
      aria-hidden={open ? undefined : "true"}
      {...(open ? {} : { inert: "" })}
      className="mobile-menu md:hidden"
    >
      <ul className="page-x flex flex-col py-4">
        {navItems.map(({ id, label }, i) => (
          <li key={id} className="menu-item" style={{ "--i": i }}>
            <a
              href={`#${id}`}
              onClick={() => onClose()}
              aria-current={active === id ? "location" : undefined}
              className={`t-h2 flex min-h-[3.5rem] items-center text-[2rem] ${active === id ? "text-accent" : "text-ink"}`}
            >
              {label}
            </a>
          </li>
        ))}
        <li className="menu-item mt-4 border-t border-rule pt-5" style={{ "--i": navItems.length }}>
          <a href={profile.resume} download className="btn-primary w-full" onClick={() => onClose()}>
            Download resume
          </a>
        </li>
      </ul>
    </nav>
  );
}
