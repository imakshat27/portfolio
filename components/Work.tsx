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

/** Four jobs on one screen. The stream runs through and between them (lib/story/story.js). */
export default function Work() {
  return (
    <section id="jobs">
      <h2 className="jh">Where I work</h2>
      <div className="cards" id="cards">
        <article className="jc" id="j1">
          <div className="tell">
            <h3>Sstudize</h3>
            <p className="role">Software Development Lead, since March 2026</p>
            <p className="big">
              I led the rebuild of the whole platform, so it stays quick and grows by itself.
            </p>
            <Nums
              of={[
                ["500+", "students"],
                ["35%", "quicker API"],
              ]}
            />
          </div>
          <div className="stage">
            <div className="scene" id="j1s" />
            <div className="ctl">
              <p>
                <span id="j1t">Everyone gets in.</span>
              </p>
              <Flip
                label="The platform before and after the rebuild"
                a="Before"
                b="After"
                on="new"
              />
              <button className="do" id="more1">
                Send 70
              </button>
            </div>
          </div>
        </article>
        <article className="jc" id="j2">
          <div className="tell">
            <h3>Samsung PRISM</h3>
            <p className="role">R&D intern, since May 2026</p>
            <p className="big">
              I work on browser agents that keep going when a website rearranges itself.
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
        </article>
        <article className="jc" id="j4">
          <div className="tell">
            <h3>DigiTruce</h3>
            <p className="role">AI/LLM engineering intern, October to December 2026</p>
            <p className="big">I built an internal automation platform on my own.</p>
            <Nums
              of={[
                ["220+", "automated tests"],
                ["1", "person on it"],
              ]}
            />
          </div>
          <div className="stage">
            <div className="scene" id="j4s">
              <div className="sheets" id="sheets" aria-hidden="true">
                {Array.from({ length: 36 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <svg className="cord" id="cord" viewBox="0 0 520 130" aria-hidden="true">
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
        </article>
        <article className="jc" id="j3">
          <div className="tell">
            <h3>Metis</h3>
            <p className="role">AI developer intern, May to June 2026</p>
            <p className="big">
              I built the pipeline that works out what each bank payment was for.
            </p>
            <Nums
              of={[
                ["40", "categories"],
                ["30%", "more consistent"],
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
        </article>
      </div>
    </section>
  );
}
