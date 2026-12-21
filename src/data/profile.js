export const SITE_URL = "https://aakash-srinivasan.netlify.app";

export const RESUME_PDF_PATH = "/resume/Aakash-Srinivasan-CV.pdf";

export const profile = {
  name: "Aakash Srinivasan",
  title: "React Native Mobile Engineer",
  specialization:
    "Enterprise Mobile Applications, Digital Healthcare, AI Integration, and Native Mobile Engineering",
  // Short hero line. Keep it to two sentences.
  heroLead:
    "I build iOS and Android apps with React Native, with a focus on digital healthcare, AI integration, and secure mobile workflows.",
  // Longer summary, used on About and the resume.
  intro:
    "I am a React Native mobile software engineer with nearly 3 years of professional software development experience, including 2.5+ years of cross-platform mobile application development for iOS and Android. I have experience with TypeScript, enterprise digital healthcare, AI-powered workflows, native SDK integrations, mobile security, REST APIs, automated testing, and CI/CD.",
  // Wording as of December 2026. Counted from full-time employment only (the
  // internship is excluded) and kept below three years until that is reached on
  // the dates in experience.js; src/__tests__/data.test.js checks this. Update
  // both values together when the dates move on (the full-time count passes
  // three years in January 2027).
  experienceAsOf: "2026-12-21",
  experienceYears: {
    professional: "Nearly 3",
    professionalInline: "nearly 3",
    reactNative: "2.5+",
  },
  location: "Thiruchengode, Tamil Nadu, India",
  availability: "Available for new opportunities",
  email: "aakash4367595@gmail.com",
  education: {
    degree: "B.E. Computer Science and Engineering",
    institution: "Adithya Institute of Technology",
    period: "July 2019 - May 2023",
    note: "CGPA: 8.18",
  },
  social: {
    github: { label: "GitHub", url: "https://github.com/Aakash-Srinivasan" },
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/aakash-srinivasan-9258b2257/",
    },
    medium: { label: "Medium", url: "https://medium.com/@aakash4367595" },
    instagram: {
      label: "Instagram",
      url: "https://www.instagram.com/_.aakash_srinivasan._/",
    },
  },
};

// GitHub accounts shown in the activity section on the About page. The
// contribution calendars are fetched live for each username; nothing is
// stored or edited here. Only public contributions are counted unless the
// account has "Include private contributions" turned on in its profile.
export const githubAccounts = [
  {
    id: "personal",
    title: "Personal Development",
    username: "Aakash-Srinivasan",
    badge: "Personal",
    url: "https://github.com/Aakash-Srinivasan",
  },
  {
    id: "professional",
    title: "Professional Development",
    username: "AakashAITReactNative",
    badge: "Work",
    url: "https://github.com/AakashAITReactNative",
  },
];

export const companies = {
  appInnovation: {
    name: "App Innovation Technologies",
    city: "Coimbatore",
    url: "https://www.aitechindia.com",
  },
  plattr: {
    name: "Plattr Tech Studio",
    city: "Madurai",
    url: "https://www.plattrtechstudio.com",
  },
  anjane: {
    name: "Anjane Technologies",
    city: "Chennai",
    url: "https://anjane.tech/",
  },
  pratian: {
    name: "PRATIAN Technologies",
    city: "Bengaluru",
    url: null,
  },
};
