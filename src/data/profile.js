export const profile = {
  name: "Senjeev G",
  fullName: "Senjeev Ganesan",
  role: "Full stack developer",
  company: "Foxsense Innovations",
  location: "Avinashi, Tiruppur",
  experience: "1.5 years",
  email: "senjeevganesan77@gmail.com",
  phone: "+91 88707 05569",
  phoneHref: "tel:+918870705569",
  resume: "/Senjeev-G.pdf",
  siteUrl: "https://senjeev.vercel.app",
  links: {
    github: "https://github.com/Senjeev",
    linkedin: "https://www.linkedin.com/in/senjeev-g77/",
  },
  summary:
    "I build Chrome extensions, secure credential workflows, REST APIs and data pipelines with React, TypeScript, NestJS, Node.js and Python.",
  about: [
    "I'm a full stack developer from Avinashi, Tiruppur, with about a year and a half of professional experience. Most of my work sits where the browser meets the backend: Chrome extensions, the APIs behind them, and the data they move.",
    "At Foxsense Innovations I build features for a customer-facing extension and its admin side with NestJS, React and AWS. Before that, at Adapt.io, I wrote asynchronous Python crawlers and FastAPI services for enterprise data extraction.",
    "I started with HTML, CSS and PHP, building an e-Sevai clone, and grew into full stack work with the MERN stack. Today I also use Claude Code and the Model Context Protocol (MCP) for AI-assisted development.",
  ],
};

// The same story as `about`, as steps. Derived from that text only.
export const journey = [
  { title: "Where it started", text: "HTML, CSS and PHP, building an e-Sevai clone." },
  { title: "Full stack", text: "Grew into full stack work with the MERN stack." },
  { title: "Adapt.io", text: "Asynchronous Python crawlers and FastAPI services for enterprise data extraction." },
  {
    title: "Foxsense Innovations",
    text: "Features for a customer-facing extension and its admin side with NestJS, React and AWS, with Claude Code and the Model Context Protocol (MCP) for AI-assisted development.",
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
