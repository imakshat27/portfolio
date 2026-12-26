export default function Work() {
  return (
    <section id="jobs">
      <h2 className="jh">Where I work</h2>
      <div className="cards">
        <article className="jc" id="j1">
          <div className="scene" id="j1s">
            <div className="say">
              <p id="j1t">Everyone gets in.</p>
            </div>
          </div>
          <div className="tell">
            <h3>Sstudize Labs</h3>
            <p className="role">
              Software Development Lead since March 2026. I started as an intern.
            </p>
            <p className="big">
              I led the rebuild of the whole platform, from something that struggled under load to
              something quick that grows by itself.
            </p>
            <div
              className="flip"
              role="group"
              aria-label="See the platform before and after the rebuild"
            >
              <button data-w="old" aria-pressed="false">
                Before
              </button>
              <button data-w="new" aria-pressed="true">
                After
              </button>
            </div>
            <p className="flipn" id="flipt" aria-live="polite">
              When students pile in, more servers start.
            </p>
            <button className="do" id="more1">
              Send 100 students
            </button>
            <p className="more">
              It’s an AI-enabled learning platform. I shape how it is built, review the code and
              ship the releases. I also stress test it, trace what breaks all the way down to the
              database, and fix it at the cause.
            </p>
            <dl className="nums">
              <div>
                <dt>students on the platform</dt>
                <dd>500+</dd>
              </div>
              <div>
                <dt>quicker API responses</dt>
                <dd>35%</dd>
              </div>
            </dl>
          </div>
        </article>
        <article className="jc" id="j2">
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
          <div className="say">
            <p id="j2t" aria-live="off">
              Looking for the button.
            </p>
            <button className="do" id="more2">
              Move things around
            </button>
          </div>
          <div className="flip" role="group" aria-label="How the agent finds the button">
            <button data-w="old" aria-pressed="true">
              Reads it
            </button>
            <button data-w="new" aria-pressed="false">
              Looks at it
            </button>
          </div>
          <p className="flipn" id="howt">
            It goes through the page’s code. Drag things about to make it harder.
          </p>
          <h3>Samsung PRISM</h3>
          <p className="role">R&D intern since May 2026, working on generative AI.</p>
          <p className="more">
            Websites rearrange themselves all the time. I work on browser agents that keep going
            anyway, and compare agents that read a page’s code with agents that look at it.
          </p>
        </article>
        <article className="jc" id="j3">
          <h3>Metis</h3>
          <p className="role">AI developer intern at Metis Intellisystems, May to June 2026.</p>
          <div className="scene" id="j3s"></div>
          <div className="say">
            <p id="j3t">Payments go in mixed up and come out sorted.</p>
            <button className="do" id="more3">
              Add a statement
            </button>
          </div>
          <div className="guess">
            <p id="gq">What was this one for?</p>
            <p id="raw"></p>
            <div id="opts"></div>
          </div>
          <p className="more">
            I built the pipeline that cleans up UPI, IMPS, NEFT and RTGS records and works out what
            each one was for.
          </p>
          <dl className="nums">
            <div>
              <dt>kinds of transaction</dt>
              <dd>40</dd>
            </div>
            <div>
              <dt>more consistent sorting</dt>
              <dd>30%</dd>
            </div>
          </dl>
        </article>
        <article className="jc" id="j4">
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
            <dl className="nums">
              <div>
                <dt>automated tests behind it</dt>
                <dd>220+</dd>
              </div>
              <div>
                <dt>person who built it</dt>
                <dd>1</dd>
              </div>
            </dl>
          </div>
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
            <div className="plugfoot">
              <p id="j4t" aria-live="polite">
                Working through the pile.
              </p>
              <button className="do" id="more4">
                Pull the plug
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
