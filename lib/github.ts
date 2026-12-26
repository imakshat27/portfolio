import snapshot from "./github-snapshot.json";

const USER = "imakshat27";

export type GithubYear = {
  /** First day in `days`, as YYYY-MM-DD. */
  from: string;
  /** Contributions per day, oldest first. */
  days: number[];
  total: number;
  active: number;
  best: number;
  bestDay: string;
  asOf: string;
};

/** Reads the public contribution calendar. Runs once per build. */
async function read(): Promise<{ from: string; n: number[] }> {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const html = await res.text();
  const counts = new Map(
    [...html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g)].map(
      ([, id, n]) => [id, n === "No" ? 0 : Number(n.replaceAll(",", ""))],
    ),
  );
  const days = [...html.matchAll(/data-date="([\d-]+)"[^>]*\bid="([^"]+)"/g)]
    .map(([, date, id]) => ({ date, n: counts.get(id) }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 360 || days.some((d) => d.n === undefined)) {
    throw new Error("The contribution calendar changed shape");
  }
  return { from: days[0].date, n: days.map((d) => d.n!) };
}

export async function githubYear(): Promise<GithubYear> {
  const { from, n } = await read().catch((error) => {
    console.warn("Using the saved GitHub numbers:", error);
    return snapshot;
  });
  const day = (i: number, year?: "numeric") =>
    new Date(Date.parse(`${from}T12:00:00Z`) + i * 864e5).toLocaleDateString("en-GB", {
      timeZone: "UTC",
      day: "numeric",
      month: "long",
      year,
    });
  const best = Math.max(...n);
  return {
    from,
    days: n,
    total: n.reduce((a, b) => a + b, 0),
    active: n.filter(Boolean).length,
    best,
    bestDay: day(n.indexOf(best)),
    asOf: day(n.length - 1, "numeric"),
  };
}
