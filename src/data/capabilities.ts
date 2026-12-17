import type { CollectionEntry } from "astro:content";

type CapabilityContext =
  | "Project experience"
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
    title: "Backend & Data",
    items: [
      {
        title: "Kotlin, Spring Boot and PostgreSQL",
        detail:
          "REST endpoints, JDBC repositories and Flyway migrations. I also used Express and JSON in Filament Finder.",
        context: "Project experience",
        projectIds: ["filament-finder", "ai-workflow-manager"],
        onResume: true,
      },
      {
        title: "Python and C#",
        detail: "Programming and relational database coursework at BYU–Idaho.",
        context: "Coursework",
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
    title: "Architecture & Validation",
    items: [
      {
        title: "Validation and separation of responsibilities",
        detail:
          "Input validation, task state transitions and tests for stale updates.",
        context: "Project experience",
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
        onResume: true,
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
        title: "Local models and memory limits",
        detail:
          "I’m exploring how to keep coding tasks small enough for a local model.",
        context: "Current learning",
      },
    ],
  },
];
