import { stowcell } from "./stowcell";

// `flow` drives the small system diagram on each case study; a study with a
// `video` shows that instead. In `flow`, `via` labels the connector leading into
// a step, and `planned` draws the step dashed.
// `links` render under the stack line (live site first, then code; paths that
// start with "/" are pages on this site), and `demo` lists shared logins for the
// live site (seeded accounts, safe to publish). `demoNote` replaces the default
// line under the logins.
export const caseStudies = [
  {
    id: "stowcell",
    name: stowcell.name,
    kind: "Live",
    active: true,
    summary:
      "Inventory and point-of-sale software for shops with several branches and a warehouse. A multi-tenant SaaS that runs a small retail or wholesale business end to end: stock across locations, transfers between them, a POS with customer credit and cash shifts, purchase orders and reports.",
    video: stowcell.videos.overview,
    points: [
      "Tested against a shop with about 1 million products and 2 million stock records: stock search went from about 7 seconds to 5 ms, and the value-by-location report from 34 seconds to about 5",
      "Every multi-line stock change (sale, return, transfer, quick update) runs in one MongoDB transaction, and requests carry client IDs, so a retry never doubles a sale",
      "Five roles, with staff and cashiers limited to their own branches on the server, and 300+ backend tests in CI",
    ],
    stack: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB", "Redis", "BullMQ", "Meilisearch", "Socket.IO", "Docker"],
    links: [
      { label: "Live demo", href: stowcell.loginUrl },
      { label: "Project page and full tour", href: stowcell.path },
    ],
    demo: [{ role: "Owner", email: stowcell.demo.logins[0].email, password: stowcell.demo.password }],
    demoNote: "A shared demo shop. Logins for the other four roles are on the project page.",
  },
  {
    id: "restaurant-management",
    name: "Restaurant management system",
    kind: "Live",
    active: true,
    summary:
      "A POS and back office for restaurants. Cashiers take dine-in, takeaway and delivery orders, the kitchen works from its own screen, and each dish's recipe takes its ingredients out of stock once it's ready.",
    flow: [
      { title: "POS", detail: "Cashier" },
      { title: "Kitchen screen", detail: "Prepares orders", via: "Order" },
      { title: "Stock", detail: "Recipe deduction", via: "Ready" },
      { title: "Invoice", detail: "Order snapshot", via: "Paid" },
    ],
    points: [
      "Event-driven order flow: each status change fires an event, and handlers deduct ingredients, write the stock ledger and create the invoice",
      "Ingredient stock with low-stock alerts, waste tracking (expired, burnt, spoiled) and a full movement ledger",
      "Orders keep price and tax snapshots, so past invoices don't change when the menu or tax rate does",
      "Also packaged as an offline Electron desktop app that runs the same backend against a local MongoDB",
    ],
    stack: ["React 19", "Vite", "Zustand", "React Query", "Node.js", "Express", "MongoDB", "Electron", "Coolify"],
    links: [
      { label: "Live site", href: "https://restaurant.codingstack.site" },
      { label: "Frontend code", href: "https://github.com/Ghost-67-G/restaurant-MS-frontend/tree/restaurant" },
      { label: "Backend code", href: "https://github.com/Ghost-67-G/restaurant-MS-backend/tree/restaurant" },
      { label: "Desktop app", href: "https://github.com/Ghost-67-G/rms-desktop" },
    ],
    demo: [
      { role: "Owner", email: "owner@rms.local", password: "Owner123" },
      { role: "Cashier", email: "cashier@rms.local", password: "Cashier123" },
      { role: "Kitchen", email: "kitchen@rms.local", password: "Kitchen123" },
    ],
  },
  {
    id: "ai-assistant",
    name: "AI assistant and document processing",
    kind: "At Genius Mind Zone",
    summary:
      "An AI assistant and a document-processing workflow. Mastra runs the agent and its workflow steps, OpenAI handles the language work through tool calling, and MongoDB stores the data.",
    flow: [
      { title: "Documents", detail: "Input" },
      { title: "Mastra workflow", detail: "Agent + steps" },
      { title: "OpenAI", detail: "Tool calling" },
      { title: "MongoDB", detail: "Storage" },
    ],
    stack: ["Mastra AI", "OpenAI", "MongoDB", "Node.js"],
  },
  {
    id: "lead-scoring",
    name: "Lead scoring pipeline",
    kind: "Automation",
    summary:
      "An n8n pipeline that finds businesses with Google Places, audits their websites with PageSpeed Insights, and scores each one as a sales opportunity. The ranked list comes out as a CSV.",
    flow: [
      { title: "Google Places", detail: "Find businesses" },
      { title: "PageSpeed", detail: "Audit each site" },
      { title: "Scoring", detail: "Rank by opportunity" },
      { title: "CSV", detail: "Export" },
    ],
    caption: "Runs in n8n, self-hosted on Dokploy with PostgreSQL.",
    stack: ["n8n", "Google Places API", "PageSpeed Insights API", "PostgreSQL", "Dokploy"],
  },
  {
    id: "equities-alerts",
    name: "US equities alert platform",
    kind: "Pre-sales scoping",
    summary:
      "Scope and architecture for a mobile-first platform that sends alerts on US stocks, done before the build. I broke the product into its moving parts and planned how they fit together.",
    flow: [
      { title: "Ingestion", detail: "Market data" },
      { title: "AI classification", detail: "Classify events" },
      { title: "Entitlements", detail: "Who gets what" },
      { title: "Mobile app", detail: "Alerts" },
    ],
    caption: "An admin console sits alongside the pipeline.",
    stack: ["Architecture", "Estimation", "Technical diagrams"],
  },
];

// Marketing sites for made-up local businesses, built to show trade owners what
// a fast site looks like. Keep saying they're fictional: the names, reviews and
// phone numbers on them are placeholders, not clients.
export const demoSites = [
  {
    id: "desert-air",
    name: "Desert Air",
    business: "Fictional HVAC and plumbing company, Phoenix",
    image: "/work/desert-air-hvac.jpg",
    summary:
      "Five pages for a home-service company: emergency banner, services, service areas by ZIP code, reviews, FAQ and a quote form. Every page is prerendered to static HTML, and only the mobile menu and the quote form load React.",
    score: "Lighthouse 100 for accessibility, best practices and SEO; performance 100 on a production build",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Coolify"],
    links: [
      { label: "Live site", href: "https://desertairphx.codingstack.site" },
      { label: "Code", href: "https://github.com/Ghost-67-G/desert-air-hvac" },
    ],
  },
  {
    id: "summit-roofing",
    name: "Summit Roofing Co.",
    business: "Fictional roofing contractor, Charlotte",
    image: "/work/summit-roofing.jpg",
    summary:
      "Six pages for a roofing contractor, with a free-inspection form, a monthly payment estimator and a filterable project gallery. The mobile menu is a native popover with no JavaScript, and each interactive part loads only when it's needed.",
    score: "Lighthouse 100 for accessibility, best practices and SEO; performance 99–100 on a production build",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Coolify"],
    links: [
      { label: "Live site", href: "https://summitroofingclt.codingstack.site" },
      { label: "Code", href: "https://github.com/Ghost-67-G/summit-roofing" },
    ],
  },
];

export const openSource = [
  {
    name: "React Boilerplate",
    description: "Starting point for React apps with Clerk auth, Redux Toolkit, Tailwind and Flowbite.",
    code: "https://github.com/Ghost-67-G/React-Boilerplate",
  },
  {
    name: "Node Express Boilerplate",
    description:
      "Express API starter with branches for MongoDB + Firebase and PostgreSQL + Prisma, set up with Docker, Passport and Joi.",
    code: "https://github.com/Ghost-67-G/node-express-boilerplate",
  },
  {
    name: "Firebase Chat",
    description: "Real-time chat with React, Tailwind and Firebase auth and database.",
    code: "https://github.com/Ghost-67-G/firebase-chat",
  },
  {
    name: "Password Generator",
    description: "A small React app for generating strong passwords.",
    code: "https://github.com/Ghost-67-G/Password-Generater",
    demo: "https://pas-gen.netlify.app/",
  },
];
