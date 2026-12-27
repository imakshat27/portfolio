import Icon from "@/components/Icon";
import { TOOLS } from "@/lib/tools";

export default function Tools() {
  return (
    <section id="know">
      <div className="up">
        <h2>What I use</h2>
        <p className="lead">Pick one to see where I used it.</p>
        <ul className="tools">
          {TOOLS.map((t) => (
            <li key={t.id}>
              <button className="tl" data-k={t.id} aria-pressed={false}>
                <Icon name={t.id} />
                {t.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="used" aria-live="polite">
          <p id="tname" />
          <div id="twhere" />
        </div>
      </div>
    </section>
  );
}
