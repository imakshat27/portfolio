import Icon from "@/components/Icon";
import { TOOLS, type Tool } from "@/lib/tools";

const logo = (t: Tool) => (
  <li key={t.id}>
    <button
      className={t.main ? "tl big" : "tl"}
      data-k={t.id}
      aria-label={t.name}
      aria-pressed={false}
    >
      <Icon name={t.id} />
    </button>
  </li>
);

export default function Tools() {
  return (
    <section id="know">
      <div className="up">
        <h2>What I use</h2>
        <p className="lead">Pick one to see where I used it.</p>
        <ul className="tools">{TOOLS.slice(0, 8).map(logo)}</ul>
        <div className="fold" id="f2">
          <div inert>
            <ul className="tools">{TOOLS.slice(8).map(logo)}</ul>
          </div>
        </div>
        <div className="used" aria-live="polite">
          <p id="tname" />
          <div id="twhere" />
        </div>
        <button className="show" data-f="f2" aria-expanded="false">
          <i />
          <span>Show more</span>
        </button>
      </div>
    </section>
  );
}
