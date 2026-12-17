interface LearningCredential {
  title: string;
  provider: string;
  year: number;
}

export const learningCredentials: readonly LearningCredential[] = [
  {
    title: "Become a RESTful API Developer",
    year: 2026,
    provider: "LinkedIn Learning",
  },
  {
    title: "Data Engineering Foundations",
    year: 2026,
    provider: "Astronomer / LinkedIn Learning",
  },
  {
    title: "DevOps Professional Certificate",
    year: 2026,
    provider: "PagerDuty / LinkedIn Learning",
  },
  {
    title: "Professional Trainer (Fachtrainer)",
    provider: "SystemCERT · ISO/IEC 17024",
    year: 2018,
  },
];
