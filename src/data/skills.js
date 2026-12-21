// level "core": used day to day across multiple projects.
// level "also": used on projects or in professional work, but not a primary focus.
// The core/also split is an editorial judgement and is flagged for owner review.
const core = (name) => ({ name, level: "core" });
const also = (name) => ({ name, level: "also" });

export const skillGroups = [
  {
    id: "mobile",
    title: "Mobile Development",
    items: [
      core("React Native"),
      core("Expo"),
      core("TypeScript"),
      core("JavaScript"),
      core("React Navigation"),
      core("Expo Router"),
    ],
  },
  {
    id: "architecture",
    title: "State Management and Architecture",
    items: [
      core("Redux Toolkit"),
      core("Context API"),
      core("Custom Hooks"),
      core("Reusable Component Architecture"),
      core("API-Driven UI"),
      also("Feature-Based Architecture"),
      also("React Query"),
    ],
  },
  {
    id: "native",
    title: "Native Mobile Integration",
    items: [
      core("iOS"),
      core("Android"),
      core("Xcode"),
      also("CocoaPods"),
      also("Gradle"),
      also("Native SDK Integration"),
      also("Deep Linking"),
      also("Universal Links"),
    ],
  },
  {
    id: "backend",
    title: "Backend and API Integration",
    items: [
      core("REST APIs"),
      core("Axios"),
      also("Firebase"),
      also("Supabase"),
      also("SQLite"),
      also("Drizzle ORM"),
      also("WebSockets"),
    ],
  },
  {
    id: "web-database",
    title: "Web and Databases",
    items: [also("React.js"), also("HTML and CSS"), also("MySQL"), also("PostgreSQL")],
  },
  {
    id: "ai-healthcare",
    title: "AI and Healthcare Integration",
    items: [
      also("AI Service Integration"),
      also("Clinical Decision Support Systems"),
      also("EHR Workflows"),
      also("CCDA"),
      also("Speech-to-Text"),
      also("Text-to-Speech"),
    ],
  },
  {
    id: "security",
    title: "Mobile Security",
    items: [
      also("JWT Authentication Integration"),
      also("Biometric Authentication"),
      also("Secure Storage"),
      also("Session Management"),
      also("MobSF"),
    ],
  },
  {
    id: "devops",
    title: "Testing and Mobile DevOps",
    items: [
      also("Jest"),
      also("Maestro"),
      also("ESLint"),
      also("Fastlane"),
      also("GitHub Actions"),
      also("TestFlight"),
      also("Google Play Console"),
      also("Firebase App Distribution"),
      also("Git"),
      also("Docker"),
    ],
  },
  {
    id: "ui",
    title: "UI and UX Engineering",
    items: [
      core("React Native Reanimated"),
      core("NativeWind"),
      also("Styled Components"),
      also("Tailwind CSS"),
      also("Figma"),
      core("Responsive Design"),
      also("Custom Animations"),
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    items: [
      core("VS Code"),
      core("Android Studio"),
      also("Postman"),
      also("Bruno"),
      also("Mockoon"),
      also("GitHub"),
    ],
  },
];
