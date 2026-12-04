import type { APIRoute } from "astro";
import { SITE } from "../includes/site";

const articles = import.meta.glob<{ frontmatter: { created: string } }>("./articles/*.md", { eager: true });

export const prerender = true;

export const GET: APIRoute = () => {
  const entries = [
    { loc: "/", priority: "1.0" },
    { loc: "/articles", priority: "0.8" },
    ...Object.entries(articles).map(([file, mod]) => ({
      loc: `/articles/${file.split("/").at(-1)!.replace(".md", "")}`,
      lastmod: new Date(mod.frontmatter.created).toISOString().slice(0, 10),
      priority: "0.6",
    })),
  ];

  const urls = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${new URL(e.loc, SITE.url).href}</loc>\n${
          "lastmod" in e ? `    <lastmod>${e.lastmod}</lastmod>\n` : ""
        }    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
