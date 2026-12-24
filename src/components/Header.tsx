import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/projects";
import { getAllNotes } from "../lib/notes";

const entries = [
  ...getAllNotes().map((note) => ({
    type: "Writing",
    href: "/notes/" + note.slug,
    title: note.title,
    keywords: [note.description, ...note.tags],
  })),
  ...PROJECTS.map((project) => ({
    type: "Project",
    href: "/projects/" + project.slug,
    title: project.name,
    keywords: [project.short, ...project.stack],
  })),
];

function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const results = entries.filter((item) =>
    [item.title, ...item.keywords]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else dialog.current?.showModal();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <>
      <button
        className="search-trigger"
        aria-label="Search"
        aria-keyshortcuts="Meta+k Control+k"
        onClick={() => dialog.current?.showModal()}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="7.5" />
          <path d="m16 16 5 5" />
        </svg>
        <kbd>⌘K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search"
        onClose={() => setQuery("")}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="search-box">
          <div className="search-input">
            <input
              autoFocus
              type="search"
              aria-label="Search writing and projects"
              placeholder="Search writing and projects…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter")
                  dialog.current?.querySelector("a")?.click();
              }}
            />
            <button
              onClick={() => dialog.current?.close()}
              aria-label="Close search"
            >
              ×
            </button>
          </div>
          {results.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={() => dialog.current?.close()}
            >
              {item.title}
              <small>{item.type}</small>
            </a>
          ))}
          {!results.length && (
            <p role="status">No matches. Try another title or tag.</p>
          )}
        </div>
      </dialog>
    </>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <nav aria-label="Main navigation">
        <Link to="/" activeOptions={{ exact: true }}>
          <img src="/favicon.svg" width="36" height="36" alt="" />
          Home
        </Link>
        <Link to="/notes">Writing</Link>
        <Link to="/projects">Projects</Link>
      </nav>
      <div className="tools">
        <Search />
        <a href="https://github.com/mnah05" aria-label="GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 22v-3c-4 1.4-4-2-6-2.5M15 22v-3.6a3.8 3.8 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9A5.5 5.5 0 0 0 19 1s-1.4-.4-4.1 1.5a14 14 0 0 0-5.8 0C6.4.6 5 1 5 1a5.5 5.5 0 0 0-.3 3.6 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2a3.8 3.8 0 0 0-1 2.7" />
          </svg>
        </a>
        <button
          aria-label="Toggle dark mode"
          onClick={() => {
            const root = document.documentElement;
            root.dataset.theme =
              root.dataset.theme === "dark" ? "light" : "dark";
            try {
              localStorage.setItem("theme", root.dataset.theme);
            } catch {
              /* Storage may be disabled. */
            }
          }}
        >
          <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 14A9.4 9.4 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z" />
          </svg>
          <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
          </svg>
        </button>
      </div>
    </header>
  );
}
