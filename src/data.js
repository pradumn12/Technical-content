const files = import.meta.glob("./content/notes/*/index.md", { eager: true });
export const notes = Object.entries(files)
  .map(([path, m]) => {
    const slug = path.split("/").at(-2);
    const { updated, title, summary, topics, draft } = m.frontmatter;
    const date = new Date(updated);
    if (
      !title ||
      !summary ||
      !topics?.length ||
      isNaN(+date) ||
      !/^[a-z0-9-]+$/.test(slug)
    )
      throw Error(path);
    return {
      ...m.frontmatter,
      date,
      label: date.toLocaleDateString("en-GB", {
        dateStyle: "long",
        timeZone: "UTC",
      }),
      slug,
      url: "/notes/" + slug + "/",
      body: m.Content,
      headers: m.getHeadings(),
    };
  })
  .filter((n) => import.meta.env.DEV || n.draft === false)
  .sort((a, b) => b.date - a.date);
export const topics = [...new Set(notes.flatMap((n) => n.topics))].sort();
