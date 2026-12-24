import { Link } from "@tanstack/react-router";

export default function Footer() {
  return (
    <footer>
      <span>© {new Date().getUTCFullYear()} Nauman Hasan</span>
      <Link to="/about">About</Link>
      <a href="https://notagujjuu.raindrop.page/reads-72899412">Reading list</a>
      <a href="https://github.com/mnah05/mnah05">Source</a>
      <a href="/rss.xml">
        <svg
          aria-hidden="true"
          width="15"
          height="15"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        >
          <circle cx="4" cy="16" r="1" />
          <path d="M3 10a7 7 0 0 1 7 7M3 4a13 13 0 0 1 13 13" />
        </svg>
        RSS
      </a>
    </footer>
  );
}
