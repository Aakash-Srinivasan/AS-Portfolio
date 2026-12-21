import cupidImage from "../Assets/Articles/image1.webp";
import telegramImage from "../Assets/Articles/image2.webp";
import reanimatedImage from "../Assets/Articles/My Journey with React Native Reanimated 3.webp";
import offlineImage from "../Assets/Articles/expense.webp";
import drafterImage from "../Assets/Articles/drafter.webp";
import healImage from "../Assets/Articles/heal.webp";
import maestroImage from "../Assets/Articles/testArticle.webp";

export const ARTICLE_CATEGORIES = [
  "React Native",
  "Mobile Architecture",
  "UI and Animations",
  "Offline-First Development",
  "Testing",
  "Security",
  "AI Integration",
];

// Ordered with the most technical articles first. Titles and URLs are the
// originals published on Medium. Publication dates and
// reading times are not verified, so they are intentionally absent.
export const articles = [
  {
    id: "offline-first-expense-tracker",
    featured: true,
    title:
      "Offline-First Architecture in React Native — Building a Bulletproof Expense Tracker",
    summary:
      "An offline-first expense tracker built with SQLite, Drizzle, and Supabase, covering offline caching, queued actions, real-time syncing, and the key lessons learned.",
    categories: ["Offline-First Development", "Mobile Architecture"],
    image: offlineImage,
    url: "https://medium.com/@aakash4367595/offline-first-architecture-in-react-native-building-a-bulletproof-expense-tracker-2eae8be4ded3",
  },
  {
    id: "maestro-automation",
    featured: true,
    title: "From Developer to Tester: How I Automated My App with Maestro (The Easy Way)",
    summary:
      "Integrating Maestro automation testing into the HealTime app: setting up Maestro, writing automation scripts, and running them on a physical device.",
    categories: ["Testing"],
    image: maestroImage,
    url: "https://medium.com/@aakash4367595/from-developer-to-tester-how-i-automated-my-app-with-maestro-the-easy-way-386c43e7b0c4",
  },
  {
    id: "telegram-feedback",
    title:
      "No Backend? No Problem! Use Telegram Bots to Get Real-Time Feedback in React Native",
    summary:
      "A zero-cost way to collect real-time in-app feedback in a React Native and Expo app using a Telegram bot and Axios, with no backend or database to maintain.",
    categories: ["Mobile Architecture"],
    image: telegramImage,
    url: "https://medium.com/@aakash4367595/no-backend-no-problem-use-telegram-bots-to-get-real-time-feedback-in-react-native-8ff9699a6b7d",
  },
  {
    id: "reanimated-swipe",
    title: "Swipe,Cry,Repeat: My Journey with React Native Reanimated 3",
    summary:
      "Lessons from building a Tinder-style swipe animation with React Native Reanimated 3, from unclear documentation and broken tutorials to smooth, gesture-driven cards.",
    categories: ["UI and Animations"],
    image: reanimatedImage,
    url: "https://medium.com/@aakash4367595/swipe-cry-repeat-my-journey-with-react-native-reanimated-3-fbeb9596683e",
  },
  {
    id: "drafter-theming",
    title:
      "Drafter — A Beautiful Notes App with Dynamic Theming, Custom Fonts & Animations in React Native",
    summary:
      "How Drafter handles smooth light and dark theme transitions, custom fonts, and voice playback with Expo, NativeWind, and AsyncStorage, without external state libraries.",
    categories: ["UI and Animations"],
    image: drafterImage,
    url: "https://medium.com/@aakash4367595/drafter-a-beautiful-notes-app-with-dynamic-theming-custom-fonts-animations-in-react-native-074d9aaab483",
  },
  {
    id: "medication-reminders",
    title:
      "Building a Reliable Medication Reminder App with Expo: My Journey Using Notifications and TaskManager",
    summary:
      "A medication reminder app built with Expo Notifications and Expo Task Manager, using AsyncStorage for local data, with snooze options, timely reminders, and status resets.",
    categories: ["React Native"],
    image: healImage,
    url: "https://medium.com/@aakash4367595/building-a-reliable-medication-reminder-app-with-expo-my-journey-using-notifications-and-3ad8a187d1b9",
  },
  {
    id: "beginner-to-builder",
    title:
      "From Beginner to Builder: How I Created a Funny React Native App (And Leveled Up My Skills!)",
    summary:
      "How building Cupid's Lab, a playful app with love matching, pickup lines, and a joke generator, became a practical introduction to TypeScript, APIs, and Supabase.",
    categories: ["React Native"],
    image: cupidImage,
    url: "https://medium.com/@aakash4367595/from-beginner-to-builder-how-i-created-a-funny-react-native-app-and-leveled-up-my-skills-8aeafa4e8f23",
  },
];

// Planned topics only. None of these are published and none have links.
export const plannedArticleTopics = [
  "Building Secure Authentication in React Native",
  "Dynamic AI-Driven UI in React Native",
  "React Native Mobile Security Testing with MobSF",
  "Build Automation with Fastlane and GitHub Actions",
  "Deep Linking and Universal Links",
  "Native Payment SDK Integration",
  "Large-Scale React Native Application Architecture",
  "Mobile Session and Inactivity Management",
  "Debugging Complex iOS and Android Build Issues",
];
