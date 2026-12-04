// Descriptions come from the resume and each repository's README and
// package.json. `tech` uses skill ids from data/skills.js where one exists.
export const featuredProject = {
  id: "pair-programmer",
  name: "Real-time pair programming",
  date: "Nov 2025",
  summary:
    "A collaborative code editor where several people join a room, edit the same code at once and see each other's changes instantly.",
  problem:
    "Pairing over a screen share means one person types while the other watches. Rooms let everyone edit together, with presence and typing indicators so it's clear who is doing what.",
  contribution: [
    "Built a low-latency **collaborative editor** on FastAPI and WebSockets, with instant code synchronization and live typing indicators for concurrent users.",
    "Implemented **Last Write Wins** conflict resolution, keeping room state in memory and saving code to **PostgreSQL** when users disconnect.",
    "Designed a type-safe **React (TypeScript)** UI with dynamic room creation, regex-based autocomplete and real-time active user tracking.",
  ],
  tech: ["fastapi", "react", "typescript", "redux", "websockets", "postgresql"],
  repo: "https://github.com/Senjeev/pair-programmer",
  demo: "https://pair-programmer-lake.vercel.app/",
};

export const projects = [
  {
    id: "pingup",
    name: "PingUp",
    kind: "Real-time chat app",
    summary:
      "A chat application with live messaging, online and offline presence, typing indicators and image sharing.",
    problem:
      "A chat app only feels real-time if messages, presence and typing updates arrive without a refresh, and it still needs secure accounts and media handling.",
    contribution: [
      "Built real-time messaging, presence and typing indicators with **Socket.io** on a Node.js and Express backend.",
      "Added **JWT authentication**, request protection with Arcjet, image uploads through Cloudinary and welcome emails through Resend.",
      "Built the client in **React** with Zustand for state and Tailwind CSS for styling, backed by MongoDB.",
    ],
    tech: ["react", "nodejs", "express", "Socket.io", "mongodb", "Zustand", "tailwind", "Cloudinary"],
    repo: "https://github.com/Senjeev/PingUp---MERN",
  },
  {
    id: "postrest",
    name: "PostRest",
    kind: "Social platform",
    summary:
      "A social media platform where people create posts, add friends and interact through likes and comments.",
    problem:
      "A small social network needs posts, a friend graph and engagement that stays in sync for every user.",
    contribution: [
      "Built a responsive interface with **React** and **Material UI**, with global state in Redux Toolkit.",
      "Built the REST API with **Node.js, Express and MongoDB**, with JWT-based authentication.",
    ],
    tech: ["react", "material-ui", "redux", "nodejs", "express", "mongodb"],
    repo: "https://github.com/Senjeev/POST_REST-MERN",
  },
  {
    id: "expense-tracker",
    name: "Expense Tracker",
    kind: "Personal finance tool",
    summary:
      "A full stack app for tracking income and expenses, with charts of spending over time and a transaction history.",
    problem:
      "Spending is hard to reason about as a list of transactions; charts make patterns visible.",
    contribution: [
      "Built the dashboard in **React** with Chart.js charts and styled-components.",
      "Built the API with **Express and MongoDB** for storing income and expense records.",
    ],
    tech: ["react", "Chart.js", "express", "mongodb"],
    repo: "https://github.com/Senjeev/Expense_Tracker",
  },
  {
    id: "imdb-clone",
    name: "IMDb clone",
    kind: "Movie browser",
    summary:
      "A movie browser built on the TMDB API, with search, ratings and a personal watchlist.",
    problem:
      "Browsing and keeping track of films to watch, using live data from TMDB.",
    contribution: [
      "Built the interface in **React** and Tailwind CSS, fetching movie data from the TMDB API.",
      "Added search and a watchlist for saving movies to watch later.",
    ],
    tech: ["react", "tailwind", "TMDB API"],
    repo: "https://github.com/Senjeev/clone-IMDB",
  },
];
