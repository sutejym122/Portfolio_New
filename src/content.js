import tracepilotImg from "./assets/projects/tracepilot.webp";
import jaanchImg from "./assets/projects/jaanch.webp";
import openloopImg from "./assets/projects/openloop.webp";
import mirrorImg from "./assets/projects/mirror.webp";
import fitforgeImg from "./assets/projects/fitforge.webp";
import mapsImg from "./assets/projects/maps.webp";

// All site copy lives here. Source of truth: the December 2026 full-stack
// resume (public/Sutej_Yadavanahalli_Manjunath_Resume.pdf). Keep every
// title, date and number in sync with it, and only add numbers that can be
// traced to a real measurement.

export const person = {
  name: "Sutej Yadavanahalli Manjunath",
  shortName: "Sutej",
  title: "Software Engineer, Backend and Full Stack",
  location: "Bengaluru, India",
};

export const contact = {
  email: "ymsutej122@gmail.com",
  github: "https://github.com/sutejym122",
  linkedin: "https://www.linkedin.com/in/sutej-ym/",
  resume: "/Sutej_Yadavanahalli_Manjunath_Resume.pdf",
};

// Short facts beside the hero introduction.
export const heroFacts = [
  { label: "Currently", value: "Software Engineer, Full Stack at Kwality Transport Owners Club" },
  { label: "Focus", value: "APIs, data pipelines and LLM-backed products" },
  { label: "Core stack", value: "Python, TypeScript, Go, PostgreSQL" },
  { label: "Based in", value: "Bengaluru, India. Open to remote and relocation" },
];

// Shown in the contact section so recruiters can qualify quickly.
export const atAGlance = [
  { label: "Looking for", value: "Backend, full-stack and product engineering roles" },
  { label: "Currently", value: "Software Engineer, Full Stack at Kwality Transport Owners Club" },
  { label: "Core stack", value: "Python, FastAPI, TypeScript, Node.js, React, Go, PostgreSQL" },
  { label: "Location", value: "Bengaluru, India. Open to remote and relocation" },
];

export const roles = [
  {
    org: "Kwality Transport Owners Club",
    location: "Remote",
    stints: [{ title: "Software Engineer, Full Stack", when: "Jul 2025 – Present" }],
    stats: [
      { stat: "42%", label: "less data preprocessing time" },
      { stat: "55%", label: "less manual reporting effort" },
    ],
    points: [
      "Replaced manual spreadsheet consolidation of fleet fuel records with Python, Pandas and PostgreSQL pipelines that catch duplicates, missing odometer readings and inconsistent entries, cutting preprocessing time by 42%.",
      "Built FastAPI batch jobs that write results to PostgreSQL and flag vehicles with abnormal fuel consumption for follow-up, cutting manual reporting effort by 55%.",
      "Built and deployed the company's Next.js website for TrueFleet, its upcoming platform for fleet owners, on Vercel with enquiry forms delivered through the Resend API.",
    ],
    link: { label: "TrueFleet site", href: "https://true-fleet.vercel.app" },
  },
  {
    org: "Find Me",
    location: "Charlotte, NC (Remote)",
    stints: [{ title: "Full Stack Developer Intern", when: "Nov 2024 – Jan 2025" }],
    stats: [{ stat: "40%", label: "fewer redundant search requests" }],
    points: [
      "Designed the PostgreSQL and MongoDB schemas behind store and product search, covering stores, products and in-store aisle locations.",
      "Built Flask REST and GraphQL APIs over a Typesense product index, including the /search and /documents routes, with Redis caching frequently requested lookups.",
      "Built the React search front end with 200 to 250 ms input debouncing, cutting redundant search requests by 40%.",
      "Contributed to OpenTelemetry, Promtail and Grafana Loki logging so search failures could be traced across services.",
    ],
    link: { label: "fyndme.net", href: "https://fyndme.net" },
  },
  {
    org: "Cognizant Technology Solutions",
    location: "Bengaluru, India",
    stints: [
      { title: "Programmer Analyst Trainee", when: "Dec 2022 – Jun 2023" },
      { title: "Intern", when: "Apr 2022 – Aug 2022" },
    ],
    stats: [{ stat: "70%", label: "less VM provisioning effort" }],
    points: [
      "Traced JD Edwards ERP production defects for enterprise clients through logs, SQL queries and data flows to the root cause, then fixed and validated the broken business workflow.",
      "Wrote Terraform scripts that automated 70% of VM provisioning effort for client Cengage.",
      "Automated repetitive account validation checks with PowerShell.",
    ],
  },
];

export const projects = [
  {
    name: "Jaanch",
    kind: "Financial claim verification engine",
    summary:
      "Scam messages often cite fake SEBI registrations or RBI approvals. Jaanch pulls the claims and entities out of a message, works out which regulated entity a name really refers to, checks the SEBI and RBI registries, and returns an evidence-backed report. Every finding is confirmed, contradicted, unresolved or source unavailable. It never calls a claim safe.",
    highlights: [
      "Built the same task twice, as a deterministic workflow and as an MCP agent with schema-validated tool calls, then benchmarked both on 200 labelled claims. The deterministic path won on accuracy, latency, token use and false entity matches.",
      "Each registry sits behind its own adapter with retries and a circuit breaker, so one unavailable source marks its findings as unavailable instead of failing the whole check.",
      "Redis caching holds cached p95 latency under 500 ms at 50 concurrent users. Containerized for AWS ECS Fargate.",
    ],
    metrics: [
      { stat: "93%", label: "accuracy" },
      { stat: "67%", label: "lower p95 latency" },
      { stat: "85%", label: "fewer LLM tokens" },
      { stat: "89%", label: "line coverage, 180 tests" },
    ],
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "pgvector", "Redis", "MCP", "Docker", "AWS ECS Fargate"],
    links: { private: true },
    image: jaanchImg,
    alt: "Jaanch evidence report for a suspicious investment message: the extracted claims and entity on the left, and findings on the right marking the SEBI registration and guaranteed returns claims as contradicted and the RBI approval claim as source unavailable.",
    caption: "Product mockup of an evidence report, based on Jaanch's verification flow. The repository is private.",
  },
  {
    name: "TracePilot",
    kind: "Release tracking and incident platform",
    summary:
      "When a service degrades, the first question is what changed. TracePilot links services, deployments, health checks and incidents, so a failing check traces back to the release that caused it and the team can see whether rolling back is safe.",
    highlights: [
      "FastAPI REST APIs for services, deployments, health checks and incidents, with JWT auth, per-user data isolation and schema changes managed through Alembic migrations.",
      "A scheduled health checker marks each service healthy, degraded or down, and a rollback-readiness score ties incidents to the releases behind them.",
      "React and TypeScript dashboard, Docker for local runs, and unit and API tests at 94% backend coverage.",
    ],
    metrics: [{ stat: "94%", label: "backend test coverage" }],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "APScheduler", "Pytest", "React", "TypeScript", "Docker"],
    links: {
      demo: "https://trace-pilot-two.vercel.app",
      source: "https://github.com/sutejym122/TracePilot",
    },
    image: tracepilotImg,
    alt: "TracePilot dashboard with service health, releases and incidents, and a release readiness page scoring a release 100 out of 100 across five checks.",
    caption: "Dashboard and release readiness, from the project's own screenshots.",
  },
  {
    name: "OpenLoop",
    kind: "Follow-through tracker for Gmail",
    summary:
      "Refunds, replies and deadlines get buried in email. OpenLoop connects to Gmail through Google OAuth, uses an LLM to find the things still waiting on someone, and tracks each one until it is closed.",
    highlights: [
      "Modular Go backend on PostgreSQL with incremental Gmail sync, so each run only processes mail it has not seen.",
      "LLM extraction through Claude or OpenAI merges related emails into one item and handles timezone-aware deadlines.",
      "Nothing is tracked or sent on its own. Extracted items and follow-ups wait for the user's approval in a React and TypeScript dashboard.",
    ],
    metrics: [],
    stack: ["Go", "PostgreSQL", "React", "TypeScript", "TanStack Query", "Google OAuth", "Claude API", "OpenAI API"],
    links: { source: "https://github.com/sutejym122/openloop" },
    image: openloopImg,
    alt: "OpenLoop Today view listing items that need attention, such as a bill due tomorrow and a subscription renewal, and items it is waiting on, such as a refund.",
    caption: "The Today view, running on the app's built-in sample data.",
  },
  {
    name: "Mirror",
    kind: "Regression testing for LLM prompts",
    summary:
      "A prompt tweak can pass review and quietly break extraction weeks later. Mirror treats prompts like code, with YAML test suites, scored responses and a pass or fail against a saved baseline that can block a pull request.",
    highlights: [
      "Structural, field-accuracy and similarity scorers combine into a weighted score for every case.",
      "The gate fails on a score floor, an aggregate regression, or any previously passing case that now fails, with baselines scoped to suite and prompt version.",
      "Python CLI with run history in SQLite and a GitHub Actions workflow that blocks the pull request on regression.",
    ],
    metrics: [{ stat: "90%", label: "test coverage, 85 tests" }],
    stack: ["Python", "SQLite", "SQLAlchemy", "YAML", "Pytest", "GitHub Actions"],
    links: { source: "https://github.com/sutejym122/mirror" },
    image: mirrorImg,
    alt: "Terminal output of mirror run: 34 cases passed, 4 regressed, score fell from 1.000 to 0.927, the gate failed and the process exited with code 1.",
    caption: "Real output from the repository's reproducible mock-provider demo.",
  },
];

// Smaller cards under the featured projects.
export const moreProjects = [
  {
    name: "OPRA MAPS",
    kind: "Research project, Binghamton University",
    summary:
      "Built the MAPS feature for OPRA, an open-source Django platform for preference reporting, voting and allocation. A PostGIS-backed Django REST Framework API serves district, election and map-layer data, including an importer for real New Jersey congressional district geometries, and a React and Leaflet map shows candidate-colored districts with per-district vote statistics.",
    stack: ["Django REST Framework", "PostGIS", "PostgreSQL", "React", "Leaflet"],
    links: {},
    image: mapsImg,
    alt: "OPRA mock election map of New Jersey with congressional districts colored by the leading candidate, school markers, and a President Voting Results panel for District 07.",
    caption: "The map view with real New Jersey district boundaries and sample mock-election results.",
  },
  {
    name: "FitForge",
    kind: "iOS app with a FastAPI backend",
    summary:
      "Native SwiftUI app for training and nutrition. A FastAPI service keeps the OpenAI key on the server and generates structured 7-day meal plans against each user's calorie and macro targets. HealthKit supplies activity data and WidgetKit puts streaks on the home screen.",
    stack: ["SwiftUI", "HealthKit", "WidgetKit", "Python", "FastAPI", "OpenAI API"],
    links: { source: "https://github.com/sutejym122/FitForge-iOS" },
    image: fitforgeImg,
    alt: "FitForge Meal Plan screen with a 7-day plan and meal check-offs, beside the FastAPI request and response contract for generating a plan.",
    caption: "Meal Plan screen recreated from the SwiftUI source with example meals, beside the API contract.",
  },
];

// Core stack shown with monochrome icons; the rest grouped by area.
export const coreSkills = ["Python", "TypeScript", "Go", "FastAPI", "Node.js", "React", "PostgreSQL", "Docker"];

export const skillGroups = [
  { group: "Backend", items: ["Flask", "Django REST Framework", "Express", "REST", "GraphQL", "JWT", "OAuth 2.0"] },
  { group: "Frontend and mobile", items: ["JavaScript", "Next.js", "TanStack Query", "Vite", "Leaflet", "Swift", "SwiftUI"] },
  { group: "Data", items: ["SQL", "PostGIS", "pgvector", "MongoDB", "Redis", "SQLite", "Typesense", "Alembic"] },
  { group: "Cloud and infrastructure", items: ["AWS ECS Fargate", "S3", "CloudWatch", "Kubernetes", "Terraform", "Vercel"] },
  { group: "AI engineering", items: ["OpenAI API", "Claude API", "MCP", "RAG"] },
  { group: "Testing and CI", items: ["Pytest", "GitHub Actions", "Code review"] },
  { group: "Observability", items: ["OpenTelemetry", "Grafana Loki", "Promtail"] },
];

export const education = [
  {
    school: "State University of New York at Binghamton",
    degree: "Master of Science in Computer Science",
    when: "Aug 2023 – May 2025",
  },
  {
    school: "Visvesvaraya Technological University",
    degree: "Bachelor of Engineering in Computer Science",
    when: "Aug 2018 – Jun 2022",
  },
];
