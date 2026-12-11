import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const dist = resolve(root, "dist");
const pages = [
  { path: "/", file: "index.html" },
  { path: "/en", file: "en/index.html" },
  { path: "/404", file: "404.html" },
];

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function attribute(markup, name) {
  return markup.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

function localTargetExists(target) {
  const url = new URL(target, "https://llucbosch.com");
  const relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  const candidates = url.pathname === "/"
    ? ["index.html"]
    : [relativePath, `${relativePath}.html`, `${relativePath}/index.html`];

  return candidates.some((candidate) => existsSync(resolve(dist, candidate)));
}

const loadedPages = await Promise.all(
  pages.map(async (page) => ({ ...page, html: await readFile(resolve(dist, page.file), "utf8") })),
);

const retiredProject = /neon\s+led|neonweb|neonledspain|futmondo/i;
const infrastructure = /\b(?:\d{1,3}\.){3}\d{1,3}\b|\/srv\/|\blocalhost\b/i;

for (const page of loadedPages) {
  const ids = new Set([...page.html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const links = [...page.html.matchAll(/<(?:a|link)\b[^>]*\bhref="([^"]+)"[^>]*>/g)];
  const markup = page.html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const visibleText = markup.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  assert(!infrastructure.test(visibleText), `${page.file} exposes infrastructure details.`);
  assert(!retiredProject.test(visibleText), `${page.file} mentions a retired project.`);

  for (const [, href] of links) {
    assert(href.trim(), `${page.file} contains an empty link.`);
    assert(!retiredProject.test(href), `${page.file} links to a retired project: ${href}`);

    if (href.startsWith("#")) {
      assert(ids.has(href.slice(1)), `${page.file} points to a missing anchor: ${href}`);
      continue;
    }

    if (href.startsWith("mailto:")) {
      assert(/^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/.test(href), `${page.file} contains an invalid email link.`);
      continue;
    }

    const url = new URL(href, "https://llucbosch.com");
    if (url.origin === "https://llucbosch.com") {
      assert(localTargetExists(href), `${page.file} points to a missing local resource: ${href}`);
    }
  }

  for (const match of page.html.matchAll(/<a\b[^>]*>/g)) {
    const anchor = match[0];
    if (attribute(anchor, "target") !== "_blank") continue;

    const rel = new Set((attribute(anchor, "rel") ?? "").split(/\s+/));
    assert(rel.has("noopener") && rel.has("noreferrer"), `External link is missing rel protection: ${anchor}`);
  }
}

const [homepage, englishHomepage] = loadedPages.map(({ html }) => html);
for (const requiredHref of [
  "#ia",
  "#proyectos",
  "#experiencia",
  "#contacto",
  "/cv-lluc-bosch-ramis.pdf",
  "mailto:lluc.bosch@gmail.com",
  "https://www.linkedin.com/in/lluc-bosch-ramis-80959b213/",
  "https://github.com/lluc898",
  "https://github.com/lluc898/nomads",
  "https://viajes.llucbosch.com",
  "https://github.com/lluc898/nomads/issues/25",
  "https://github.com/lluc898/nomads/pull/31",
  "https://github.com/lluc898/portfolio/pull/8",
  "https://github.com/lluc898/portfolio/blob/main/.github/workflows/ci.yml",
  "https://github.com/lluc898/portfolio/pulls?q=is%3Apr+is%3Amerged",
  "https://github.com/lluc898/nomads/pulls?q=is%3Apr+is%3Amerged",
]) {
  assert(homepage.includes(`href="${requiredHref}"`), `Required conversion link is missing: ${requiredHref}`);
  assert(englishHomepage.includes(`href="${requiredHref}"`), `Required English conversion link is missing: ${requiredHref}`);
}

assert(
  /<a\b[^>]*href="\/cv-lluc-bosch-ramis\.pdf"[^>]*download[^>]*>/.test(homepage),
  "The CV link must retain its download behavior.",
);
assert(
  /<a\b[^>]*href="\/cv-lluc-bosch-ramis\.pdf"[^>]*download[^>]*>/.test(englishHomepage),
  "The English CV link must retain its download behavior.",
);
assert(homepage.includes('href="/en"'), "The Spanish page must link to the English version.");
assert(englishHomepage.includes('href="/"'), "The English page must link to the Spanish version.");

console.log("Link and CTA validation passed.");
