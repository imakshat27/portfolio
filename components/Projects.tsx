import type { ReactNode } from "react";

type Project = {
  /** Matches a toy in lib/story/toys.js and the ids in lib/tools.ts. */
  id: string;
  name: string;
  line: string;
  link?: { href: string; label: string };
  /** Shown when there is nothing public to link to. */
  state?: string;
  icon: ReactNode;
};

const code = (repo: string) => ({
  href: `https://github.com/imakshat27/${repo}`,
  label: "See the code",
});

/** The same four as on the résumé. */
const MAIN: Project[] = [
  {
    id: "helpdesk",
    name: "Campus Helpdesk",
    line: "Answers campus questions, and cites its source every time.",
    link: code("campus-helpdesk"),
    icon: (
      <>
        <path
          className="m"
          d="M18 8h28a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H30L16 58V48a10 10 0 0 1-10-10V20A12 12 0 0 1 18 8Z"
        />
        <path className="l" d="M20 23h24M20 34h14" />
      </>
    ),
  },
  {
    id: "klynt",
    name: "Klynt",
    line: "Self-hosted trading, with a safety check on every order.",
    state: "Still building it, practice money only.",
    icon: (
      <>
        <rect className="m" x="6" y="8" width="52" height="48" rx="15" />
        <path className="l" d="M16 42l11-13 9 8 12-17" />
      </>
    ),
  },
  {
    id: "packet",
    name: "PacketSim",
    line: "A lab of Linux routers that find a way around cut cables.",
    link: code("CN-Sim"),
    icon: (
      <>
        <path className="r" d="M12 34Q22 10 34 14T54 40M12 34Q26 58 54 40" />
        <circle className="m" cx="12" cy="34" r="9" />
        <circle className="m" cx="34" cy="14" r="8" />
        <circle className="k" cx="53" cy="40" r="9" />
      </>
    ),
  },
  {
    id: "drop",
    name: "Drop",
    line: "A weekly show for student projects, with one fair vote each.",
    link: { href: "https://droppp.tech", label: "Visit Drop" },
    icon: (
      <>
        <path className="m" d="M32 6C44 22 52 30 52 41a20 20 0 0 1-40 0C12 30 20 22 32 6Z" />
        <path className="l" d="M22 42a10 10 0 0 0 9 9" />
      </>
    ),
  },
];

const MORE: Project[] = [
  {
    id: "orbit",
    name: "Orbit",
    line: "My files, notes, calendar and site stats in one place.",
    link: code("personal-dash"),
    icon: (
      <>
        <ellipse className="r" cx="32" cy="32" rx="27" ry="12" transform="rotate(-24 32 32)" />
        <circle className="m" cx="32" cy="32" r="12" />
        <circle className="k" cx="55" cy="19" r="6" />
      </>
    ),
  },
  {
    id: "flick",
    name: "Flick",
    line: "A shared disposable camera for parties.",
    link: { href: "https://github.com/imakshat27/flick-releases", label: "Get the app" },
    icon: (
      <>
        <path
          className="m"
          d="M20 17l4-7h16l4 7h6a8 8 0 0 1 8 8v21a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8V25a8 8 0 0 1 8-8Z"
        />
        <circle className="d" cx="32" cy="35" r="12" />
        <circle className="k" cx="32" cy="35" r="5" />
      </>
    ),
  },
  {
    id: "bank",
    name: "BankStatementRAG",
    line: "Ask your bank statement a question, on your own machine.",
    link: code("bank-statement-rag"),
    icon: (
      <>
        <circle className="m" cx="32" cy="32" r="25" />
        <path className="l" d="M23 20h18M23 28h18M25 20c14 0 14 16 0 16l13 11" />
      </>
    ),
  },
];

function Panel({ id, name, line, link, state, icon }: Project) {
  return (
    <article className="pj" id={`p-${id}`} data-t={id}>
      <div className="tell">
        <h3>
          <svg className="pi" viewBox="0 0 64 64" aria-hidden="true">
            {icon}
          </svg>
          <b>{name}</b>
        </h3>
        <p className="big">{line}</p>
        <div className="ways">
          <button className="do try" aria-expanded="false" aria-controls={`t-${id}`}>
            Try it
          </button>
          {link ? (
            <a className="way" href={link.href} aria-label={`${link.label}: ${name}`}>
              <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                <use href={link.href.includes("github.com") ? "#i-github" : "#i-site"} />
              </svg>
              <span>{link.label}</span>
            </a>
          ) : (
            <p className="role">{state}</p>
          )}
        </div>
      </div>
      <div className="stage" id={`t-${id}`}>
        <div className="scene" />
        <div className="ctl">
          <p aria-live="polite" />
        </div>
      </div>
    </article>
  );
}

/** Four projects on one screen, each with a small working toy (lib/story/toys.js). */
export default function Projects() {
  return (
    <section id="work">
      <h2 className="jh">Things I’ve made</h2>
      <div className="pjs">
        {MAIN.map((p) => (
          <Panel key={p.id} {...p} />
        ))}
      </div>
      <button className="show" id="moreP" aria-expanded="false" aria-controls="rest">
        <i></i>
        <span>Show more</span>
      </button>
      <div className="pjs rest" id="rest">
        {MORE.map((p) => (
          <Panel key={p.id} {...p} />
        ))}
      </div>
    </section>
  );
}
