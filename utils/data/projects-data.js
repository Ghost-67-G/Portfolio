// `flow` drives the small system diagram on each case study. `via` labels the
// connector leading into a step, and `planned` draws the step dashed.
// `links` render under the stack line (live site first, then code), and `demo`
// lists shared logins for the live site (seeded accounts, safe to publish).
export const caseStudies = [
  {
    id: "inventory-platform",
    name: "Inventory management platform",
    kind: "Live",
    active: true,
    summary:
      "A multi-tenant inventory system for businesses that run several warehouses. Each organisation's data is isolated, stock changes show up in every open tab in real time, and slow work like CSV imports and alert checks runs in background queues.",
    flow: [
      { title: "React app", detail: "Live updates" },
      { title: "Express API", detail: "TypeScript", via: "REST/WS" },
      { title: "BullMQ workers", detail: "Alerts, imports, stats", via: "Redis" },
      { title: "MongoDB", detail: "Replica set" },
    ],
    caption: "Meilisearch handles product search. The whole stack runs as one Docker Compose app on self-hosted Coolify.",
    points: [
      "Load-tested in production with 1,000,000 products and about 2 million stock rows; the product list, dashboard and alerts stay under 50 ms of server time",
      "Stock movements and purchase-order receiving run in MongoDB transactions, so stock is never left half-updated",
      "Owner, manager, staff and viewer roles, an audit log of every change, and CSV import with live progress",
    ],
    stack: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB", "Redis", "BullMQ", "Meilisearch", "Socket.IO", "Coolify"],
    links: [
      { label: "Live site", href: "https://invm.codingstack.site" },
      { label: "Code", href: "https://github.com/Ghost-67-G/inventory-system" },
    ],
    demo: [
      { role: "Owner", email: "owner@apex.dev", password: "Password123" },
      { role: "Manager", email: "manager@apex.dev", password: "Password123" },
      { role: "Staff", email: "staff@apex.dev", password: "Password123" },
      { role: "Viewer", email: "viewer@apex.dev", password: "Password123" },
    ],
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
