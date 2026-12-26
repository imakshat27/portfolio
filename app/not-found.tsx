export default function NotFound() {
  return (
    <main className="lost">
      <h1>This request got lost.</h1>
      <p className="lead">There’s nothing at this address.</p>
      {/* a full load, so the page starts fresh */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        className="do"
        href="/"
        style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}
      >
        Take me home
      </a>
    </main>
  );
}
