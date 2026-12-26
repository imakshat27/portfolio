export default function Bar() {
  return (
    <header id="bar">
      <nav aria-label="Main">
        <i id="blob" aria-hidden="true"></i>
        <a href="#hero" className="me">
          Akshat
        </a>
        <a href="#jobs">Work</a>
        <a href="#work">Projects</a>
        <a href="#know">Tools</a>
        <a href="#bye">Hello</a>
      </nav>
      <button className="burst" id="burst" aria-label="Send a burst of requests">
        <span>Send a burst</span>
      </button>
    </header>
  );
}
