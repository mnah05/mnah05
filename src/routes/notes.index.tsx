import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import WritingList from "../components/WritingList";
import { getAllNotes } from "../lib/notes";
import { scheduleViewCounts } from "../components/ProjectCard";

export const Route = createFileRoute("/notes/")({
  head: () => ({
    meta: [
      { title: "Writing | Nauman Hasan" },
      {
        name: "description",
        content: "Short notes and write-ups from Hasan.",
      },
      { property: "og:title", content: "Writing | Nauman Hasan" },
      {
        property: "og:description",
        content: "Short notes and write-ups from Hasan.",
      },
      { property: "og:url", content: "https://mnah.dev/notes" },
    ],
    links: [{ rel: "canonical", href: "https://mnah.dev/notes" }],
  }),
  component: NotesIndex,
});

function NotesIndex() {
  const posts = getAllNotes();
  const viewSlugs = posts.map((post) => post.slug);

  useEffect(() => {
    scheduleViewCounts(viewSlugs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main>
      <h1>Writing</h1>
      <WritingList posts={posts} showViews />
    </main>
  );
}
