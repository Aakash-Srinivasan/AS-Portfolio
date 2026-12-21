import { companies } from "./profile";
import TeleMedix from "../Assets/Projects/TeleMedix.png";
import Actavivo from "../Assets/Projects/Actavivo.png";
import BlockManagement from "../Assets/Projects/BlockManagement.png";
import SubscriptionMgmt from "../Assets/Projects/SubscriptionMgmt.png";
import WimCart from "../Assets/Projects/WimCart.png";
import ProScannerLite from "../Assets/Projects/ProScanner.png";
import ProScanner from "../Assets/Projects/ProScannerPro.png";
import CupidLab from "../Assets/Projects/cupidlab.webp";
import Swipes from "../Assets/Projects/swipes.webp";
import Drafter from "../Assets/Projects/drafter.webp";
import HealTime from "../Assets/Projects/HealTime.webp";
import healTimeScreen from "../Assets/Projects/shots/healtime-screen.webp";
import swipesScreen from "../Assets/Projects/shots/swipes-screen.webp";
import ExpenseCover from "../Assets/Articles/expense.webp";
import swipeVideo from "../Assets/DemoVideo/swipe.mp4";
import drafterVideo from "../Assets/DemoVideo/video3.mp4";
import healTimeVideo from "../Assets/DemoVideo/medic.mp4";
import healTimeTestVideo from "../Assets/DemoVideo/testDemo.mp4";

export const PROJECT_GROUPS = [
  { id: "enterprise", label: "Enterprise and Client Projects" },
  { id: "personal", label: "Personal Projects" },
  { id: "experiment", label: "Technical Experiments" },
];

export const PROJECT_FILTERS = [
  "Healthcare",
  "Offline-First Data",
  "Document Processing",
  "Workflow and Business",
  "E-commerce",
  "Communication",
  "Animation and UI",
  "Consumer Apps",
  "Testing and Automation",
];

export const CONFIDENTIAL_NOTE =
  "Source code is private due to client confidentiality.";

// Every field here is taken from the existing portfolio copy, the resume, or
// the owner's own brief. `status` is only set where the existing site states it.
export const projects = [
  {
    slug: "telemedix",
    title: "TeleMedix",
    subtitle: "AI-enabled Digital Healthcare Platform",
    type: "Enterprise Client Project",
    group: "enterprise",
    featured: true,
    categories: ["Healthcare"],
    organization: companies.appInnovation,
    thumbnail: TeleMedix,
    thumbnailAlt: "TeleMedix logo",
    thumbnailTone: "light",
    summary:
      "A digital healthcare platform connecting patients and healthcare providers through virtual consultations, AI-assisted clinical workflows, secure medical record management, and coordinated care.",
    contribution:
      "Mobile team member working on cross-platform development, API integrations, clinical workflow interfaces, native integrations, mobile security, testing, and release preparation.",
    stack: [
      "React Native",
      "TypeScript",
      "REST APIs",
      "JWT",
      "Square SDK",
      "Fastlane",
      "GitHub Actions",
    ],
    status: null,
    links: { website: "https://telemedix.net/" },
    confidential: true,
    detailPath: "/projects/telemedix",
  },
  {
    slug: "actavivo",
    title: "Actavivo",
    subtitle: "Team communication app",
    type: "Client Project",
    group: "enterprise",
    featured: false,
    categories: ["Communication"],
    organization: companies.appInnovation,
    thumbnail: Actavivo,
    thumbnailAlt: "Actavivo logo",
    thumbnailTone: "light",
    summary:
      "A team communication app for sports clubs, groups, and organizations, with group messaging, activity and RSVP management, and social sharing.",
    contribution:
      "Joined an application already in production and spent several months resolving bugs and shipping new features before moving on to TeleMedix.",
    stack: ["React Native"],
    status: "Live on the App Store and Google Play",
    links: { website: "https://actavivo.net/" },
    confidential: true,
  },
  {
    slug: "block-management-system",
    title: "Block Management System",
    subtitle: "Railway block management and task workflow",
    type: "Client Project",
    group: "enterprise",
    featured: false,
    categories: ["Workflow and Business"],
    organization: companies.plattr,
    thumbnail: BlockManagement,
    thumbnailAlt: "Block Management System logo",
    thumbnailTone: "light",
    summary:
      "A railway block management app with an approval workflow, push notifications, and real-time updates. Later extended into a task management system with multi-stage approval chains, status tracking, and comments.",
    contribution:
      "Designed the approval workflow with push notifications and real-time updates on a modular architecture, then extended it with approval chains, status tracking, and reusable components.",
    stack: ["React Native", "Expo", "TypeScript"],
    status: null,
    links: {},
    confidential: true,
  },
  {
    slug: "subscription-management",
    title: "Subscription Management",
    subtitle: "Customer subscription management for small businesses",
    type: "Client Project",
    group: "enterprise",
    featured: false,
    categories: ["Workflow and Business"],
    organization: companies.anjane,
    viaOrganization: companies.plattr,
    thumbnail: SubscriptionMgmt,
    thumbnailAlt: "Subscription Management logo",
    thumbnailTone: "light",
    summary:
      "A mobile app helping small businesses manage customer subscriptions, with image uploads, user management, and REST API sync.",
    contribution:
      "Built the mobile app, covering image uploads, user management, and REST API synchronization.",
    stack: ["React Native", "REST APIs"],
    status: null,
    links: {},
    confidential: true,
  },
  {
    slug: "wim-cart",
    title: "Wim Cart",
    subtitle: "E-commerce mobile application",
    type: "Client Project",
    group: "enterprise",
    featured: false,
    categories: ["E-commerce"],
    organization: companies.plattr,
    thumbnail: WimCart,
    thumbnailAlt: "Wim Cart logo",
    thumbnailTone: "light",
    summary:
      "A complete e-commerce mobile app with product listings, cart, order tracking, map-pin delivery selection, and user authentication.",
    contribution:
      "Implemented scalable state management and API integration, and built a responsive UI with NativeWind and Styled Components.",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Redux",
      "NativeWind",
      "Styled Components",
    ],
    status: null,
    links: {},
    confidential: true,
  },
  {
    slug: "pro-scanner-lite",
    title: "Pro Scanner Lite",
    subtitle: "Offline document scanner",
    type: "Client Project",
    group: "enterprise",
    featured: false,
    categories: ["Document Processing"],
    organization: companies.plattr,
    thumbnail: ProScannerLite,
    thumbnailAlt: "Pro Scanner Lite logo",
    thumbnailTone: "light",
    summary:
      "An earlier document scanner built with bare React Native, without Expo. It captures photos from the camera or gallery and converts them into PDF documents, fully offline.",
    contribution: "Mobile application development with bare React Native.",
    stack: ["React Native"],
    status: "Published on Google Play",
    credit:
      "The public repository is hosted on a collaborator's GitHub account (Guru-Pravin). Pro Scanner, below, is my separate personal project.",
    links: {
      github: "https://github.com/Guru-Pravin/Proscanner-lite#",
      playStore: "https://play.google.com/store/apps/details?id=com.proscannerlite",
    },
    confidential: false,
  },
  {
    slug: "pro-scanner",
    title: "Pro Scanner",
    subtitle: "Full-featured document scanner",
    type: "Personal Project",
    group: "personal",
    featured: true,
    badge: "New",
    categories: ["Document Processing"],
    organization: null,
    thumbnail: ProScanner,
    thumbnailAlt: "Pro Scanner app icon",
    thumbnailTone: "light",
    summary:
      "A document scanner built entirely on Expo, compatible with Expo Go and using no native modules. Manual perspective correction and filters, multi-page management, compression, e-signature, and barcode scanning.",
    contribution:
      "Designed and built the app, including on-device PDF rendering with pdf.js running inside a hidden WebView, local backup and restore, and light and dark theming.",
    stack: ["Expo", "React Native", "pdf.js", "WebView"],
    status: null,
    links: { github: "https://github.com/Aakash-Srinivasan/pro-scanner" },
    confidential: false,
  },
  {
    slug: "cupids-lab",
    title: "Cupid's Lab",
    subtitle: "Relationship games app",
    type: "Personal Project",
    group: "personal",
    featured: false,
    categories: ["Consumer Apps"],
    organization: null,
    thumbnail: CupidLab,
    thumbnailAlt: "Cupid's Lab app artwork",
    thumbnailTone: "cover",
    thumbnailKind: "artwork",
    summary:
      "A playful app built around lighthearted relationship games: FLAMES-style name matching, compatibility scoring, pickup line and date idea generators, and PDF export of a Love Agreement.",
    contribution:
      "Built to explore a more expressive, personality-driven UI than a typical utility app, with in-app feedback collection to guide iteration.",
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    status: null,
    links: { github: "https://github.com/Aakash-Srinivasan/valentine" },
    confidential: false,
  },
  {
    slug: "drafter",
    title: "Drafter",
    subtitle: "Dynamic notes app",
    type: "Personal Project",
    group: "personal",
    featured: false,
    categories: ["Animation and UI", "Consumer Apps"],
    organization: null,
    thumbnail: Drafter,
    thumbnailAlt: "Drafter shown on several phones in light and dark themes",
    thumbnailTone: "light",
    thumbnailKind: "mockup",
    summary:
      "A local notes app with full CRUD, dynamic light and dark theme switching with smooth animations, customizable fonts, and voice playback of notes.",
    contribution:
      "Built with Expo Router, NativeWind, and custom drawer and tab navigation. Preferences are persisted with AsyncStorage and notes can be read aloud with Expo Speech.",
    stack: ["Expo", "Expo Router", "NativeWind", "AsyncStorage", "Expo Speech"],
    status: null,
    links: { github: "https://github.com/Aakash-Srinivasan/writer" },
    media: { video: drafterVideo },
    confidential: false,
  },
  {
    slug: "healtime",
    title: "HealTime",
    subtitle: "Medication reminders with automated testing",
    type: "Personal Project",
    group: "personal",
    featured: false,
    categories: ["Healthcare", "Testing and Automation"],
    organization: null,
    thumbnail: HealTime,
    thumbnailAlt: "HealTime app screen",
    thumbnailTone: "dark",
    screenshot: healTimeScreen,
    screenshotAlt: "HealTime medication list showing a Vitamin D3 and a Benadryl reminder",
    summary:
      "A React Native app that helps users manage medication with timely reminders, dose tracking, and smart snooze options, covered by Maestro automation tests.",
    contribution:
      "Built the reminder and dose-tracking flow with persistent storage, and added Maestro automation tests for repeatable quality checks.",
    stack: [
      "React Native",
      "Expo Notifications",
      "Expo Task Manager",
      "AsyncStorage",
      "Maestro",
    ],
    status: null,
    links: { github: "https://github.com/Aakash-Srinivasan/Medic.git" },
    media: { video: healTimeVideo, testVideo: healTimeTestVideo },
    confidential: false,
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    subtitle: "Offline-first expense tracking",
    type: "Personal Project",
    group: "personal",
    featured: false,
    categories: ["Offline-First Data", "Consumer Apps"],
    organization: null,
    thumbnail: ExpenseCover,
    thumbnailAlt: "Artwork from the Offline-First Architecture article",
    thumbnailTone: "dark",
    thumbnailKind: "artwork",
    summary:
      "An expense tracker that keeps working offline and syncs when connectivity returns. It stores data locally in SQLite, uses Supabase as the remote database, and uses Drizzle ORM in the sync layer.",
    contribution:
      "Built the app and wrote up the approach to offline caching, queued actions, and syncing in a Medium article.",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Drizzle ORM", "Supabase"],
    status: null,
    links: {
      github: "https://github.com/Aakash-Srinivasan/Expense-Tracker",
      article:
        "https://medium.com/@aakash4367595/offline-first-architecture-in-react-native-building-a-bulletproof-expense-tracker-2eae8be4ded3",
    },
    confidential: false,
  },
  {
    slug: "swipes",
    title: "Swipes",
    subtitle: "Tinder-style swipe animation",
    type: "Technical Experiment",
    group: "experiment",
    featured: false,
    categories: ["Animation and UI"],
    organization: null,
    thumbnail: Swipes,
    thumbnailAlt: "Swipes app screen",
    thumbnailTone: "dark",
    screenshot: swipesScreen,
    screenshotAlt: "Swipes app showing a profile card with swipe and like buttons",
    summary:
      "A Tinder-style swipe interface built with React Native Reanimated 3, where cards can be swiped left or right with smooth, interactive animation.",
    contribution:
      "Built the gesture-driven card interactions to explore smooth, interactive mobile interfaces with Reanimated 3.",
    stack: ["React Native", "Reanimated 3"],
    status: null,
    links: { github: "https://github.com/Aakash-Srinivasan/swipeUI" },
    media: { video: swipeVideo },
    confidential: false,
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);

export const clientProjects = projects.filter((p) => p.type === "Enterprise Client Project" || p.type === "Client Project");
export const personalProjects = projects.filter(
  (p) => p.type === "Personal Project" || p.type === "Technical Experiment"
);
