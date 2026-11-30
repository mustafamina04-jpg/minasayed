import fs from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/CNAME");
  // Copy each project's images, except for projects marked "draft: true".
  for (const slug of fs.readdirSync("src/work")) {
    const md = `src/work/${slug}/index.md`;
    if (!fs.existsSync(md)) continue;
    if (/^draft:\s*true\s*$/m.test(fs.readFileSync(md, "utf8"))) continue;
    eleventyConfig.addPassthroughCopy(`src/work/${slug}/*.{jpg,jpeg,png,webp,gif,svg,mp4}`);
  }

  // Projects marked "draft: true" are never published.
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft) return false;
  });

  // All projects, ordered by their number (highest number = newest = top).
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("src/work/*/index.md").filter((p) => !p.data.draft).sort((a, b) => (b.data.number || 0) - (a.data.number || 0))
  );

  eleventyConfig.addFilter("upper", (s = "") => String(s).toUpperCase());
  eleventyConfig.addFilter("shortDate", (d) => {
    if (!d) return "";
    const dt = new Date(d);
    return dt.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).toUpperCase();
  });

  // Turn a YouTube or Vimeo link into an embeddable player URL.
  eleventyConfig.addFilter("embedUrl", (url = "") => {
    const yt = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
    const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
    return url;
  });

  eleventyConfig.addFilter("pad", (n) => String(n ?? "").padStart(2, "0"));
  // Silent, looping, autoplaying YouTube embed with as little YouTube interface as YouTube allows.
  eleventyConfig.addFilter("ambientUrl", (url = "") => {
    const yt = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
    if (!yt) return url;
    const id = yt[1];
    return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&rel=0&playsinline=1&disablekb=1&iv_load_policy=3&fs=0`;
  });

  eleventyConfig.addFilter("lower", (s = "") => String(s).toLowerCase());

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
  };
}
