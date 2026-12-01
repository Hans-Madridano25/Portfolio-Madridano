import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <span className="section-kicker">404 / Not found</span>
      <h1>That page isn’t here.</h1>
      <p>The link may be out of date. Head back to the portfolio and keep exploring.</p>
      <Link className="button-primary" href="/">
        Back to home <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
