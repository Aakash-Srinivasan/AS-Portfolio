import { articles } from "./articles";
import { clientProjects, personalProjects } from "./projects";
import { profile } from "./profile";

// Counts are derived from the data files so they can never drift from what is
// actually listed on the Projects and Articles pages.
export const stats = {
  professionalYears: profile.experienceYears.professional,
  reactNativeYears: profile.experienceYears.reactNative,
  clientProjects: clientProjects.length,
  personalProjects: personalProjects.length,
  articles: articles.length,
};

// Kept to four figures on purpose. Articles and platforms are shown where they
// are relevant instead of being repeated here.
export const heroStats = [
  { id: "experience", value: stats.professionalYears, label: "Years of professional experience" },
  { id: "react-native", value: stats.reactNativeYears, label: "Years of React Native development" },
  { id: "client", value: `${stats.clientProjects}`, label: "Client projects" },
  { id: "personal", value: `${stats.personalProjects}`, label: "Personal projects" },
];

// Add a verified metric here later (users, crash-free rate, coverage, and so
// on) and it will appear on the Home page. Nothing is shown until it exists.
export const verifiedMetrics = [];

export const achievements = [
  {
    id: "experience",
    title: `${stats.professionalYears} years of professional software development`,
    detail: `Full stack and mobile roles, including ${stats.reactNativeYears} years of dedicated React Native development.`,
  },
  {
    id: "healthcare",
    title: "Enterprise healthcare application development",
    detail:
      "Contributing to TeleMedix, an AI-enabled digital healthcare platform, as part of the mobile team.",
  },
  {
    id: "release",
    title: "Production and beta release experience",
    detail:
      "Production builds for the Apple App Store and Google Play, with beta distribution through TestFlight and Play Store testing tracks.",
  },
  {
    id: "qa-automation",
    title: "Signed Android QA build automation",
    detail: "Fastlane and GitHub Actions workflows for signed Android QA builds.",
  },
  {
    id: "native",
    title: "Native SDK integration and cross-platform troubleshooting",
    detail: "Integrating native SDKs and resolving platform-specific iOS and Android build issues.",
  },
];
