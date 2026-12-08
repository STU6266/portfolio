interface LearningCredential {
  title: string;
  provider: string;
}

export const learningCredentials: readonly LearningCredential[] = [
  { title: "Become a RESTful API Developer", provider: "LinkedIn Learning" },
  {
    title: "Data Engineering Foundations",
    provider: "Astronomer / LinkedIn Learning",
  },
  {
    title: "DevOps Professional Certificate",
    provider: "PagerDuty / LinkedIn Learning",
  },
];
