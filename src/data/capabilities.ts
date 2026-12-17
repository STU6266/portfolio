import type { CollectionEntry } from "astro:content";

type CapabilityContext =
  | "Project experience"
  | "Familiarity"
  | "Coursework"
  | "Current learning"
  | "Planned project work";

interface Capability {
  title: string;
  detail: string;
  context: CapabilityContext;
  projectIds?: readonly CollectionEntry<"projects">["id"][];
  portfolioEvidence?: boolean;
  onResume?: boolean;
}

interface CapabilityGroup {
  title: string;
  items: readonly Capability[];
}

export const capabilities: readonly CapabilityGroup[] = [
  {
    title: "University studies",
    items: [
      {
        title: "Python, C# and SQL",
        detail:
          "At BYU–Idaho I studied programming and relational databases. In a team project, I worked on sign-in and access to each user’s reading data with ASP.NET Core and SQLite.",
        context: "Coursework",
        onResume: true,
      },
    ],
  },
  {
    title: "Web development",
    items: [
      {
        title: "JavaScript, HTML and CSS",
        detail:
          "In Speed Dungeon I worked with timers and browser events. Filament Finder uses JavaScript to filter a catalog stored as JSON.",
        context: "Project experience",
        projectIds: ["speed-dungeon", "filament-finder"],
        onResume: true,
      },
    ],
  },
  {
    title: "Application Development",
    items: [
      {
        title: "TypeScript and React",
        detail:
          "Reusable dice groups, local roll history and validated JSON backups.",
        context: "Project experience",
        projectIds: ["unrealdice"],
        onResume: true,
      },
      {
        title: "Browser application logic",
        detail:
          "Browser-local history and storage, game state, timers, and keyboard and touch controls.",
        context: "Project experience",
        projectIds: ["unrealdice", "speed-dungeon"],
      },
    ],
  },
  {
    title: "Backend development",
    items: [
      {
        title: "MongoDB and Swagger/OpenAPI",
        detail:
          "I encountered MongoDB in Handcrafted Haven, where I helped integrate the team’s work. I used Swagger to explore the endpoints of the Board Game Intelligence API.",
        context: "Familiarity",
        projectIds: ["handcrafted-haven"],
      },
      {
        title: "Kotlin and Spring Boot",
        detail:
          "I’m learning how a REST endpoint handles requests, checks input and returns errors. I’m also practising database access with PostgreSQL, JDBC and Flyway in a Docker environment.",
        context: "Current learning",
        projectIds: ["ai-workflow-manager"],
        onResume: true,
      },
      {
        title: "Local AI orchestration",
        detail:
          "I plan to pass one task at a time to a local coding model and check the result before continuing.",
        context: "Planned project work",
        projectIds: ["ai-workflow-manager"],
      },
    ],
  },
  {
    title: "Testing & Reliability",
    items: [
      {
        title: "Unit, browser and accessibility testing",
        detail:
          "Vitest, Playwright and axe checks for the portfolio, plus targeted unit tests in unrealDice.",
        context: "Project experience",
        projectIds: ["unrealdice"],
        portfolioEvidence: true,
      },
    ],
  },
  {
    title: "Integration & Delivery",
    items: [
      {
        title: "Static delivery and team integration",
        detail:
          "Static build and smoke checks for Speed Dungeon, plus integration and deployment support in a school team.",
        context: "Project experience",
        projectIds: ["speed-dungeon", "handcrafted-haven"],
      },
      {
        title: "AI-assisted development",
        detail:
          "I use Codex and OpenCode to work through small coding tasks. I’m exploring how to give local language models enough context to handle one task at a time.",
        context: "Current learning",
      },
    ],
  },
];
