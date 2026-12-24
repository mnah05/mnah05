import { createFileRoute, Link } from "@tanstack/react-router";
import { PROJECTS } from "../data/projects";
import { getAllNotes } from "../lib/notes";
import FormattedDate from "../components/FormattedDate";
import WritingList from "../components/WritingList";
import "../styles/home.css";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nauman Hasan — Writing & projects" },
      {
        name: "description",
        content:
          "I work with Go, and build things to understand the systems underneath.",
      },
      { property: "og:title", content: "Nauman Hasan — Writing & projects" },
      {
        property: "og:description",
        content:
          "Projects, notes, and things I find interesting enough to build.",
      },
      { property: "og:url", content: "https://mnah.dev/" },
    ],
    links: [{ rel: "canonical", href: "https://mnah.dev/" }],
  }),
  component: Home,
});

const builds = [
  {
    slug: "fishstick",
    description: "A job queue in Go that recovers interrupted work.",
  },
  {
    slug: "nexus",
    description: "A distributed key-value store that keeps replicas in sync.",
  },
  { slug: "envitoo", description: "Ticketing and QR check-in for events." },
];

function Home() {
  const posts = getAllNotes();
  return (
    <main className="home-page">
      <section className="intro">
        <div>
          <h1>
            Hi, I’m Nauman<span>.</span>
          </h1>
          <p>
            I’m a computer science student from Kolkata, India. I build things
            in Go to learn how backend systems work. I like reading essays and
            writing my own.
          </p>
          <div className="contact">
            <a href="mailto:mdnauman@proton.me">Email ↗</a>
            <a href="https://github.com/mnah05">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/nauman-hasan-53a66630a/">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <figure>
          <div className="portrait">
            <img
              width="136"
              height="136"
              src="/images/Screenshot%202026-10-13%20at%2011.58.34%E2%80%AFPM.png"
              alt="Nauman Hasan as a child"
            />
          </div>
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <path d="M6 19Q9 10 9 4M16 25Q25 14 31 11M23 35Q33 32 41 33" />
          </svg>
        </figure>
      </section>
      <section>
        <div className="section-title">
          <h2>Recent writing</h2>
          <Link to="/notes">All writing →</Link>
        </div>
        {posts.slice(0, 2).map((note) => (
          <article key={note.slug}>
            <div className="byline">
              <FormattedDate date={note.pubDate} />
              {note.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
            <h3>
              <Link to="/notes/$slug" params={{ slug: note.slug }}>
                {note.title}
              </Link>
            </h3>
            <p>{note.description}</p>
          </article>
        ))}
        {posts.length > 2 && <WritingList posts={posts.slice(2)} />}
      </section>
      <section>
        <div className="section-title">
          <h2>Now building</h2>
          <Link to="/projects">All projects →</Link>
        </div>
        <ul className="builds">
          {builds.map(({ slug, description }) => (
            <li key={slug}>
              <Link to="/projects/$slug" params={{ slug }}>
                {PROJECTS.find((p) => p.slug === slug)?.name} →
              </Link>
              <span>{description}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
