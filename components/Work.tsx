import type { ReactNode } from "react";

const JOBS = [
  ["j1", "Sstudize"],
  ["j2", "Samsung"],
  ["j4", "DigiTruce"],
  ["j3", "Metis"],
];

function Job({ id, children }: { id: string; children: ReactNode }) {
  return (
    <article
      className={id === "j1" ? "jc on" : "jc"}
      id={id}
      role="tabpanel"
      aria-labelledby={`${id}b`}
    >
      {children}
    </article>
  );
}

function Flip({ label, a, b, on }: { label: string; a: string; b: string; on: "old" | "new" }) {
  return (
    <div className="flip" role="group" aria-label={label}>
      <button data-w="old" aria-pressed={on === "old"}>
        {a}
      </button>
      <button data-w="new" aria-pressed={on === "new"}>
        {b}
      </button>
    </div>
  );
}

function Nums({ of }: { of: [string, string][] }) {
  return (
    <dl className="nums">
      {of.map(([n, what]) => (
        <div key={what}>
          <dt>{what}</dt>
          <dd>{n}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Four jobs share one card. The stream behind it takes a new shape for each (lib/story/story.js). */
export default function Work() {
  return (
    <section id="jobs">
      <div className="jtop">
        <h2 className="jh">Where I work</h2>
        <div id="who" role="tablist" aria-label="Where I work">
          <i aria-hidden="true" />
          {JOBS.map(([id, name]) => (
            <button
              key={id}
              id={`${id}b`}
              role="tab"
              data-j={id}
              aria-controls={id}
              aria-selected={id === "j1"}
              tabIndex={id === "j1" ? 0 : -1}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="cards" id="cards">
        <Job id="j1">
          <div className="tell">
            <h3>Sstudize Labs</h3>
            <p className="role">
              Software Development Lead since March 2026. I started as an intern.
            </p>
            <p className="big">
              I led the rebuild of the whole platform, from something that struggled under load to
              something quick that grows by itself.
            </p>
            <p className="more">
              It’s an AI-enabled learning platform. I shape how it is built, review the code, ship
              the releases, and trace what breaks all the way down to the database.
            </p>
            <Nums
              of={[
                ["500+", "students on the platform"],
                ["35%", "quicker API responses"],
              ]}
            />
          </div>
          <div className="stage">
            <div className="scene" id="j1s" />
            <div className="ctl">
              <p id="j1t">Everyone gets in.</p>
              <Flip
                label="The platform before and after the rebuild"
                a="Before"
                b="After"
                on="new"
              />
              <button className="do" id="more1">
                Send a crowd
              </button>
            </div>
          </div>
        </Job>
        <Job id="j2">
          <div className="tell">
            <h3>Samsung PRISM</h3>
            <p className="role">R&D intern since May 2026, working on generative AI.</p>
            <p className="big">
              I work on browser agents that keep going when a website rearranges itself.
            </p>
            <p className="more">
              Some read a page’s code and some look at it the way you do. I compare the two and find
              where each one breaks. Drag things about to make it harder.
            </p>
          </div>
          <div className="stage">
            <div className="scene" id="j2s">
              <div className="web" aria-hidden="true">
                <i className="tabs"></i>
                <div className="room" id="room">
                  <b data-e="t">Book a seat</b>
                  <i data-e="a"></i>
                  <i data-e="b"></i>
                  <i data-e="p"></i>
                  <span data-e="go">Book</span>
                  <u id="eye"></u>
                  <svg id="ptr" viewBox="0 0 32 36">
                    <path
                      d="M5 3.500 27 18.500 17 20.500 12 30.500Z"
                      fill="#b8432f"
                      stroke="#edf5f8"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div className="ctl">
              <p id="j2t">Looking for the button.</p>
              <Flip label="How the agent finds the button" a="Reads" b="Looks" on="old" />
              <button className="do" id="more2">
                Shuffle it
              </button>
            </div>
          </div>
        </Job>
        <Job id="j4">
          <div className="tell">
            <h3>DigiTruce</h3>
            <p className="role">
              AI/LLM engineering intern at a cybersecurity company, October to December 2026.
            </p>
            <p className="big">
              I built an internal automation platform on my own, from the first commit to something
              ready to deploy.
            </p>
            <p className="more">
              Long jobs can get cut off and still carry on from where they stopped, and everything
              they bring in is searchable. The next step I scoped was AI search, so you could ask
              for what you need in plain words.
            </p>
            <Nums
              of={[
                ["220+", "automated tests behind it"],
                ["1", "person who built it"],
              ]}
            />
          </div>
          <div className="stage">
            <div className="scene" id="j4s">
              <div className="sheets" id="sheets" aria-hidden="true">
                {Array.from({ length: 48 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <svg className="cord" id="cord" viewBox="0 0 520 130" aria-hidden="true">
                <path className="feed" d="M500 62h74" />
                <path className="wire" />
                <g className="plug">
                  <path d="M-46 0a22 22 0 0 1 22-22h20a6 6 0 0 1 6 6v32a6 6 0 0 1-6 6h-20a22 22 0 0 1-22-22Z" />
                  <path className="pins" d="M4-10h16M4 10h16" />
                </g>
                <path
                  className="wall"
                  d="M452 28h34a20 20 0 0 1 20 20v28a20 20 0 0 1-20 20h-34a8 8 0 0 1-8-8V36a8 8 0 0 1 8-8Z"
                />
              </svg>
            </div>
            <div className="ctl">
              <p id="j4t" aria-live="polite">
                Working through the pile.
              </p>
              <button className="do" id="more4">
                Pull the plug
              </button>
            </div>
          </div>
        </Job>
        <Job id="j3">
          <div className="tell">
            <h3>Metis Intellisystems</h3>
            <p className="role">AI developer intern, May to June 2026.</p>
            <p className="big">
              I built the pipeline that cleans up bank records and works out what each payment was
              for.
            </p>
            <div className="guess">
              <p id="gq">What was this one for?</p>
              <p id="raw"></p>
              <div id="opts"></div>
            </div>
            <Nums
              of={[
                ["40", "kinds of transaction"],
                ["30%", "more consistent sorting"],
              ]}
            />
          </div>
          <div className="stage">
            <div className="scene" id="j3s" />
            <div className="ctl">
              <p id="j3t">In mixed up, out sorted.</p>
              <button className="do" id="more3">
                Add a statement
              </button>
            </div>
          </div>
        </Job>
      </div>
    </section>
  );
}
