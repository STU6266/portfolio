interface Degree {
  name: string;
  subject: string;
  completion: { status: "Completed" | "Requirements completed"; date: string };
}

interface UniversityStudy {
  institution: string;
  started: string;
  degrees: readonly Degree[];
}

interface VocationalStudy {
  institution: string;
  period: string;
  qualification: string;
  subject: string;
  coursework: readonly string[];
}

const softwareDevelopment = "Software Development";

export const university: UniversityStudy = {
  institution: "Brigham Young University–Idaho",
  started: "April 2024",
  degrees: [
    {
      name: "Associate Degree",
      subject: softwareDevelopment,
      completion: { status: "Completed", date: "2026" },
    },
    {
      name: "Bachelor of Science",
      subject: softwareDevelopment,
      completion: { status: "Requirements completed", date: "December 2026" },
    },
  ],
};

export const vocationalStudy: VocationalStudy = {
  institution: "Fachschule Obersiebenbrunn",
  period: "2005 – 2008",
  qualification: "Betriebsdienstleistungskaufmann",
  subject: "Business Operations & Organisation",
  coursework: [
    "procurement",
    "logistics",
    "process organization",
    "operational workflows",
  ],
};
