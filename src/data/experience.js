// Source of truth: the resume. Text wrapped in **double asterisks** is
// rendered as emphasis. `tech` holds skill ids from data/skills.js, or plain
// labels for technologies that are not listed as resume skills.
export const experience = [
  {
    id: "foxsense",
    role: "Associate Software Developer (Full Stack)",
    company: "Foxsense Innovations",
    start: "Apr 2026",
    end: "Present",
    current: true,
    tech: ["nestjs", "react", "typescript", "mongodb", "aws", "chrome-extensions"],
    points: [
      "Developed features for a customer-facing **Chrome extension** with workflow recording and knowledge-base capabilities, including audio and video capture, PDF generation, file uploads with automatic retry handling (up to 3 retries) and folder-based access.",
      "Built a **credential vault** for website login management, with CSV import, folder organization and administrator-controlled sharing with 3 permission roles.",
      "Integrated **TOTP-based MFA** with extension-assisted credential autofill and login, and secured stored credentials with **AES-based encryption** using **AWS KMS**.",
      "Revamped the **admin dashboard** to surface urgent licensing and contracting renewals, pending and declined applications, actionable tasks and 90-day agency spending insights.",
      "Extended producer and carrier workflows with **carrier contracting** support, kept producer information during **offboarding** for easier re-onboarding, and enabled reuse of previously uploaded documents.",
    ],
  },
  {
    id: "adapt",
    role: "Software Engineer (including 6-month internship)",
    company: "Adapt.io",
    start: "Dec 2024",
    end: "Nov 2025",
    location: "Coimbatore",
    tech: ["python", "fastapi", "mongodb", "docker", "javascript", "chrome-extensions"],
    points: [
      "Engineered asynchronous **web crawlers** processing tens of thousands of domains per day to support enterprise data extraction.",
      "Created a **Chrome extension** to extract domains and LinkedIn URLs, with automation scripts for domain validation and MX record checks, improving contact email accuracy by **25%** and reducing email bounce rates.",
      "Containerized **FastAPI** microservices with **Docker** for repeatable, reliable deployment of data-processing workloads.",
      "Optimized the contact **refresh pipeline** with a duplicate-skip mechanism, reducing redundant database records by **over 10%** per refresh cycle.",
      "Refined backend **data verification and processing** logic, including employment-history updates, to keep client data consistent across systems.",
    ],
  },
  {
    id: "anvai",
    role: "Software Engineer Intern",
    company: "Anvai.ai",
    start: "Jun 2023",
    end: "Nov 2023",
    location: "Remote",
    tech: ["python", "grafana", "aws"],
    points: [
      "Implemented centralized **logging** across 5 product modules to improve observability and reduce debugging time.",
      "Deployed interactive **Grafana** dashboards for real-time performance tracking and log visualization.",
      "Delivered an **AWS** cost analysis dashboard to highlight resource usage and cost-saving opportunities.",
    ],
  },
];
