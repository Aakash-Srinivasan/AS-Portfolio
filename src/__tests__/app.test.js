/* Metadata tests read <head> elements, which Testing Library has no query for. */
/* eslint-disable testing-library/no-node-access, testing-library/prefer-find-by */
import React from "react";
import { render, screen, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import seo from "../data/seo.json";

const renderAt = (path) => {
  window.history.pushState({}, "", path);
  return render(<App />);
};

const headingNamed = (name) => screen.findByRole("heading", { level: 1, name });

describe("routing", () => {
  test("home page shows the permanent professional title and primary actions", async () => {
    renderAt("/");
    expect(await headingNamed("Aakash Srinivasan")).toBeInTheDocument();
    expect(screen.getAllByText("React Native Mobile Engineer").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /explore my work/i })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: "Download Resume" })).toHaveAttribute(
      "href",
      "/resume/Aakash-Srinivasan-CV.pdf"
    );
    expect(screen.getByRole("link", { name: /contact me/i })).toHaveAttribute("href", "/contact");
  });

  test("primary navigation exposes all eight sections", async () => {
    renderAt("/");
    await headingNamed("Aakash Srinivasan");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    const labels = within(nav).getAllByRole("link").map((link) => link.textContent);
    expect(labels).toEqual([
      "Home", "Experience", "Projects", "Case Studies", "Engineering Lab", "Articles", "Resume", "Contact",
    ]);
  });

  test("the legacy /project route redirects to /projects", async () => {
    renderAt("/project");
    expect(await headingNamed("Selected work")).toBeInTheDocument();
    expect(window.location.pathname).toBe("/projects");
  });

  test("navigating with the menu loads a lazy page", async () => {
    renderAt("/");
    await headingNamed("Aakash Srinivasan");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    await userEvent.click(within(nav).getByRole("link", { name: "Experience" }));
    expect(await headingNamed("Professional experience")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Software Development Intern" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /Full Stack/ })).not.toBeInTheDocument();
  });

  test("the TeleMedix case study renders its ten sections and the architecture caveat", async () => {
    renderAt("/projects/telemedix");
    expect(await headingNamed("TeleMedix")).toBeInTheDocument();
    const sections = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(sections).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/^1\. Project overview/),
        expect.stringMatching(/^2\. My role and responsibilities/),
        expect.stringMatching(/^3\. Core application modules/),
        expect.stringMatching(/^4\. Technical challenges/),
        expect.stringMatching(/^5\. Technical solutions/),
        expect.stringMatching(/^6\. Technology stack/),
        expect.stringMatching(/^7\. Mobile application architecture/),
        expect.stringMatching(/^8\. Quality assurance and security/),
        expect.stringMatching(/^9\. Verified outcomes/),
        expect.stringMatching(/^10\. Professional lessons learned/),
      ])
    );
    expect(screen.getByText(/not a verified internal system diagram/i)).toBeInTheDocument();
  });

  test("a generic project page renders from data", async () => {
    renderAt("/projects/wim-cart");
    expect(await headingNamed("Wim Cart")).toBeInTheDocument();
    expect(screen.getByText(/source code is private due to client confidentiality/i)).toBeInTheDocument();
  });

  test("each case study renders every template section", async () => {
    renderAt("/case-studies/dynamic-ai-ui");
    expect(await headingNamed("Dynamic AI-Driven Mobile Interfaces")).toBeInTheDocument();
    [
      "Overview", "Problem statement", "My contribution", "Technical challenges", "Solution approach",
      "Workflow diagram", "Technologies used", "Verified outcomes", "Lessons learned",
    ].forEach((name) => {
      expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
    });
  });

  test("unknown routes show a not-found page instead of redirecting", async () => {
    renderAt("/definitely-not-a-page");
    expect(await headingNamed("Page not found")).toBeInTheDocument();
    expect(window.location.pathname).toBe("/definitely-not-a-page");
  });

  test("an unknown project slug shows not-found", async () => {
    renderAt("/projects/does-not-exist");
    expect(await headingNamed("Page not found")).toBeInTheDocument();
  });
});

describe("page content", () => {
  test("projects can be filtered by category", async () => {
    renderAt("/projects");
    await headingNamed("Selected work");
    await userEvent.click(screen.getByRole("button", { name: "Healthcare" }));
    const filtered = await screen.findByRole("heading", { level: 2, name: /Healthcare/ });
    expect(filtered).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "TeleMedix" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "HealTime" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3, name: "Wim Cart" })).not.toBeInTheDocument();
  });

  test("articles keep their original Medium links and can be filtered", async () => {
    renderAt("/articles");
    await headingNamed("Technical writing");
    const links = screen.getAllByRole("link", { name: /^Read article:/i });
    expect(links).toHaveLength(7);
    links.forEach((link) => expect(link.getAttribute("href")).toMatch(/^https:\/\/medium\.com\/@aakash4367595\//));
    expect(links[0].getAttribute("href")).toContain("offline-first-architecture");
    expect(links[1].getAttribute("href")).toContain("automated-my-app-with-maestro");
    await userEvent.click(screen.getByRole("button", { name: "Testing" }));
    expect(screen.getAllByRole("link", { name: /^Read article:/i })).toHaveLength(1);
  });

  test("planned article topics are clearly marked as unpublished", async () => {
    renderAt("/articles");
    await headingNamed("Technical writing");
    expect(screen.getByRole("heading", { name: "Planned topics" })).toBeInTheDocument();
    expect(screen.getByText(/these are not published yet/i)).toBeInTheDocument();
  });

  test("resume page offers the PDF download and a readable HTML resume", async () => {
    renderAt("/resume");
    await headingNamed("Resume");
    expect(screen.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
      "href",
      "/resume/Aakash-Srinivasan-CV.pdf"
    );
    expect(screen.getByRole("link", { name: "https://www.linkedin.com/in/aakash-srinivasan-9258b2257/" })).toBeInTheDocument();
    expect(screen.queryByText(/chinnamarriyamman|637 209|9994714723/i)).not.toBeInTheDocument();
    expect(screen.getByText("PRATIAN Technologies")).toBeInTheDocument();
    expect(screen.getByText("July 2019 - May 2023")).toBeInTheDocument();
  });

  test("contact page does not present a form that cannot send", async () => {
    renderAt("/contact");
    await headingNamed("Let us talk");
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /send an email/i })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:aakash4367595@gmail\.com/)
    );
  });

  test("experience page shows Plattr as one React Native role with the official dates", async () => {
    renderAt("/experience");
    await headingNamed("Professional experience");
    const employers = screen.getAllByRole("article");
    // Three employers plus the Education card.
    expect(employers).toHaveLength(4);
    const plattr = employers.find((card) => /Plattr Tech Studio/.test(card.textContent));
    expect(within(plattr).getByRole("heading", { level: 3, name: "React Native Developer" })).toBeInTheDocument();
    expect(within(plattr).getAllByRole("heading", { level: 3 }).filter((h) => /Developer/.test(h.textContent))).toHaveLength(1);
    expect(plattr).not.toHaveTextContent(/Full Stack/);
    expect(plattr).toHaveTextContent("January 2024 - May 2025");
    expect(plattr).toHaveTextContent("Full-time, Research & Development");
    expect(plattr).toHaveTextContent("Madurai, Tamil Nadu, India");
    expect(plattr).toHaveTextContent("Technologies: React Native, Expo, TypeScript, JavaScript, Redux, REST APIs, NativeWind");
    const pratian = employers.find((card) => /PRATIAN/.test(card.textContent));
    expect(pratian).toHaveTextContent("Software Development Intern");
    expect(pratian).toHaveTextContent("Internship");
    expect(pratian).toHaveTextContent("June 2023 - December 2023");
    expect(pratian).toHaveTextContent("Bengaluru, Karnataka, India");
  });

  test("Expense Tracker has its own page with repository and article links", async () => {
    renderAt("/projects/expense-tracker");
    expect(await headingNamed("Expense Tracker")).toBeInTheDocument();
    expect(
      within(screen.getByRole("complementary", { name: "Project facts" })).getByRole("link", { name: /^GitHub/ })
    ).toHaveAttribute("href", "https://github.com/Aakash-Srinivasan/Expense-Tracker");
    expect(screen.getByRole("link", { name: /read the article/i })).toHaveAttribute(
      "href",
      expect.stringContaining("offline-first-architecture-in-react-native")
    );
  });

  test("Pro Scanner and Pro Scanner Lite stay distinct, with the collaborator credit", async () => {
    renderAt("/projects/pro-scanner-lite");
    expect(await headingNamed("Pro Scanner Lite")).toBeInTheDocument();
    expect(screen.getByText(/collaborator's GitHub account/i)).toBeInTheDocument();
    expect(screen.getByText(/Pro Scanner, below, is my separate personal project/i)).toBeInTheDocument();
  });

  test("TeleMedix separates platform capabilities from my contribution and has section navigation", async () => {
    renderAt("/projects/telemedix");
    await headingNamed("TeleMedix");
    expect(screen.getByText("The platform (built by a team)")).toBeInTheDocument();
    expect(screen.getByText("My contribution (mobile team member)")).toBeInTheDocument();
    const toc = screen.getByRole("navigation", { name: "On this page" });
    expect(within(toc).getAllByRole("link")).toHaveLength(10);
    ["AI integration", "Native SDKs", "Mobile security", "Healthcare data", "Telehealth", "Build automation"].forEach(
      (name) => expect(screen.getByText(name)).toBeInTheDocument()
    );
  });

  test("case study navigation links to the correct neighbours", async () => {
    renderAt("/case-studies/mobile-security");
    await headingNamed("Securing a Healthcare Mobile Application");
    const pager = screen.getByRole("navigation", { name: "Case study navigation" });
    const links = within(pager).getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", "/case-studies/dynamic-ai-ui");
    expect(links[1]).toHaveAttribute("href", "/case-studies/native-payment-integration");
  });

  test("case study code can be copied and is labelled as illustrative", async () => {
    const writeText = jest.fn().mockResolvedValue();
    Object.defineProperty(window.navigator, "clipboard", { value: { writeText }, configurable: true });
    Object.defineProperty(window, "isSecureContext", { value: true, configurable: true });
    renderAt("/case-studies/dynamic-ai-ui");
    await headingNamed("Dynamic AI-Driven Mobile Interfaces");
    expect(screen.getByText("Illustrative example")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /^Copy tsx code/ }));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(await screen.findByText("Code copied to the clipboard.")).toBeInTheDocument();
  });

  test("About page shows the portrait and the corrected history", async () => {
    renderAt("/about");
    await headingNamed("Background and expertise");
    expect(screen.getByRole("img", { name: "Portrait of Aakash Srinivasan" })).toBeInTheDocument();
    expect(screen.getByText(/nearly 3 years of professional experience, including 2\.5\+ years of cross-platform mobile development/)).toBeInTheDocument();
    expect(screen.queryByText(/Full\s?Stack Developer/)).not.toBeInTheDocument();
    expect(screen.getByText(/software development internship at PRATIAN Technologies/)).toBeInTheDocument();
  });

  test("Home is compact: four stats and the primary actions come first", async () => {
    renderAt("/");
    await headingNamed("Aakash Srinivasan");
    expect(screen.getByText("Years of React Native development")).toBeInTheDocument();
    expect(screen.queryByText("Engineering highlights")).not.toBeInTheDocument();
    expect(screen.getByText(/React Native Developer, App Innovation Technologies/)).toBeInTheDocument();
  });
});

describe("document metadata", () => {
  test.each([
    ["/", "Aakash Srinivasan | React Native Mobile Engineer"],
    ["/projects", "Projects | Aakash Srinivasan"],
    ["/projects/telemedix", "TeleMedix: AI-enabled Digital Healthcare Platform | Aakash Srinivasan"],
    ["/case-studies/mobile-security", "Securing a Healthcare Mobile Application | Case Study"],
  ])("%s sets its own title, description and canonical URL", async (path, title) => {
    renderAt(path);
    await waitFor(() => expect(document.title).toBe(title));
    const route = seo.routes.find((item) => item.path === path);
    expect(document.querySelector('meta[name="description"]').getAttribute("content")).toBe(route.description);
    expect(document.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(
      `${seo.siteUrl}${path === "/" ? "/" : path}`
    );
  });

  test("unknown routes are marked noindex", async () => {
    renderAt("/nope");
    await waitFor(() => expect(document.title).toMatch(/Page not found/));
    expect(document.querySelector('meta[name="robots"]').getAttribute("content")).toMatch(/noindex/);
  });

  test("only the home page carries Person structured data", async () => {
    const { unmount } = renderAt("/");
    await waitFor(() => expect(document.getElementById("ld-person")).not.toBeNull());
    expect(JSON.parse(document.getElementById("ld-person").textContent)["@type"]).toBe("Person");
    unmount();
    renderAt("/contact");
    await waitFor(() => expect(document.getElementById("ld-person")).toBeNull());
  });
});
