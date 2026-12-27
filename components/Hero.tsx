import type { CSSProperties } from "react";

// the last 60 days as dots, bigger on busier days
const size = (n: number) => (!n ? 4 : n < 5 ? 9 : n < 15 ? 12 : 15);

export default function Hero({ total, recent }: { total: number; recent: number[] }) {
  return (
    <section id="hero">
      <p className="lead up">
        I study IT at VIT Vellore, lead development at Sstudize Labs, and like figuring out what
        happens after you press the button.<small id="goal">Press it until my name fills up.</small>
      </p>
      <h1 aria-label="Akshat Agarwal">
        <span aria-hidden="true">
          {["Akshat", "Agarwal"].map((word) => (
            <span className="ln" key={word}>
              {[...word].map((c, i) => (
                <i key={i}>{c}</i>
              ))}
            </span>
          ))}
        </span>
      </h1>
      <p className="reach">
        <a className="way" id="hi" href="#bye">
          <span>Say hello</span>
        </a>
        <a className="way" href="/resume.pdf">
          <span>Résumé</span>
        </a>
      </p>
      <canvas id="over" aria-hidden="true"></canvas>
      <button className="press burst" id="press" aria-label="Press me. Hold for more.">
        <span aria-hidden="true">
          <b>Press me</b>
          <b>Now hold</b>
        </span>
      </button>
      <button
        className="stk"
        id="sk1"
        data-go="#work"
        data-pick="flick"
        aria-label="A photo from Flick, my shared camera. See the project."
      >
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <rect width="120" height="120" fill="#8cc0d8" />
          <circle cx="40" cy="58" r="17" fill="#b8432f" />
          <path d="M10 120c0-30 14-42 30-42s30 12 30 42Z" fill="#b8432f" />
          <circle cx="81" cy="50" r="19" fill="#17384a" />
          <path d="M48 120c0-34 16-48 33-48s33 14 33 48Z" fill="#17384a" />
          <g fill="none" stroke="#edf5f8" strokeWidth="3" strokeLinecap="round">
            <path d="M35 57v1M46 57v1M35 64c3 4 8 4 11 0M75 48v1M88 48v1M75 56c4 5 9 5 13 0" />
          </g>
        </svg>
      </button>
      <button className="stk" id="sk2" data-go="#year">
        <span aria-hidden="true">
          {recent.map((n, i) => (
            <i
              key={i}
              className={n >= 30 ? "h" : n >= 10 ? "m" : undefined}
              style={{ "--z": `${size(n)}px` } as CSSProperties}
            />
          ))}
        </span>
        {total.toLocaleString("en")} contributions this year
      </button>
      <button className="stk" id="sk3" data-go="#jobs">
        Leading development at Sstudize Labs
      </button>
      <button
        className="stk"
        id="sk4"
        data-go="#work"
        data-pick="packet"
        aria-label="A small network from PacketSim. See the project."
      >
        <svg viewBox="0 0 150 130" aria-hidden="true">
          <g fill="none" stroke="#4d8099" strokeWidth="6" strokeLinecap="round">
            <path d="M24 66Q40 22 78 24" />
            <path d="M24 66Q44 108 80 106" />
            <path d="M78 24Q118 26 126 66" />
            <path d="M80 106Q116 104 126 66" />
            <path d="M78 24Q92 64 80 106" />
          </g>
          <g fill="#8cc0d8">
            <circle cx="24" cy="66" r="17" />
            <circle cx="78" cy="24" r="14" />
            <circle cx="80" cy="106" r="14" />
            <circle cx="126" cy="66" r="17" />
          </g>
          <g className="pk" fill="#edf5f8">
            <rect x="-8" y="-5.500" width="16" height="11" rx="4" />
            <rect x="-8" y="-5.500" width="16" height="11" rx="4" />
            <rect x="-8" y="-5.500" width="16" height="11" rx="4" />
          </g>
        </svg>
      </button>
      <button
        className="stk"
        id="sk5"
        data-go="#work"
        data-pick="helpdesk"
        aria-label="A question from Campus Helpdesk. See the project."
      >
        How does FFCS work?
      </button>
      <button
        className="stk"
        id="sk6"
        data-go="#work"
        data-pick="bank"
        aria-label="A line from a sample bank statement. See BankStatementRAG."
      >
        <span>Canteen lunch</span>
        <b>₹140</b>
      </button>
    </section>
  );
}
