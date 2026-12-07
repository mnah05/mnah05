import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <header className="site-header">
      <nav aria-label="Main navigation">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">力</span>
          <span>hasan</span>
        </Link>
        <div className="nav-links">
          <Link to="/projects">Projects</Link>
          <Link to="/notes">Notes</Link>
          <Link to="/resume">Resume</Link>
          <Link to="/about">About</Link>
        </div>
      </nav>
    </header>
  );
}
