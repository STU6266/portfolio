type NavigationLink = {
  label: string;
  href: string;
  section?: "home" | "work";
};

const email = "stevenkemendics@gmail.com";
const github = "https://github.com/STU6266";

export const site = {
  name: "Steven Kemendics",
  role: "Junior Software Developer",
  location: "Vienna, Austria",
  email,
  github,
  linkedin: "https://www.linkedin.com/in/steven-kemendics",
  currentProjectId: "printtune",
  education: [
    {
      label: "Associate Degree",
      detail: "Software Development · Completed 2026",
    },
    { label: "Bachelor’s Degree", detail: "Expected February 2027" },
  ],
  navigation: [
    { label: "Home", href: "/", section: "home" },
    { label: "Work", href: "/work", section: "work" },
    { label: "GitHub", href: github },
    { label: "Contact", href: `mailto:${email}` },
  ] satisfies NavigationLink[],
};
