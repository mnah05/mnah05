import { createFileRoute, Link } from "@tanstack/react-router";
import { PROJECTS } from "../data/projects";
import { getAllNotes } from "../lib/notes";
import "../styles/home.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hasan — Backend engineer & systems builder" },
      {
        name: "description",
        content: "I work with Go, and build things to understand the systems underneath.",
      },
      { property: "og:title", content: "Hasan — Backend engineer & systems builder" },
      {
        property: "og:description",
        content: "Projects, notes, and things I find interesting enough to build.",
      },
      { property: "og:url", content: "https://mnah.dev/" },
    ],
    links: [{ rel: "canonical", href: "https://mnah.dev/" }],
  }),
  component: Home,
});

const featuredSlugs = ["fishstick", "nexus", "envitoo"];
const featuredProjects = featuredSlugs
  .map((slug) => PROJECTS.find((project) => project.slug === slug))
  .filter((project) => project !== undefined);

function Home() {
  const recentNotes = getAllNotes().slice(0, 3);

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="intro-heading">
        <div>
          <h1 id="intro-heading">Nauman Hasan</h1>
          <p className="home-intro-copy">
            I build backend systems in Go and write about how they work.
          </p>
          <div className="home-contact-links">
            <a href="mailto:mdnauman@proton.me">Email</a>
            <a href="https://github.com/mnah05" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/nauman-hasan-53a66630/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <figure className="home-portrait">
          <img src="/images/Screenshot%202026-10-13%20at%2011.58.34%E2%80%AFPM.png" alt="Md Nauman Athar Hasan" />
        </figure>
      </section>

      <section className="home-section" aria-labelledby="work-heading">
        <h2 id="work-heading">Selected work</h2>
        <div className="home-project-list">
          {featuredProjects.map((project) => (
            <Link className="home-project-row" key={project.slug} to="/projects" hash={project.slug}>
              <span><strong>{project.name}</strong><small>{project.short}</small></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section" aria-labelledby="notes-heading">
        <h2 id="notes-heading">Notes</h2>
        <div className="home-notes-list">
          {recentNotes.map((note) => (
            <Link className="home-note-row" key={note.slug} to="/notes/$slug" params={{ slug: note.slug }}>
              <span className="home-note-date">{note.pubDate.getFullYear()}</span>
              <span className="home-note-title">{note.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
