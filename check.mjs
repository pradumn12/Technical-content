import {
  readFileSync,
  writeFileSync,
  readdirSync,
  existsSync,
  unlinkSync,
  copyFileSync,
  mkdirSync,
} from "node:fs";
import { load } from "cheerio";
const used = new Set();
for (const file of readdirSync("dist", { recursive: true }).filter((f) =>
  f.endsWith(".html"),
)) {
  const path = "dist/" + file;
  const $ = load(readFileSync(path, "utf8"));
  $("article img").each((_, img) => {
    const src = $(img).attr("src").replace("/Technical-content/", "/");
    if (!$(img).attr("alt") || !src.startsWith("/"))
      throw Error(file + " needs local image and alt text");
    if (src.startsWith("/figures/")) {
      mkdirSync("dist/figures", { recursive: true });
      copyFileSync("public" + src, "dist" + src);
    }
    used.add("dist" + src);
    $(img)
      .wrap("<figure></figure>")
      .after(
        $("<figcaption><a>Open full size</a></figcaption>")
          .find("a")
          .attr("href", src)
          .end(),
      );
  });
  $("pre,table").attr("tabindex", "0");
  $("a[href],img").each((_, el) => {
    const u = new URL(
      $(el).attr("href") || $(el).attr("src"),
      "https://pradumn12.github.io/" + file,
    );
    u.pathname = u.pathname.replace(/^\/Technical-content\//, "/");
    if (
      u.hostname === "pradumn12.github.io" &&
      !existsSync(
        "dist" + u.pathname + (u.pathname.endsWith("/") ? "index.html" : ""),
      )
    )
      throw Error(file + " broken link " + u);
  });
  $("[href],[src]").each((_, el) => {
    for (const attr of ["href", "src"]) {
      const v = $(el).attr(attr);
      if (v?.startsWith("/") && !v.startsWith("/Technical-content/"))
        $(el).attr(attr, "/Technical-content" + v);
    }
  });
  writeFileSync(path, $.html());
}
for (const f of readdirSync("dist", { recursive: true })) {
  if (
    /^(figures|_astro)\/.*\.(svg|png|jpe?g|webp)$/i.test(f) &&
    !used.has("dist/" + f)
  )
    unlinkSync("dist/" + f);
}
