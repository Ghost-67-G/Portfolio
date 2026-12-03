// Content for the Stowcell project page (/work/stowcell). Its homepage card in
// projects-data.js reuses the overview video and the owner login from here.
//
// Only the public demo shop's logins belong in `demo`: the app's other shops
// are internal test shops. Videos are the 720p copies; the 1080p files are too
// heavy to load from a web page.

const appUrl = "https://invm.codingstack.site";

export const stowcell = {
  path: "/work/stowcell",
  name: "Stowcell",
  headline: "Inventory and point-of-sale software for shops with several branches and a warehouse.",
  pitch:
    "A multi-tenant SaaS that runs a small retail or wholesale business end to end: stock across warehouses and branches, transfers between them, a POS with customer credit and cash shifts, purchase orders, and reports. It stays fast with a million products in one shop.",
  builtBy: { name: "CodingStack", href: "https://codingstack.site" },
  appUrl,
  loginUrl: `${appUrl}/login`,

  problem: [
    "Small businesses in Pakistan with a warehouse and a few shops (wholesalers, mobile and electronics, hardware, auto parts, garments) usually run on registers, Excel and WhatsApp. They can't see what each branch holds, stock goes missing between the godown and the shops, and credit customers (udhaar) are tracked in notebooks.",
    "Enterprise ERPs cost too much and take too long to set up. Stowcell gives them one system for stock, transfers, selling and credit, priced for a small shop and usable from the first day.",
  ],

  videos: {
    overview: {
      title: "Stowcell overview",
      label: "Overview",
      description:
        "A narrated walkthrough of Stowcell's main flow: the dashboard, a sale at the POS, stock by location, restocking a branch with a transfer, a stock count, purchase orders, sales and reports.",
      src: "/work/stowcell-overview-720p.mp4",
      poster: "/work/stowcell-overview-poster.jpg",
      seconds: 183,
      uploadDate: "2026-12-03",
    },
    tour: {
      title: "Stowcell full product tour",
      label: "Full tour",
      description:
        "A narrated tour of every page in Stowcell, in six parts: products, stock control, warehouses and transfers, purchasing, selling, and reports and settings.",
      src: "/work/stowcell-full-tour-720p.mp4",
      poster: "/work/stowcell-full-tour-poster.jpg",
      seconds: 757,
      uploadDate: "2026-12-03",
      // Start times were measured against the joined file, which is a few
      // seconds shorter than the six parts added together.
      chapters: [
        {
          title: "Products and catalogue",
          start: 0,
          covers: "Products, the product page and its quick buttons, categories, CSV import",
        },
        {
          title: "Stock control",
          start: 144.1,
          covers: "Stock history, recording movements, low-stock levels, alerts, quick update, reversing",
        },
        {
          title: "Warehouses, branches and transfers",
          start: 261.7,
          covers: "Warehouses and branches, adding a branch, transfers, delivery slips, shortages",
        },
        {
          title: "Suppliers and purchase orders",
          start: 369.1,
          covers: "Suppliers, linked products, creating, sending and receiving a purchase order",
        },
        {
          title: "Selling, customers and tills",
          start: 483.7,
          covers: "Customers and credit, the POS, payments, returns, cash-up, sales and shifts",
        },
        {
          title: "Reports, team and settings",
          start: 638.8,
          covers: "Every report, CSV export, audit log, team and roles, settings, custom fields",
        },
      ],
    },
  },

  features: [
    {
      title: "Selling (POS)",
      items: [
        "Fast till with barcode scanning (USB scanner), discounts with a cashier limit, and an 80mm printed receipt",
        "Customers with credit (udhaar): credit limits, a running statement, and payments taken at the till",
        "Returns and refunds, with damaged items kept out of stock",
        "Cash shifts with a blind cash count at close",
        "Sales history and reports with profit per day",
      ],
    },
    {
      title: "Stock across locations",
      items: [
        "Warehouses and branches, with a stock-by-location view of every product",
        "Two-step transfers: sending puts stock “in transit”, and receiving records any shortage or damage; printable delivery slip",
        "Separate low-stock levels for each branch, alerts, and a “restock this branch” button that fills in a transfer",
        "Quick stock update grid: count or add and remove many products at once, by scanning, pasting or CSV, with a history that can be reversed",
        "Full movement history and an audit log of every change",
      ],
    },
    {
      title: "Buying",
      items: ["Suppliers with linked products, and purchase orders that are created, sent, and received in full or in part"],
    },
    {
      title: "Reports",
      items: [
        "Stock valuation, value by location, movements, waste and adjustments, low stock, transfers, and sales, all exportable to CSV",
      ],
    },
    {
      title: "Running the business",
      items: [
        "Five roles: owner, manager, staff, cashier and viewer. Staff and cashiers can be limited to their own branches.",
        "Team invites by email, an onboarding wizard, and shop settings (currency, timezone, custom product fields)",
        "Real-time updates across open tabs, typo-tolerant search, and bulk CSV product import with live progress",
        "SaaS billing built in: free trial, Starter, Business and Pro plans with location and user limits, grace period, read-only and pause",
        "Platform admin page for managing every shop, plus Terms and Privacy pages",
      ],
    },
  ],

  stats: [
    { value: "1M", label: "products in the shop it's tested against, with 2 million stock records" },
    { value: "7 s → 5 ms", label: "stock search" },
    { value: "34 s → ~5 s", label: "value-by-location report, then cached" },
    { value: "300+", label: "backend tests, run in CI" },
  ],

  flow: [
    { title: "React app", detail: "Web + POS" },
    { title: "Express API", detail: "TypeScript", via: "REST/WS" },
    { title: "BullMQ workers", detail: "8 queues", via: "Redis" },
    { title: "MongoDB", detail: "Replica set" },
  ],
  flowCaption:
    "Meilisearch handles search. The stack runs as Docker Compose on a VPS, deployed with Coolify behind Traefik.",

  architecture: [
    {
      title: "Built for scale",
      text: "Every list and report pages through an index first, prices are copied onto stock records so value reports avoid joins, and search runs on Meilisearch.",
    },
    {
      title: "Correct stock under concurrency",
      text: "Every multi-line stock change (sale, return, transfer, quick update) goes through one service in a MongoDB transaction. Requests carry client IDs, so a retried request never doubles a sale.",
    },
    {
      title: "Multi-tenant, with two deployment modes",
      text: "A DEPLOYMENT_MODE flag runs the same codebase as a hosted SaaS or a single-tenant self-hosted stack. Tenant isolation is enforced in the data layer and in request middleware.",
    },
    {
      title: "Location-scoped access",
      text: "Staff and cashiers see and act only on their assigned locations, enforced on the server for every stock, transfer, alert and POS endpoint.",
    },
    {
      title: "Background work stays off the request path",
      text: "8 BullMQ queues handle alert checks, search sync, dashboard stats, CSV imports and email.",
    },
    {
      title: "Tested and checked",
      text: "300+ backend tests (Vitest with an in-memory MongoDB). CI on GitHub Actions runs a dependency audit, typecheck, lint, tests and builds. A security audit was completed and its findings fixed in November 2026.",
    },
  ],

  stack: [
    {
      name: "Frontend",
      items: [
        "React 19",
        "Vite",
        "TypeScript",
        "Tailwind CSS 4",
        "shadcn/ui",
        "TanStack Query, Table and Virtual",
        "React Router 7",
        "Zustand",
        "Socket.IO Client",
        "Recharts",
        "React Hook Form + Zod",
      ],
    },
    {
      name: "Backend",
      items: [
        "Node.js 24",
        "Express",
        "TypeScript",
        "Mongoose 8",
        "BullMQ",
        "Socket.IO",
        "Meilisearch",
        "JWT with refresh-token rotation",
        "Zod",
        "Resend (email)",
        "Helmet, rate limiting, input sanitising",
      ],
    },
    {
      name: "Data",
      items: ["MongoDB (replica set, multi-document transactions)", "Redis (queues, cache)", "Meilisearch (search)"],
    },
    {
      name: "Infra",
      items: [
        "Docker Compose on a VPS",
        "Coolify with Traefik (automatic Let's Encrypt TLS)",
        "Shared MongoDB replica set",
        "GitHub Actions CI",
      ],
    },
  ],

  demo: {
    shop: "Rehman Electronics",
    about:
      "A made-up mobile and electronics business in Lahore, with a main godown (warehouse) and three shops: Hall Road, Gulberg and Johar Town. It holds about 100 products in 11 categories, 4 suppliers, customers on credit, and 60 days of trading history: sales, returns, cash shifts, transfers, purchase orders, stock counts and low-stock alerts. All of it was made through the app's own services, so stock, ledgers and reports agree.",
    password: "Demo1234",
    logins: [
      { role: "Owner", email: "owner@rehman.example", shows: "Everything: dashboard, all reports, team, settings" },
      {
        role: "Manager",
        email: "manager@rehman.example",
        shows: "Day-to-day running: stock, transfers, purchase orders, reports",
      },
      {
        role: "Cashier",
        where: "Hall Road Shop",
        email: "cashier@rehman.example",
        shows: "The POS-only screen: selling, returns, customer payments, cash-up",
      },
      {
        role: "Staff",
        where: "Main Godown",
        email: "godown@rehman.example",
        shows: "Staff limited to one location: receiving, sending transfers",
      },
      { role: "Viewer", email: "accounts@rehman.example", shows: "Read-only access" },
    ],
    notes:
      "Every visitor shares this shop, so anyone can add or change stock and sales, and it gets rebuilt from a seed script. Password, team and settings changes are switched off. Please don't enter real information.",
  },

  links: [
    { label: "Live app", href: appUrl, text: "invm.codingstack.site" },
    { label: "Demo sign-in", href: `${appUrl}/login`, text: "invm.codingstack.site/login" },
    { label: "API health", href: "https://apiinvm.codingstack.site/health", text: "apiinvm.codingstack.site/health" },
  ],
};
