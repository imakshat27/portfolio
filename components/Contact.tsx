import Icon from "@/components/Icon";
import { EMAIL, SOCIALS } from "@/lib/site";

const LINKS = [
  ["github", "GitHub", SOCIALS.github],
  ["linkedin", "LinkedIn", SOCIALS.linkedin],
  ["x", "X", SOCIALS.x],
  ["file", "Résumé", "/resume.pdf"],
];

export default function Contact() {
  return (
    <section id="bye">
      <div className="up">
        <h2>Say hello</h2>
        <p className="lead" id="tally">
          That’s what happens after you press the button.
        </p>
        <button id="mail" aria-label={`Copy ${EMAIL}`}>
          <span>{EMAIL}</span>
          <span id="mailmsg" aria-live="polite">
            Click to copy
          </span>
        </button>
        <nav className="else" aria-label="Elsewhere">
          {LINKS.map(([icon, name, href]) => (
            <a className="lk" key={icon} href={href} aria-label={name}>
              <Icon name={icon} />
              <span aria-hidden="true">
                <b>{name}</b>
              </span>
            </a>
          ))}
        </nav>
      </div>
      <button className="press" id="again">
        <span>Go again</span>
      </button>
    </section>
  );
}
