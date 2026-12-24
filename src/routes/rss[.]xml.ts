import type {} from "@tanstack/react-start";
import { createFileRoute } from "@tanstack/react-router";
import { getAllNotes } from "../lib/notes";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function feed() {
  const items = getAllNotes().map((note) => {
    const link = "https://mnah.dev/notes/" + encodeURIComponent(note.slug);
    return `<item>
      <title>${escapeXml(note.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${escapeXml(note.description)}</description>
      <pubDate>${note.pubDate.toUTCString()}</pubDate>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0"><channel>
      <title>Nauman Hasan</title>
      <link>https://mnah.dev/</link>
      <description>Writing about software and life.</description>
      ${items.join("\n")}
    </channel></rss>`;
}

export const Route = createFileRoute("/rss.xml")({
  server: {
    handlers: {
      GET: () =>
        new Response(feed(), {
          headers: { "content-type": "application/rss+xml; charset=utf-8" },
        }),
    },
  },
});
