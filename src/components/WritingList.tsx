import { Link } from "@tanstack/react-router";
import type { NoteMeta } from "../lib/notes";
import "../styles/notes-index.css";

export default function WritingList({
  posts,
  showViews = false,
}: {
  posts: NoteMeta[];
  showViews?: boolean;
}) {
  const groups = new Map<string, NoteMeta[]>();
  for (const post of posts) {
    const month = post.pubDate.toLocaleDateString("en-GB", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
    const group = groups.get(month) ?? [];
    group.push(post);
    groups.set(month, group);
  }
  return (
    <div className="writing-list">
      {Array.from(groups, ([month, notes]) => (
        <div className="writing-month" key={month}>
          <span>{month}</span>
          <ul>
            {notes.map((note) => (
              <li key={note.slug}>
                <Link to="/notes/$slug" params={{ slug: note.slug }}>
                  {note.title}
                  {showViews ? (
                    <small>
                      <time dateTime={note.pubDate.toISOString()}>
                        {note.pubDate.toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          timeZone: "UTC",
                        })}
                      </time>{" "}
                      · <span data-view-count={note.slug} data-view-label>— views</span>
                    </small>
                  ) : (
                    <span aria-hidden="true">→</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
