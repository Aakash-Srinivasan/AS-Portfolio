import seo from "../data/seo.json";
import person from "../data/person.json";
import { profile, RESUME_PDF_PATH } from "../data/profile";
import { projects, clientProjects, personalProjects } from "../data/projects";
import { articles, ARTICLE_CATEGORIES, plannedArticleTopics } from "../data/articles";
import { caseStudies } from "../data/caseStudies";
import { experience, allRoles, fullTimeRoles, fullTimeMonthsAsOf } from "../data/experience";
import { labEntries } from "../data/lab";
import { skillGroups } from "../data/skills";
import { telemedix } from "../data/telemedix";
import { achievements, heroStats, stats, verifiedMetrics } from "../data/achievements";

// The original Medium URLs from before the redesign. Every one must still be
// linked, unchanged.
const ORIGINAL_ARTICLE_URLS = [
  "https://medium.com/@aakash4367595/from-beginner-to-builder-how-i-created-a-funny-react-native-app-and-leveled-up-my-skills-8aeafa4e8f23",
  "https://medium.com/@aakash4367595/no-backend-no-problem-use-telegram-bots-to-get-real-time-feedback-in-react-native-8ff9699a6b7d",
  "https://medium.com/@aakash4367595/swipe-cry-repeat-my-journey-with-react-native-reanimated-3-fbeb9596683e",
  "https://medium.com/@aakash4367595/offline-first-architecture-in-react-native-building-a-bulletproof-expense-tracker-2eae8be4ded3",
  "https://medium.com/@aakash4367595/drafter-a-beautiful-notes-app-with-dynamic-theming-custom-fonts-animations-in-react-native-074d9aaab483",
  "https://medium.com/@aakash4367595/building-a-reliable-medication-reminder-app-with-expo-my-journey-using-notifications-and-3ad8a187d1b9",
  "https://medium.com/@aakash4367595/from-developer-to-tester-how-i-automated-my-app-with-maestro-the-easy-way-386c43e7b0c4",
];

const ORIGINAL_PROJECT_LINKS = {
  "pro-scanner-lite": [
    "https://github.com/Guru-Pravin/Proscanner-lite#",
    "https://play.google.com/store/apps/details?id=com.proscannerlite",
  ],
  "pro-scanner": ["https://github.com/Aakash-Srinivasan/pro-scanner"],
  "cupids-lab": ["https://github.com/Aakash-Srinivasan/valentine"],
  swipes: ["https://github.com/Aakash-Srinivasan/swipeUI"],
  "expense-tracker": [
    "https://github.com/Aakash-Srinivasan/Expense-Tracker",
    "https://medium.com/@aakash4367595/offline-first-architecture-in-react-native-building-a-bulletproof-expense-tracker-2eae8be4ded3",
  ],
  drafter: ["https://github.com/Aakash-Srinivasan/writer"],
  healtime: ["https://github.com/Aakash-Srinivasan/Medic.git"],
  actavivo: ["https://actavivo.net/"],
  telemedix: ["https://telemedix.net/"],
};

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

const collectStrings = (value, found = []) => {
  if (typeof value === "string") found.push(value);
  else if (Array.isArray(value)) value.forEach((item) => collectStrings(item, found));
  else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectStrings(item, found));
  }
  return found;
};

const projectLinks = (project) => Object.values(project.links || {});

describe("portfolio content", () => {
  test("counts match the verified portfolio facts", () => {
    expect(clientProjects).toHaveLength(6);
    expect(personalProjects).toHaveLength(6);
    expect(articles).toHaveLength(7);
    expect(stats).toMatchObject({ clientProjects: 6, personalProjects: 6, articles: 7 });
  });

  test("hero stats are derived from the data, not hard-coded", () => {
    const byId = Object.fromEntries(heroStats.map((stat) => [stat.id, stat.value]));
    expect(byId.client).toBe(String(clientProjects.length));
    expect(byId.personal).toBe(String(personalProjects.length));
    expect(heroStats).toHaveLength(4);
  });

  test("experience figures match the owner-supplied totals", () => {
    expect(profile.experienceYears).toEqual({
      professional: "Nearly 3",
      professionalInline: "nearly 3",
      reactNative: "2.5+",
    });
    const byId = Object.fromEntries(heroStats.map((stat) => [stat.id, stat.value]));
    expect(byId.experience).toBe("Nearly 3");
    expect(byId["react-native"]).toBe("2.5+");
  });

  test("no unverified metrics are published", () => {
    expect(verifiedMetrics).toEqual([]);
    const text = collectStrings([achievements, telemedix, caseStudies]).join(" ");
    expect(text).not.toMatch(/\b\d+(\.\d+)?\s?%/);
    expect(text).not.toMatch(/\bactive users\b|\brevenue\b|\bcrash-free\b|\btest coverage\b/i);
  });

  test("does not claim compliance certification", () => {
    const text = collectStrings([projects, telemedix, caseStudies, achievements, profile]).join(" ");
    expect(text).not.toMatch(/HIPAA[- ](compliant|certified|oriented|ready)/i);
    expect(text).not.toMatch(/\bcertified\b/i);
  });

  test("contains no emoji", () => {
    const strings = collectStrings([
      profile, projects, articles, caseStudies, experience, labEntries, skillGroups, telemedix, achievements,
    ]);
    expect(strings.filter((value) => EMOJI.test(value))).toEqual([]);
  });

  test("every original Medium article link is preserved exactly", () => {
    const urls = articles.map((article) => article.url);
    ORIGINAL_ARTICLE_URLS.forEach((url) => expect(urls).toContain(url));
  });

  test("every original project link is preserved exactly", () => {
    Object.entries(ORIGINAL_PROJECT_LINKS).forEach(([slug, expected]) => {
      const project = projects.find((item) => item.slug === slug);
      expect(project).toBeDefined();
      expected.forEach((url) => expect(projectLinks(project)).toContain(url));
    });
  });

  test("all external links use https", () => {
    const links = [
      ...projects.flatMap(projectLinks),
      ...articles.map((article) => article.url),
      ...Object.values(profile.social).map((item) => item.url),
    ];
    links.forEach((url) => expect(url).toMatch(/^https:\/\//));
  });

  test("slugs and ids are unique", () => {
    const unique = (list) => new Set(list).size === list.length;
    expect(unique(projects.map((p) => p.slug))).toBe(true);
    expect(unique(articles.map((a) => a.id))).toBe(true);
    expect(unique(caseStudies.map((c) => c.slug))).toBe(true);
    expect(unique(labEntries.map((l) => l.id))).toBe(true);
  });

  test("article categories come from the supported list", () => {
    articles.forEach((article) => {
      article.categories.forEach((category) => expect(ARTICLE_CATEGORIES).toContain(category));
    });
  });

  test("planned topics are not presented as published articles", () => {
    const titles = articles.map((article) => article.title);
    plannedArticleTopics.forEach((topic) => expect(titles).not.toContain(topic));
  });

  test("every case study follows the full template", () => {
    expect(caseStudies).toHaveLength(5);
    caseStudies.forEach((study) => {
      ["overview", "problem", "contribution", "challenges", "solution", "diagram",
        "code", "technologies", "outcomes", "boundaries", "lessons"].forEach((field) => {
        expect(study[field]).toBeTruthy();
      });
      expect(study.solution.steps.length).toBeGreaterThan(0);
      expect(study.diagram.steps.length).toBeGreaterThan(1);
    });
  });

  test("every case study is linked from TeleMedix and exists", () => {
    telemedix.caseStudies.forEach((slug) => {
      expect(caseStudies.map((c) => c.slug)).toContain(slug);
    });
  });

  test("the profile exposes only the verified contact methods", () => {
    expect(profile.email).toBe("aakash4367595@gmail.com");
    expect(Object.keys(profile.social).sort()).toEqual(["github", "instagram", "linkedin", "medium"]);
  });
});

describe("employment history", () => {
  test("matches the owner-supplied roles and dates, most recent first", () => {
    expect(
      allRoles.map((role) => [
        role.company.name,
        role.title,
        role.type,
        role.period,
        role.location,
      ])
    ).toEqual([
      [
        "App Innovation Technologies",
        "React Native Developer",
        "Full-time",
        "May 2025 - Present",
        "Coimbatore, Tamil Nadu, India",
      ],
      [
        "Plattr Tech Studio",
        "React Native Developer",
        "Full-time",
        "January 2024 - May 2025",
        "Madurai, Tamil Nadu, India",
      ],
      [
        "PRATIAN Technologies",
        "Software Development Intern",
        "Internship",
        "June 2023 - December 2023",
        "Bengaluru, Karnataka, India",
      ],
    ]);
  });

  test("Plattr is a single employment entry with one role", () => {
    const plattr = experience.filter((employer) => employer.company.name === "Plattr Tech Studio");
    expect(plattr).toHaveLength(1);
    expect(plattr[0].period).toBe("January 2024 - May 2025");
    expect(plattr[0].roles).toHaveLength(1);
    expect(plattr[0].roles[0].department).toBe("Research & Development");
  });

  test("no Full Stack Developer employment or transition is published", () => {
    expect(allRoles.some((role) => /full[- ]?stack/i.test(role.title))).toBe(false);
    const text = collectStrings([profile, experience, achievements]).join(" ");
    expect(text).not.toMatch(/full[- ]?stack/i);
    expect(text).not.toMatch(/December 2023 - June 2024|June 2024 - May 2025|July 2023/);
  });

  test("the internship starts in June 2023 and is kept out of full-time totals", () => {
    const intern = allRoles.find((role) => role.type === "Internship");
    expect(intern.startDate).toBe("2023-06");
    expect(intern.period).toBe("June 2023 - December 2023");
    expect(fullTimeRoles).toHaveLength(2);
    expect(fullTimeRoles.every((role) => role.type === "Full-time")).toBe(true);
    // Counting from the internship would add six months; the full-time count must not.
    const asOf = new Date(profile.experienceAsOf);
    expect(fullTimeMonthsAsOf(asOf)).toBe(35);
  });

  test("experience wording never claims more than full-time employment supports", () => {
    const months = fullTimeMonthsAsOf(new Date(profile.experienceAsOf));
    // Below 36 months, so the site says "nearly 3" and not "3" or "3+".
    expect(months).toBeLessThan(36);
    expect(months).toBeGreaterThanOrEqual(33);
    expect(profile.experienceYears.professional).toBe("Nearly 3");
    const text = collectStrings([profile, achievements]).join(" ");
    expect(text).not.toMatch(/(?<!nearly )(?<!Nearly )\b3\+? years of (professional|software)/i);
  });

  test("Plattr experience lists the supplied technologies", () => {
    const plattr = allRoles.find((role) => role.id === "plattr-react-native");
    expect(plattr.technologies).toEqual([
      "React Native",
      "Expo",
      "TypeScript",
      "JavaScript",
      "Redux",
      "REST APIs",
      "NativeWind",
    ]);
    expect(plattr.responsibilities).toHaveLength(4);
  });

  test("education dates are correct", () => {
    expect(profile.education.degree).toBe("B.E. Computer Science and Engineering");
    expect(profile.education.institution).toBe("Adithya Institute of Technology");
    expect(profile.education.period).toBe("July 2019 - May 2023");
  });

  test("does not publish a residential address or phone number", () => {
    const text = collectStrings([profile, experience, projects, articles]).join(" ");
    expect(text).not.toMatch(/chinnamarriyamman|637\s?209|devanakurichi|9994714723/i);
  });

  test("does not describe all experience as mobile-only", () => {
    const text = collectStrings([profile, achievements]).join(" ");
    expect(text).not.toMatch(/3\+? years of professional mobile/i);
  });
});

describe("resume download", () => {
  // A missing file is not a build error: the host answers with the app shell and
  // visitors see "Page Not Found". This catches a deleted or renamed PDF.
  test("the linked PDF exists under public/ with the same name and is a PDF", () => {
    const fs = require("fs");
    const path = require("path");
    const folder = path.join(process.cwd(), "public", path.dirname(RESUME_PDF_PATH));
    // readdirSync compares names exactly, even on a case-insensitive disk.
    expect(fs.readdirSync(folder)).toContain(path.basename(RESUME_PDF_PATH));
    const file = fs.readFileSync(path.join(folder, path.basename(RESUME_PDF_PATH)));
    expect(file.subarray(0, 5).toString()).toBe("%PDF-");
  });
});

describe("SEO data", () => {
  const paths = seo.routes.map((route) => route.path);

  test("covers every static route, project, and case study", () => {
    ["/", "/experience", "/projects", "/case-studies", "/engineering-lab", "/articles", "/resume", "/contact", "/about"]
      .forEach((path) => expect(paths).toContain(path));
    projects.forEach((project) => expect(paths).toContain(`/projects/${project.slug}`));
    caseStudies.forEach((study) => expect(paths).toContain(`/case-studies/${study.slug}`));
  });

  test("has no entries for routes that do not exist", () => {
    const known = new Set([
      "/", "/experience", "/projects", "/case-studies", "/engineering-lab", "/articles",
      "/resume", "/contact", "/about",
      ...projects.map((project) => `/projects/${project.slug}`),
      ...caseStudies.map((study) => `/case-studies/${study.slug}`),
    ]);
    paths.forEach((path) => expect(known.has(path)).toBe(true));
  });

  test("titles and descriptions are unique and a sensible length", () => {
    const titles = seo.routes.map((route) => route.title);
    const descriptions = seo.routes.map((route) => route.description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    seo.routes.forEach((route) => {
      expect(route.title.length).toBeLessThanOrEqual(75);
      expect(route.description.length).toBeGreaterThan(50);
      expect(route.description.length).toBeLessThanOrEqual(160);
    });
  });

  test("home page copy matches the requested title", () => {
    const home = seo.routes.find((route) => route.path === "/");
    expect(home.title).toBe("Aakash Srinivasan | React Native Mobile Engineer");
    expect(home.description).toMatch(
      /^React Native Mobile Engineer with nearly 3 years of software experience, including 2\.5\+ years/
    );
    expect(home.description).not.toMatch(/3\+ years/);
    expect(person.description).toBe(home.description);
  });

  test("structured data links match the profile", () => {
    expect(person.sameAs).toEqual(
      [profile.social.github.url, profile.social.linkedin.url, profile.social.medium.url]
    );
    expect(person.jobTitle).toBe(profile.title);
  });
});
