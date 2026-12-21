import { companies } from "./profile";

// Single source of truth for employment history, most recent first. Every page
// (Home, About, Experience, Resume), the structured data and the tests read from
// here, so a date or a designation is changed in exactly one place.
//
// Dates follow the official employment documents. The documents themselves are
// not published; only the display periods below appear on the site.
//
// - `period` is what the site displays.
// - `startDate` / `endDate` are used only to check experience calculations.
//   `endDate: null` means the role is current.
// - `type` separates full-time employment from the internship. Experience totals
//   are counted from full-time roles only (see fullTimeMonthsAsOf).
// - `location` is the full place name; `city` is the compact form used where
//   space is tight (Home snapshot, Resume entries).
export const experience = [
  {
    id: "app-innovation-technologies",
    company: companies.appInnovation,
    period: "May 2025 - Present",
    current: true,
    roles: [
      {
        id: "ait-react-native",
        title: "React Native Developer",
        type: "Full-time",
        period: "May 2025 - Present",
        startDate: "2025-05",
        endDate: null,
        city: "Coimbatore",
        location: "Coimbatore, Tamil Nadu, India",
        current: true,
        summary:
          "Enterprise mobile development for digital healthcare and team-communication products.",
        responsibilities: [
          "Enterprise mobile application development.",
          "Digital healthcare application development.",
          "Patient and provider workflow implementation.",
          "AI service and API integration.",
          "Native iOS and Android SDK integration.",
          "Medical record and clinical workflow interfaces.",
          "Mobile security testing and remediation.",
          "QA build automation and release preparation.",
          "Technical troubleshooting.",
          "Collaboration with backend developers, QA teams, and stakeholders.",
          "Requirement clarification and technical documentation.",
        ],
      },
    ],
    projects: ["telemedix", "actavivo"],
  },
  {
    id: "plattr-tech-studio",
    company: companies.plattr,
    period: "January 2024 - May 2025",
    current: false,
    roles: [
      {
        id: "plattr-react-native",
        title: "React Native Developer",
        type: "Full-time",
        department: "Research & Development",
        period: "January 2024 - May 2025",
        startDate: "2024-01-08",
        endDate: "2025-05-15",
        city: "Madurai",
        location: "Madurai, Tamil Nadu, India",
        current: false,
        summary:
          "Contributed to the development and maintenance of cross-platform mobile applications using React Native, Expo and TypeScript across multiple business domains.",
        responsibilities: [
          "Developed mobile applications across e-commerce, workflow management, document scanning and subscription management domains.",
          "Implemented reusable UI components, REST API integrations, authentication and application state management.",
          "Developed approval workflows, push notifications and real-time application updates.",
          "Supported application testing, platform-specific troubleshooting, builds and deployment activities.",
        ],
        technologies: [
          "React Native",
          "Expo",
          "TypeScript",
          "JavaScript",
          "Redux",
          "REST APIs",
          "NativeWind",
        ],
      },
    ],
    // The Task Management System is part of the Block Management System entry
    // (it extended that app), so it has no separate project card.
    projects: [
      "block-management-system",
      "subscription-management",
      "wim-cart",
      "pro-scanner-lite",
    ],
  },
  {
    id: "pratian-technologies",
    company: companies.pratian,
    period: "June 2023 - December 2023",
    current: false,
    // An internship: shown on the timeline but kept out of experience totals.
    minor: true,
    roles: [
      {
        id: "pratian-intern",
        title: "Software Development Intern",
        type: "Internship",
        period: "June 2023 - December 2023",
        startDate: "2023-06",
        endDate: "2023-12",
        city: "Bengaluru",
        location: "Bengaluru, Karnataka, India",
        current: false,
        summary:
          "Practical experience in UI/UX design, SQL queries, and Java basics, and supported dashboard creation and internal workflow optimization.",
        responsibilities: [],
      },
    ],
    projects: [],
  },
];

// Flat list of roles, most recent first, with their employer attached.
export const allRoles = experience.flatMap((employer) =>
  employer.roles.map((role) => ({ ...role, company: employer.company, employerId: employer.id }))
);

// Full-time employment only. The internship is deliberately not part of this.
export const fullTimeRoles = allRoles.filter((role) => role.type === "Full-time");

const parseDate = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day: day || 1 };
};

// Whole months of full-time employment up to `asOf` (a Date), counted from the
// earliest full-time start. Internships are excluded and consecutive full-time
// roles are treated as continuous. Used to verify the experience wording on the
// site; the wording itself lives in profile.experienceYears.
export function fullTimeMonthsAsOf(asOf) {
  const first = fullTimeRoles
    .map((role) => parseDate(role.startDate))
    .sort((a, b) => a.year * 12 + a.month - (b.year * 12 + b.month))[0];
  const months = (asOf.getFullYear() - first.year) * 12 + (asOf.getMonth() + 1 - first.month);
  return Math.max(0, asOf.getDate() >= first.day ? months : months - 1);
}
