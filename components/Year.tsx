import type { GithubYear } from "@/lib/github";
export default function Year({ year }: { year: GithubYear }) {
  const total = year.total.toLocaleString("en");
  return (
    <section id="year">
      <div className="up">
        <h2 aria-label="My last year on GitHub">
          {"My last year on "}
          <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
            <use href="#i-github" />
          </svg>
        </h2>
        <dl className="nums">
          <div>
            <dt>contributions</dt>
            <dd>{total}</dd>
          </div>
          <div>
            <dt>days I showed up</dt>
            <dd>{year.active}</dd>
          </div>
          <div>
            <dt>in one day, {year.bestDay}</dt>
            <dd>{year.best}</dd>
          </div>
        </dl>
        <div className="yearbox">
          <canvas
            id="days"
            role="img"
            aria-label={`${total} GitHub contributions over the last year, on ${year.active} different days. The most in one day was ${year.best}, on ${year.bestDay}.`}
          ></canvas>
        </div>
        <div className="yearfoot">
          <div className="yb">
            <button className="do alt" data-y="0" aria-pressed="true">
              By day
            </button>
            <button className="do alt" data-y="1" aria-pressed="false">
              By month
            </button>
            <button className="do alt" data-y="2" aria-pressed="false">
              By weekday
            </button>
            <button className="do" id="hear">
              Hear it
            </button>
          </div>
          <p id="yearsay">Point at a day to see its count.</p>
        </div>
        <p className="soft">
          Counted on {year.asOf} from <a href="https://github.com/imakshat27">my public profile</a>.
        </p>
      </div>
    </section>
  );
}
