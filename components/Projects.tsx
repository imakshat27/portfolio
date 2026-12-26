export default function Projects() {
  return (
    <section id="work">
      <div className="up">
        <h2>Things I’ve made</h2>
        <p className="lead">Pick one and play with it.</p>
        <div className="play">
          <div className="picks">
            <ul className="list">
              <li>
                <button data-t="drop" data-d="A weekly show for things students at VIT build.">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <path
                      className="m"
                      d="M32 6C44 22 52 30 52 41a20 20 0 0 1-40 0C12 30 20 22 32 6Z"
                    />
                    <path className="l" d="M22 42a10 10 0 0 0 9 9" />
                  </svg>
                  <b>Drop</b>
                </button>
              </li>
              <li>
                <button
                  data-t="orbit"
                  data-d="My files, notes, calendar and site stats in one place."
                >
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <ellipse
                      className="r"
                      cx="32"
                      cy="32"
                      rx="27"
                      ry="12"
                      transform="rotate(-24 32 32)"
                    />
                    <circle className="m" cx="32" cy="32" r="12" />
                    <circle className="k" cx="55" cy="19" r="6" />
                  </svg>
                  <b>Orbit</b>
                </button>
              </li>
              <li>
                <button data-t="flick" data-d="A shared disposable camera for parties.">
                  <svg viewBox="0 0 64 64" aria-hidden="true">
                    <path
                      className="m"
                      d="M20 17l4-7h16l4 7h6a8 8 0 0 1 8 8v21a8 8 0 0 1-8 8H14a8 8 0 0 1-8-8V25a8 8 0 0 1 8-8Z"
                    />
                    <circle className="d" cx="32" cy="35" r="12" />
                    <circle className="k" cx="32" cy="35" r="5" />
                  </svg>
                  <b>Flick</b>
                </button>
              </li>
            </ul>
            <div className="fold" id="f1">
              <ul className="list" inert>
                <li>
                  <button
                    data-t="packet"
                    data-d="Cut a cable and watch the packets find another way."
                  >
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <path className="r" d="M12 34Q22 10 34 14T54 40M12 34Q26 58 54 40" />
                      <circle className="m" cx="12" cy="34" r="9" />
                      <circle className="m" cx="34" cy="14" r="8" />
                      <circle className="k" cx="53" cy="40" r="9" />
                    </svg>
                    <b>PacketSim</b>
                  </button>
                </li>
                <li>
                  <button
                    data-t="bank"
                    data-d="Ask your bank statement a question, on your own machine."
                  >
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <circle className="m" cx="32" cy="32" r="25" />
                      <path className="l" d="M23 20h18M23 28h18M25 20c14 0 14 16 0 16l13 11" />
                    </svg>
                    <b>BankStatementRAG</b>
                  </button>
                </li>
                <li>
                  <button data-t="think" data-d="Notes, with a limit on requests counted in Redis.">
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <path
                        className="m"
                        d="M20 8h24a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H11a3 3 0 0 1-3-3V20A12 12 0 0 1 20 8Z"
                      />
                      <path className="l" d="M20 25h24M20 37h14" />
                    </svg>
                    <b>ThinkBoard</b>
                  </button>
                </li>
                <li>
                  <button data-t="campus" data-d="The shortest delivery route across campus, in C.">
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <path
                        className="m"
                        d="M32 6a20 20 0 0 1 20 20c0 14-14 22-20 32C26 48 12 40 12 26A20 20 0 0 1 32 6Z"
                      />
                      <circle className="d" cx="32" cy="26" r="8" />
                    </svg>
                    <b>Campus Routes</b>
                  </button>
                </li>
              </ul>
            </div>
            <button className="show" data-f="f1" aria-expanded="false">
              <i></i>
              <span>Show more</span>
            </button>
          </div>
          <div id="toy">
            <p id="toywhat"></p>
            <div id="toybox"></div>
            <div className="toyfoot">
              <p id="toysay" aria-live="polite"></p>
              <a className="lk" id="toygo" href="https://droppp.tech"></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
