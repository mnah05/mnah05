import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/global.css";
import "../styles/header.css";
import "../styles/footer.css";
import "../styles/not-found.css";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Nauman’s writing",
        href: "/rss.xml",
      },
      { rel: "sitemap", href: "/sitemap-index.xml" },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if(localStorage.getItem("theme")==="dark") document.documentElement.dataset.theme="dark" } catch {}`,
          }}
        />
        <HeadContent />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <span className="not-found-code">404</span>
      <h1>Nothing here</h1>
      <p className="not-found-message">
        This page doesn&apos;t exist. It may have moved, or the link is wrong.
      </p>
      <div className="not-found-actions">
        <a className="button button-primary" href="/">
          Home
        </a>
        <a className="button button-secondary" href="/notes">
          Writing
        </a>
        <a className="button button-secondary" href="/about">
          About
        </a>
      </div>
    </main>
  );
}
