// Descriptions come from the resume and each repository's README and
// package.json. `tech` uses skill ids from data/skills.js where one exists.
export const featuredProject = {
  id: "pair-programmer",
  name: "Real-time pair programming",
  date: "Nov 2025",
  rebuilt: "Dec 2026",
  summary:
    "A collaborative code editor where several people join a room, edit the same code at once and see each other's changes instantly.",
  problem:
    "Pairing over a screen share means one person types while the other watches. Rooms let everyone edit together, with presence and typing indicators so it's clear who is doing what.",
  contribution: [
    "Built a real-time **collaborative editor** on FastAPI and WebSockets where several people can type at once without losing a letter, using **CRDTs (Yjs)** to merge their edits.",
    "Added **per-person undo**, automatic reconnection and coloured lines that show who changed what, with code saved to **PostgreSQL** every 5 seconds.",
    "Designed a **React (TypeScript)** interface with secret invite links, light and dark themes and a phone layout, backed by over 200 automated tests.",
  ],
  tech: ["fastapi", "react", "typescript", "redux", "websockets", "Yjs (CRDT)", "postgresql"],
  repo: "https://github.com/Senjeev/pair-programmer",
  demo: "https://pair-programmer-lake.vercel.app/",
  demoNote: "The server sleeps when nobody uses it, so the first room can take up to 30 seconds.",
  image: {
    name: "pair-room",
    widths: [800, 1200, 1600],
    width: 1040,
    height: 560,
    alt: "A room with Python code and three people. A line changed by Arjun is lit up in orange, with that name next to it.",
  },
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
