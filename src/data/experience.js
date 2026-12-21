import { companies } from "./profile";

// Employment history, most recent first. Dates are as provided by the owner
// (December 2026). Employers group their roles, so Plattr Tech Studio shows
// both of its roles under one organization.
//
// Responsibilities are taken from the existing portfolio copy and the resume.
// The Full Stack Developer role at Plattr has only general responsibilities
// because no project-level detail has been supplied for it.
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
        period: "May 2025 - Present",
        location: "Coimbatore",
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
    period: "December 2023 - May 2025",
    current: false,
    roles: [
      {
        id: "plattr-react-native",
        title: "React Native Developer",
        period: "June 2024 - May 2025",
        location: "Madurai",
        current: false,
        summary:
          "Cross-platform mobile applications for client projects, from workflow tools to e-commerce and document scanning.",
        responsibilities: [
          "Built mobile applications with React Native, Expo, TypeScript, Redux, and REST APIs.",
          "Implemented image uploads, push notifications, and real-time updates.",
          "Improved performance and scalability with modular architecture and custom hooks.",
          "Responsive UI implementation and reusable component development.",
          "Workflow management, e-commerce, and document scanning applications.",
          "Application deployment and maintenance.",
        ],
      },
      {
        id: "plattr-full-stack",
        title: "Full Stack Developer",
        period: "December 2023 - June 2024",
        location: "Remote",
        current: false,
        summary:
          "Full-stack development on client work before moving into a dedicated React Native role.",
        responsibilities: [
          "Full-stack application development across the user interface, APIs, and data layer.",
          "REST API integration.",
          "Collaboration with cross-functional teams.",
        ],
      },
    ],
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
    period: "July 2023 - December 2023",
    current: false,
    minor: true,
    roles: [
      {
        id: "pratian-intern",
        title: "Intern",
        period: "July 2023 - December 2023",
        location: "Bengaluru",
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
