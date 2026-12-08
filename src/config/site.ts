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
  professionalFocus: "Backend systems, APIs and structured data",
  profile:
    "My background is in operations and team leadership. I build practical software around structured data, reliable workflows and clear handoffs.",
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
  currentProjectId: "printtune",
  navigation,
};
