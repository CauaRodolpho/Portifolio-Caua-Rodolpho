import { readFileSync, writeFileSync, existsSync, unlinkSync } from "node:fs";
import { loadEnv } from "vite";
const site = process.env.VITE_SITE_URL || loadEnv("production", process.cwd()).VITE_SITE_URL;
if (site) {
  const base = new URL(site);
  if (!["https:", "http:"].includes(base.protocol))
    throw new Error("VITE_SITE_URL must be an HTTP(S) URL");
  const source = readFileSync("src/features/editorial/content.ts", "utf8");
  const block = source.split("export const SLUGS")[1].split("};")[0];
  const slugs = [...block.matchAll(/:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
  const escape = (s) =>
    s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
  const urls = ["/", ...slugs.map((s) => `/projetos/${s}`)]
    .map((path) => `<url><loc>${escape(new URL(path, base).href)}</loc></url>`)
    .join("");
  writeFileSync(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
  );
  writeFileSync(
    "public/robots.txt",
    `User-agent: *\nAllow: /\nSitemap: ${new URL("/sitemap.xml", base).href}\n`,
  );
} else {
  if (existsSync("public/sitemap.xml")) unlinkSync("public/sitemap.xml");
  writeFileSync("public/robots.txt", "User-agent: *\nAllow: /\n");
}
