import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { navItems, profile } from "../../data/profile";

const socials = [
  { label: "GitHub", href: profile.links.github, icon: FiGithub },
  { label: "LinkedIn", href: profile.links.linkedin, icon: FiLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: FiMail },
];

export function Footer() {
  return (
    <footer className="border-t border-rule py-12">
      <div className="page-x flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="heading text-xl">{profile.name}</p>
          <p className="mt-1 text-muted">
            {profile.role}, {profile.location}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-1">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                className="icon-btn"
                aria-label={label}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <Icon size={19} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="page-x mt-10 text-sm text-muted">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}. Built with React, Vite and Tailwind CSS.
      </p>
    </footer>
  );
}
