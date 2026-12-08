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
        title: "REST APIs and structured data",
        detail:
          "Express JSON persistence, relational schema design and SQLite repositories.",
        context: "Project experience",
        projectIds: ["filament-finder", "printtune"],
        onResume: true,
      },
      {
        title: "Python, C# and PostgreSQL",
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
          "A local-first desktop workspace and an offline-capable web app.",
        context: "Project experience",
        projectIds: ["printtune", "unrealdice"],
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
          "Validated backup imports, typed Electron IPC and declarative knowledge packages.",
        context: "Project experience",
        projectIds: ["unrealdice", "printtune"],
        onResume: true,
      },
      {
        title: "Search and local AI guidance",
        detail:
          "FTS5 search and an Ollama-backed advisory flow are planned for PrintTune.",
        context: "Planned project work",
        projectIds: ["printtune"],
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
        title: "Backend workflows and API design",
        detail:
          "Developing through Software Development studies and personal projects.",
        context: "Current learning",
      },
    ],
  },
];
