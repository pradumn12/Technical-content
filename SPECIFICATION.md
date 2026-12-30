# Personal technical notes

Version 3 · Website specification

## Purpose

Keep a record of what I learn so I can find it again and share a clear explanation with someone else. A note can be as short as a diagram and two sentences. Longer notes can include worked examples, code, caveats and sources.

The first screen should answer “What can I read here?” and let me open a note immediately.

## Public access and diagrams

Anyone can read published notes and open their diagrams without signing in. Only the author can publish or add files. Support both Mermaid source and uploaded diagram images in the same note.

## Pages and navigation

| Location | What the reader sees |
| --- | --- |
| Home `/` | Site name, one sentence about the collection, a search field and a list of notes ordered by last update |
| Topic `/topics/{topic}/` | Topic name, matching notes in the same format and a link to all notes |
| Note `/notes/{slug}/` | Title, last updated date, linked topics, explanation and any supporting figures or code |
| Missing page | A brief message and a link back to the index |

- Use the site name as a home link. List topics as plain text links on the index. Each note row has a linked title, a one-line summary and a date. Allow long titles and summaries to wrap.
- Search titles, topics, summaries and body text locally. Ignore case and match all query words. Keep results in date order. Show “No matching notes” with a clear-search action when needed. Clearing restores the list.
- Give each section a stable anchor for sharing. Preserve note URLs when titles change. Redirect old paths if a slug changes.
- End each note with a link to all notes. Add links to related notes where they help explain a concept.

## Reading experience

Take inspiration from [Kailash Nadh’s homepage](https://nadh.in/) and its [blog index](https://nadh.in/blog/). Use a compact header with the author’s name as the home link and plain links to Notes and Topics on the homepage. Let the header wrap on narrow screens. Follow a brief first-person introduction with dated entries. Put the date above the linked title and the summary directly below it.

Use one centered, left-aligned column on an off-white background (#f6f6f6). Set prose in locally hosted EB Garamond with Georgia and generic serif fallbacks. Use charcoal text (#333333) and underlined links in a deeper red-orange (#b32d00) for contrast. Use system monospace for code and system sans-serif for diagram labels.

| Element | Starting value |
| --- | --- |
| Prose | 1.25rem on phones to 1.375rem on desktop, line height 1.55, maximum width 68ch |
| Page title | 1.75–2.25rem, line height 1.2 |
| Side padding | 16px on small screens, 32px on larger screens |
| Paragraph spacing | 1em between paragraphs |
| Code blocks | 1rem, subtle gray background, preserved indentation |

Use whitespace and headings to separate sections. Skip cover banners, card grids, decorative imagery, animation, floating controls and sidebars. Keep navigation in the normal page flow. Leave comments, reactions, newsletters and analytics out of the first release.

## Writing a useful note

Start with the question or observation. Give the short answer first. Place diagrams beside the explanation in reading order and describe what the reader should notice. Include a runnable example or a failure case when useful. Record software versions when behavior depends on them.

For example, a note titled **Why does the first cache lookup take longer?** could open with “On a miss, the application fetches the value from the database and stores it in the cache. The next request can read the cached value directly.” A sequence diagram could then show both requests and highlight the database call that disappears.

## Technical content

- Support headings, ordered and unordered lists, inline code, fenced code blocks with language labels, tables, block quotes, links and figures. Keep code selectable and preserve whitespace when copying.
- Fit each figure to the reading column without stretching it. Provide an “Open full size” link to a local asset for detailed diagrams. Let readers zoom using browser controls.
- Give figures concise alternative text and a visible caption explaining the takeaway. Describe complex flows in adjacent prose so the explanation remains usable without the image. Label branches directly so meaning survives grayscale printing.
- Keep wide tables and code independently scrollable with keyboard access. The page itself must fit the viewport.
- Use semantic HTML, a single page heading, logical heading levels, visible keyboard focus and a skip link. Meet WCAG 2.2 AA, including at least 4.5:1 contrast for normal text.

## Proposed implementation

Write Markdown files in Git. Use the public repository [Technical-content](https://github.com/pradumn12/Technical-content) and publish with GitHub Actions to GitHub Pages.

Use Astro to generate static HTML from Markdown. Keep styles in plain CSS. Generate a Pagefind search index from published note bodies and metadata after the build. Load search code on demand. Reading, browsing topics and viewing diagrams must work with JavaScript disabled. Hide the search control if it cannot run.

### Authoring and publishing

Store each note in `src/content/notes/{slug}/index.md` with its images alongside it. Use a unique lowercase, hyphenated folder name for the URL. Start with this example.

```markdown
---
title: Why does the first cache lookup take longer?
summary: Follow two requests for the same key through a cache.
updated: 2026-01-15
topics: [caching, databases]
draft: true
---

On a cache miss, the application fetches the value from the database.

## First request

The application stores the result so the next request can reuse it.
```

1. Create the folder and copy the template. Require a title, summary, valid update date and at least one topic. Use the title as the page heading.
2. Write in Markdown. Add fenced Mermaid blocks for flowcharts and sequence diagrams, or upload PNG, JPEG, WebP or sanitized SVG files to the note folder and link them using relative paths. Render Mermaid to SVG at build time with external content disabled. Use the diagram title and description for accessibility and provide the caption in Markdown.
3. Preview locally with drafts clearly labeled. Check figure labels on mobile and remove credentials, private addresses and sensitive screenshots.
4. Set `draft: false` to publish. Update the date on meaningful edits. Only explicitly published notes and their referenced assets enter the production build. The repository is public. Keep sensitive drafts and assets outside Git, including its history.
5. Run validation and build on changes to the main branch. Reject malformed metadata, broken internal links, missing images and invalid diagrams with the source filename. Keep the last successful deployment live on failure.

Serve the generated output over HTTPS on a static host. Configure the site name and base URL centrally. Give each published page a unique browser title, description and canonical URL. Generate a sitemap for public pages. Document local setup, preview, build and rollback in the project README.

## Release checks

- With three published notes and one draft, verify ordering, topic lists and search results. Confirm the draft and its unique assets are absent from the output, including search and sitemap files.
- Find a note by a word found only in its explanation. Clear the search, open a topic and follow a link to a specific section.
- Read a short note and a long note at 360px and 1280px viewport widths and at 200% zoom. Check that long code lines and a wide diagram leave the surrounding prose in place.
- Open a detailed diagram at full size using only the keyboard. Check that the written explanation conveys the same key steps with images disabled.
- Disable JavaScript and follow links from the index to a note and back. Confirm both Mermaid and exported images remain visible.
- Break an image reference in a test build and verify that publication stops with a useful error.

## Launch configuration

Use Pradumn as the display name and Technical notes as the homepage title. Link Notes, Topics and About in the header. Include GitHub and RSS in the footer. Follow the system color scheme. Add copy buttons to code blocks and a collapsible contents list for notes with four or more second-level headings.

Use the free github.io address and standard public GitHub Actions runners. No paid services are required. See the README for publishing instructions, limits and potential costs.
