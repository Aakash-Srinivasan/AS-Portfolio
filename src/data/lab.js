// Each entry maps to a lazily loaded browser demonstration in
// src/components/lab. Demos use synthetic data only and are conceptual
// illustrations of mobile engineering techniques, not the apps themselves.
export const labEntries = [
  {
    id: "document-processing",
    title: "Document Processing",
    basedOn: ["Pro Scanner", "Pro Scanner Lite"],
    summary:
      "Capture, correct, filter, and organize document pages entirely on the device.",
    techniques: [
      "Document capture",
      "Perspective correction",
      "PDF processing",
      "Image filtering",
      "Document organization",
      "On-device processing",
    ],
    demoTitle: "Perspective correction and filters",
    demoNote:
      "Drag the four corners to match the page edges, then pick a filter. The page is a synthetic sample generated in the browser.",
  },
  {
    id: "gesture-animation",
    title: "Gesture and Animation",
    basedOn: ["Swipes"],
    summary:
      "Gesture-driven card interactions with smooth, interruptible transitions.",
    techniques: [
      "Reanimated",
      "Gesture handling",
      "Card interactions",
      "Smooth transitions",
      "Interactive mobile interfaces",
    ],
    demoTitle: "Swipe card stack",
    demoNote:
      "Drag a card left or right and release. Past the threshold it flies off, otherwise it springs back. This is a browser approximation of the interaction pattern.",
  },
  {
    id: "offline-first",
    title: "Offline-First Architecture",
    basedOn: ["Offline-first expense tracker article"],
    summary:
      "Local-first data with queued actions that sync when connectivity returns.",
    techniques: [
      "SQLite",
      "Local caching",
      "Queued actions",
      "Data synchronization",
      "Connectivity management",
      "Offline and online states",
    ],
    demoTitle: "Offline queue and sync",
    demoNote:
      "Toggle connectivity and add expenses. While offline they are saved locally and queued; going online flushes the queue. Data is generic sample data held in memory.",
  },
  {
    id: "mobile-testing",
    title: "Mobile Automation Testing",
    basedOn: ["HealTime", "Maestro article"],
    summary:
      "Automated user flows that validate interactions and notifications.",
    techniques: [
      "Automated user flows",
      "Mobile application testing",
      "Notification testing",
      "Interaction validation",
    ],
    demoTitle: "Automated flow runner",
    demoNote:
      "Step through a Maestro-style flow against a simulated medication reminder screen. The flow and screen are illustrative, not the HealTime source.",
  },
];
