// TeleMedix is a team-built product. Everything under `contribution` describes
// my part of it as a member of the mobile team, not the whole platform, and
// nothing here claims production status for an individual module or any formal
// compliance certification.

export const telemedix = {
  slug: "telemedix",
  title: "TeleMedix",
  subtitle: "AI-enabled Digital Healthcare Platform",
  type: "Enterprise Client Project",
  organization: "App Innovation Technologies, Coimbatore",
  role: "React Native Developer",
  website: "https://telemedix.net/",
  overview:
    "TeleMedix is a digital healthcare platform designed to connect patients and healthcare providers through virtual consultations, AI-assisted clinical workflows, secure medical record management, and coordinated care.",
  roleSummary:
    "As part of the mobile development team, I contribute to cross-platform application development, complex API integrations, clinical workflow interfaces, native integrations, mobile security, application testing, and release preparation.",
  scopeNote:
    "TeleMedix is built by a team. This page describes my contribution to the mobile application. It does not claim sole ownership of the platform, does not state the release status of any individual module, and does not claim any formal compliance certification.",
  responsibilities: [
    "Cross-platform application development for iOS and Android.",
    "Integration of complex backend and AI service APIs.",
    "Clinical workflow and medical record interfaces.",
    "Native SDK integration and platform configuration.",
    "Mobile security implementation and security testing.",
    "Application testing, bug investigation, and remediation.",
    "Release preparation and QA build automation.",
  ],
  // What the platform does, as described publicly, versus what I worked on.
  platformCapabilities: [
    "Virtual consultations between patients and healthcare providers.",
    "AI-assisted clinical workflows.",
    "Secure medical record management.",
    "Coordinated care across providers.",
  ],
  // Focus areas shown near the top of the page. Each links to the most
  // relevant case study or section.
  focusAreas: [
    {
      id: "ai",
      title: "AI integration",
      detail: "Backend-driven AI responses rendered as native interfaces.",
      to: "/case-studies/dynamic-ai-ui",
    },
    {
      id: "native",
      title: "Native SDKs",
      detail: "Native SDK integration and iOS and Android build troubleshooting.",
      to: "/case-studies/native-payment-integration",
    },
    {
      id: "security",
      title: "Mobile security",
      detail: "Authentication, secure storage, session handling, and security testing.",
      to: "/case-studies/mobile-security",
    },
    {
      id: "data",
      title: "Healthcare data",
      detail: "Medical record and interoperability data in the mobile interface.",
      to: "/case-studies/healthcare-data-management",
    },
    {
      id: "telehealth",
      title: "Telehealth",
      detail: "Virtual consultation and appointment workflows.",
      href: "#modules",
    },
    {
      id: "automation",
      title: "Build automation",
      detail: "Signed Android QA builds with Fastlane and GitHub Actions.",
      to: "/case-studies/mobile-build-automation",
    },
  ],
  functionalAreas: [
    {
      id: "telehealth",
      title: "Telehealth and Appointment Management",
      items: [
        "Virtual consultation workflows.",
        "Video conferencing integration.",
        "Patient and provider appointment interfaces.",
        "Participant invitation workflows.",
        "Previsit checklist.",
        "Appointment status management.",
        "File uploads and medical record sharing.",
      ],
    },
    {
      id: "cdss",
      title: "Clinical Decision Support System",
      items: [
        "AI-powered clinical decision support interfaces.",
        "Backend-driven structured responses.",
        "Dynamic UI rendering.",
        "Patient-specific and general clinical conversations.",
        "API integration and response handling.",
        "Loading, error, and empty states.",
      ],
    },
    {
      id: "health-coach",
      title: "AI Health Coach",
      items: [
        "Medical and general AI conversations.",
        "Conversation history.",
        "Speech-to-text integration.",
        "Text-to-speech integration.",
        "Interactive conversational interfaces.",
      ],
    },
    {
      id: "records",
      title: "Medical Records and Healthcare Interoperability",
      items: [
        "Electronic health record retrieval workflows.",
        "CCDA-based medical data rendering.",
        "Longitudinal medical record interfaces.",
        "Conditions, medications, allergies, procedures, and diagnostic results.",
        "Pagination and data filtering.",
        "Clinical data validation.",
        "Handling incomplete and inconsistent API responses.",
      ],
    },
    {
      id: "documentation",
      title: "Clinical Documentation",
      items: [
        "SOAP note workflows.",
        "Referral letter interfaces.",
        "Prior authorization workflows.",
        "Structured clinical data entry.",
        "Document preview and signature workflows.",
      ],
    },
    {
      id: "payments",
      title: "Payment Integration",
      items: [
        "Square native mobile SDK integration.",
        "Card payment workflows.",
        "Google Pay integration.",
        "Apple Pay integration and platform configuration work.",
        "Payment tokenization.",
        "Backend payment API coordination.",
        "Native dependency troubleshooting.",
      ],
    },
    {
      id: "security",
      title: "Authentication and Mobile Security",
      items: [
        "Biometric authentication.",
        "PIN-based application protection.",
        "Secure storage.",
        "Session and inactivity management.",
        "JWT-based authentication integration.",
        "Mobile security testing using MobSF.",
        "Security remediation and build artifact review.",
      ],
    },
    {
      id: "realtime",
      title: "Real-Time Communication",
      items: [
        "Care team messaging workflows.",
        "Patient and provider communication.",
        "Video meeting integration.",
        "Push notifications.",
        "Appointment invitations and deep linking.",
      ],
    },
    {
      id: "devops",
      title: "Mobile DevOps and Release Engineering",
      items: [
        "Fastlane configuration.",
        "GitHub Actions workflows.",
        "Signed Android QA build automation.",
        "Firebase App Distribution workflow setup.",
        "iOS and Android build troubleshooting.",
        "Xcode, CocoaPods, and Gradle configuration.",
        "TestFlight and Google Play testing workflows.",
      ],
    },
    {
      id: "qa",
      title: "Quality Assurance",
      items: [
        "Manual application testing.",
        "API validation.",
        "Jest testing.",
        "TypeScript validation.",
        "ESLint validation.",
        "Physical device and simulator testing.",
        "Bug investigation and remediation.",
        "Clinical code mapping validation.",
      ],
    },
  ],
  challenges: [
    {
      title: "Rendering clinical data from incomplete and inconsistent responses",
      detail:
        "Medical record data arrives in nested, optional, and sometimes inconsistent shapes. Screens must stay readable and safe when fields are missing.",
    },
    {
      title: "Dynamic interfaces driven by backend responses",
      detail:
        "AI-assisted features return structured responses whose layout is decided by the backend, so the app cannot rely on a fixed screen per response.",
    },
    {
      title: "Native SDK and build configuration across two platforms",
      detail:
        "Payment SDKs and platform features introduce native dependencies that must build cleanly with Xcode, CocoaPods, and Gradle.",
    },
    {
      title: "Protecting sensitive data on the device",
      detail:
        "Authentication, session handling, and storage needed to protect data on a lost or shared device without making daily use frustrating.",
    },
    {
      title: "Repeatable QA builds",
      detail:
        "Testers need signed builds on demand, and building them by hand is slow and error-prone.",
    },
  ],
  solutions: [
    {
      title: "Defensive data handling and reusable record components",
      detail:
        "Validate and normalize record data at the service boundary, then render it through reusable section components with explicit handling for empty and missing values.",
    },
    {
      title: "Component rendering driven by structured responses",
      detail:
        "Map each supported response block to a reusable component and keep presentation separate from data fetching, with loading, error, and empty states.",
    },
    {
      title: "Systematic native dependency troubleshooting",
      detail:
        "Isolate build failures per platform, pin and align native dependency versions, and document the configuration so builds are reproducible.",
    },
    {
      title: "Layered application protection",
      detail:
        "Combine biometric and PIN protection with secure storage and an inactivity-aware session, and run static security analysis against build artifacts.",
    },
    {
      title: "Automated signed Android QA builds",
      detail:
        "Use Fastlane and GitHub Actions to produce signed Android QA builds from a repeatable workflow, with distribution configured through Firebase App Distribution.",
    },
  ],
  stack: [
    { group: "Application", items: ["React Native", "TypeScript", "Jest", "ESLint"] },
    { group: "Integration", items: ["REST APIs", "JWT", "Square SDK", "Google Pay", "Apple Pay"] },
    { group: "Security", items: ["Biometric authentication", "Secure storage", "MobSF"] },
    {
      group: "Release",
      items: [
        "Fastlane",
        "GitHub Actions",
        "Firebase App Distribution",
        "TestFlight",
        "Google Play testing",
      ],
    },
  ],
  qaAndSecurity: [
    "Manual testing on physical devices and simulators.",
    "API validation against expected response shapes.",
    "Jest tests, TypeScript validation, and ESLint checks.",
    "Mobile security testing with MobSF and remediation of findings.",
    "Review of build artifacts as part of security testing.",
    "Clinical code mapping validation.",
  ],
  outcomes: [
    "Contributed AI-powered clinical decision support and AI health coach interfaces.",
    "Contributed medical record retrieval and longitudinal record viewing workflows.",
    "Implemented biometric and PIN-based application protection with session and inactivity management.",
    "Set up signed Android QA build automation with Fastlane and GitHub Actions.",
    "Integrated native payment SDKs and handled the related platform configuration.",
  ],
  lessons: [
    "Treat every backend response as untrusted input and design screens to degrade gracefully.",
    "Keep presentation components free of data-fetching logic so they are easy to reuse and test.",
    "Reproducible native builds are worth the up-front effort, because each platform failure is expensive to diagnose twice.",
    "Security features should be designed with usability, because protections users work around do not protect anything.",
    "Clear requirements and written technical notes save more time than any single fix.",
  ],
  caseStudies: [
    "dynamic-ai-ui",
    "mobile-security",
    "native-payment-integration",
    "mobile-build-automation",
    "healthcare-data-management",
  ],
};

// A conceptual, public-safe view. It is not a verified internal system diagram.
export const telemedixArchitecture = {
  client: {
    title: "React Native mobile application",
    groups: [
      { title: "Interfaces", items: ["Patient interface", "Provider interface"] },
      {
        title: "Application structure",
        items: ["Navigation and state management", "Reusable components and feature modules"],
      },
      { title: "Device protection", items: ["Authentication and secure storage"] },
    ],
  },
  serviceLayer: {
    title: "API service layer",
    detail: "Request handling, response validation, and error mapping",
  },
  backend: { title: "Backend REST APIs" },
  services: [
    { title: "AI and clinical decision support services" },
    { title: "Healthcare data interoperability services" },
    { title: "Video communication services" },
    { title: "Payment services" },
    { title: "Push notifications" },
  ],
};
