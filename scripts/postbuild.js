/* eslint-disable no-console */
// Runs after `react-scripts build`. The app is a client-rendered SPA, so this
// step writes a copy of index.html for every route with that route's title,
// description, canonical URL, and social tags already in the head, and
// generates sitemap.xml. Crawlers and link previews that do not execute
// JavaScript therefore see the right metadata. Page content itself is still
// rendered in the browser.
//
// Source of truth: src/data/seo.json (also used by the runtime hook) and
// src/data/person.json (structured data for the home page).

const fs = require("fs");
const path = require("path");
const { checkResume } = require("./checkResume");

const root = path.resolve(__dirname, "..");
const buildDir = path.join(root, "build");

// First, so a bad resume fails the build before anything else is written.
const resume = checkResume(root, buildDir);
console.log(`postbuild: resume OK (${resume.resumePath}, ${resume.bytes} bytes)`);

const seo = JSON.parse(fs.readFileSync(path.join(root, "src/data/seo.json"), "utf8"));
const person = JSON.parse(fs.readFileSync(path.join(root, "src/data/person.json"), "utf8"));
const template = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");

const escapeAttribute = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const escapeText = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const replaceOnce = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) {
    throw new Error(`postbuild: could not find ${label} in build/index.html`);
  }
  return html.replace(pattern, () => replacement);
};

const metaPattern = (attribute, key) =>
  new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/?>`);

const setMeta = (html, attribute, key, value) =>
  replaceOnce(
    html,
    metaPattern(attribute, key),
    `<meta ${attribute}="${key}" content="${escapeAttribute(value)}"/>`,
    `${attribute}="${key}"`
  );

function renderRoute(route) {
  const url = `${seo.siteUrl}${route.path === "/" ? "/" : route.path}`;
  const image = `${seo.siteUrl}${seo.defaultImage}`;
  let html = template;

  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeText(route.title)}</title>`, "<title>");
  html = setMeta(html, "name", "description", route.description);
  html = setMeta(html, "name", "robots", "index, follow");
  html = replaceOnce(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttribute(url)}"/>`,
    "canonical link"
  );
  html = setMeta(html, "property", "og:title", route.title);
  html = setMeta(html, "property", "og:description", route.description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:image", image);
  html = setMeta(html, "name", "twitter:title", route.title);
  html = setMeta(html, "name", "twitter:description", route.description);
  html = setMeta(html, "name", "twitter:image", image);

  if (route.path === "/") {
    const json = JSON.stringify(person).replace(/</g, "\\u003c");
    html = replaceOnce(
      html,
      /<\/head>/,
      `<script type="application/ld+json" id="ld-person">${json}</script></head>`,
      "</head>"
    );
  }
  return html;
}

let written = 0;
for (const route of seo.routes) {
  const html = renderRoute(route);
  const target =
    route.path === "/"
      ? path.join(buildDir, "index.html")
      : path.join(buildDir, route.path.replace(/^\//, ""), "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
  written += 1;
}

const urls = seo.routes
  .map(
    (route) =>
      `  <url>\n    <loc>${escapeText(seo.siteUrl + (route.path === "/" ? "/" : route.path))}</loc>\n    <priority>${route.priority || "0.5"}</priority>\n  </url>`
  )
  .join("\n");

fs.writeFileSync(
  path.join(buildDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

console.log(`postbuild: wrote ${written} route pages and sitemap.xml`);
