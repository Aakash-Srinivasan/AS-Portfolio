import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import seo from "../data/seo.json";
import person from "../data/person.json";

const routesByPath = new Map(seo.routes.map((route) => [route.path, route]));

export const normalizePath = (pathname) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function syncStructuredData(enabled) {
  const id = "ld-person";
  const existing = document.getElementById(id);
  if (!enabled) {
    if (existing) existing.remove();
    return;
  }
  const element = existing || document.createElement("script");
  element.id = id;
  element.type = "application/ld+json";
  element.textContent = JSON.stringify(person);
  if (!existing) document.head.appendChild(element);
}

// Updates the document head from src/data/seo.json whenever the route changes.
// The same file drives the post-build step that writes per-route HTML, so
// crawlers that do not run JavaScript see the same metadata.
export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalizePath(pathname);
    const route = routesByPath.get(path);
    const found = Boolean(route);

    const title = found ? route.title : `Page not found | ${seo.siteName}`;
    const description = found
      ? route.description
      : "The page you are looking for does not exist.";
    const url = `${seo.siteUrl}${path === "/" ? "/" : path}`;
    const image = `${seo.siteUrl}${seo.defaultImage}`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", found ? "index, follow" : "noindex, follow");
    upsertCanonical(url);

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);

    syncStructuredData(path === "/");
  }, [pathname]);
}
