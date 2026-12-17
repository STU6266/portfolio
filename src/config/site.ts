type NavigationLink = {
  label: string;
  href: string;
  includeChildren?: boolean;
};

const email = "stevenkemendics@gmail.com";
const emailLink = {
  label: "Email Steven",
  href: `mailto:${email}`,
  display: email,
};
const github = "https://github.com/STU6266";
const linkedin = "https://www.linkedin.com/in/steven-kemendics";

const navigation: readonly NavigationLink[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work", includeChildren: true },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Résumé", href: "/resume" },
];

export const site = {
  name: "Steven Kemendics",
  repositoryUrl: "https://github.com/STU6266/portfolio",
  role: "Junior Software Developer",
  location: "Vienna, Austria",
  professionalFocus: "Backend development, REST APIs and data integration",
  profile:
    "I build REST APIs and database-backed tools. Leading warehouse teams taught me to trace errors to their source and turn recurring problems into checks I can test.",
  leadershipExperience: "8+ years team leadership",
  languages: [
    { name: "German", level: "native" },
    { name: "English", level: "C1" },
  ],
  emailLink,
  contactLinks: [
    emailLink,
    { label: "GitHub profile", href: github, display: "github.com/STU6266" },
    {
      label: "LinkedIn profile",
      href: linkedin,
      display: "linkedin.com/in/steven-kemendics",
    },
  ],
  currentProjectId: "ai-workflow-manager",
  navigation,
};
