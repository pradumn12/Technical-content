import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { renderMermaidSVG } from "beautiful-mermaid";
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
function diagrams() {
  return (tree) => {
    function walk(n) {
      if (n.lang === "mermaid") {
        const svg = renderMermaidSVG(n.value, {
          bg: "#faf9f5",
          fg: "#292824",
          accent: "#ac351a",
          font: "Arial",
        });
        const name = createHash("sha256").update(svg).digest("hex") + ".svg";
        mkdirSync("public/figures", { recursive: true });
        writeFileSync(
          "public/figures/" + name,
          svg.replace(/@import [^;]+.*display=swap.*;/g, ""),
        );
        Object.assign(n, {
          type: "html",
          value:
            '<img src="/figures/' +
            name +
            '" alt="' +
            (n.meta || "Diagram").replace(/[<>&"]/g, "") +
            '">',
        });
      }
      n.children?.forEach(walk);
    }
    walk(tree);
  };
}
export default defineConfig({
  base: process.argv.includes("dev") ? "/" : "/Technical-content",
  site: "https://pradumn12.github.io",
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [diagrams],
    shikiConfig: { theme: "github-dark" },
  },
});
