import rss from "@astrojs/rss";
import { notes } from "../data";
export const GET = ({ site }) =>
  rss({
    site: new URL("/Technical-content/", site),
    title: "Pradumn · Technical notes",
    description: "Software engineering notes",
    items: notes.map((n) => ({
      title: n.title,
      description: n.summary,
      pubDate: n.date,
      link: n.url.slice(1),
    })),
  });
