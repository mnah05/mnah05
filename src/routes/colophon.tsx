import { createFileRoute } from "@tanstack/react-router";
import NotesLayout from "../components/NotesLayout";

export const Route = createFileRoute("/colophon")({
  head: () => ({
    meta: [
      { title: "Colophon" },
      { name: "description", content: "How this site is built and deployed" },
      { property: "og:title", content: "Colophon" },
      {
        property: "og:description",
        content: "How this site is built and deployed",
      },
      { property: "og:url", content: "https://mnah.dev/colophon" },
    ],
    links: [{ rel: "canonical", href: "https://mnah.dev/colophon" }],
  }),
  component: Colophon,
});

function Colophon() {
  return (
    <NotesLayout title="Colophon" pubDate={new Date("2026-08-25")}>
      <p>
        This site is built with{" "}
        <a
          href="https://tanstack.com/start"
          target="_blank"
          rel="noopener noreferrer"
        >
          TanStack Start
        </a>{" "}
        and React. I write notes in Markdown, and they are turned into web pages
        at build time.
      </p>
      <p>
        I serve the site on Cloudflare Workers and keep page view counts in D1.
      </p>
      <p>
        I use IBM Plex Sans for the writing and JetBrains Mono for dates, tags
        and code. The theme switch in the header remembers your choice on this
        device.
      </p>
      <p>
        Press ⌘K or Ctrl+K to search, or follow the{" "}
        <a href="/rss.xml">RSS feed</a>.
      </p>
      <details>
        <summary>One small secret</summary>
        <p>
          If you found this, you have earned an imaginary coffee. Keep looking
          closely.
        </p>
      </details>
    </NotesLayout>
  );
}
