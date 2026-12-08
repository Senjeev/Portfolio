// Source of truth: the "Technical Skills" section of the resume.
// Experience and project entries reference skills by id, so the skills
// section can show where each one has been used.
export const skillGroups = [
  {
    title: "Languages",
    skills: [
      { id: "javascript", name: "JavaScript" },
      { id: "typescript", name: "TypeScript" },
      { id: "python", name: "Python" },
      { id: "java", name: "Java" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { id: "react", name: "React" },
      { id: "redux", name: "Redux" },
      { id: "html-css", name: "HTML & CSS" },
      { id: "material-ui", name: "Material UI" },
      { id: "tailwind", name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { id: "nodejs", name: "Node.js" },
      { id: "nestjs", name: "NestJS" },
      { id: "express", name: "Express.js" },
      { id: "fastapi", name: "FastAPI" },
      { id: "rest", name: "REST APIs" },
      { id: "websockets", name: "WebSockets" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { id: "mongodb", name: "MongoDB" },
      { id: "postgresql", name: "PostgreSQL" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { id: "aws", name: "AWS (KMS)" },
      { id: "docker", name: "Docker" },
      { id: "grafana", name: "Grafana" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { id: "git", name: "Git" },
      { id: "postman", name: "Postman" },
      { id: "chrome-extensions", name: "Chrome extensions" },
      { id: "claude-code", name: "Claude Code" },
      { id: "mcp", name: "Model Context Protocol (MCP)" },
    ],
  },
];
