interface Outcome {
  value: string;
  label: string;
}

export interface ExperienceEntry {
  employer: string;
  role: string;
  location: string;
  period: string;
  responsibilities: readonly string[];
  distinction?: string;
  outcomes?: readonly Outcome[];
}

const location = "Vienna, Austria";

export const outcomeSource = "Percentages are approximate figures from my CV.";

export const currentPosition = {
  employer: "Heinrich Reiter GmbH",
  role: "Team Leader – Warehouse & Retail Support",
  location,
  period: "2017 – Present",
  responsibilities: [
    "Coordinate daily operations, track inventory and stock movements, and resolve discrepancies.",
    "Improve processes through structured documentation, quality checks and consistent data-entry standards.",
    "Train and onboard staff in operational procedures.",
  ],
  outcomes: [
    { value: "~25%", label: "reduction in inventory time" },
    { value: "~15%", label: "reduction in mis-shipments" },
  ],
} satisfies ExperienceEntry;

export const experience: readonly ExperienceEntry[] = [
  currentPosition,
  {
    employer: "Interspar",
    role: "Assistant Department Manager – Fresh Produce",
    location,
    period: "2014 – 2017",
    responsibilities: [
      "Managed ordering, disposition, stock accuracy and merchandising in a high-turnover department.",
    ],
    distinction:
      "Completed the internal Top Salesperson programme with distinction.",
  },
  {
    employer: "McDonald’s",
    role: "Crew Trainer",
    location,
    period: "2009 – 2014",
    responsibilities: [
      "Trained and onboarded staff in operational procedures and quality standards.",
    ],
  },
];
