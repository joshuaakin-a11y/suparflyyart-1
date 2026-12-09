import type { StudioEvent } from "@/data/story/events";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/**
 * Reads a plain YYYY-MM-DD date exactly as written — no Date object, no time
 * zone, no locale — so the server and every browser render the same text
 * (anything else risks a hydration mismatch).
 */
function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { day: d, month: MONTHS[m - 1], year: y };
}

/** "FEB 2027" under the day, or for a run "12 – 28" over "FEB 2027" (months shown when they differ). */
function DateBlock({ date, endDate }: { date: string; endDate?: string }) {
  const a = parts(date);
  const b = endDate ? parts(endDate) : null;
  const sameMonth = b && b.month === a.month && b.year === a.year;
  return (
    <div className="story-date">
      <p className="font-display text-[clamp(2.6rem,5vw,3.6rem)] font-light leading-none">
        {a.day}
        {b && (
          <>
            <span className="mx-2 text-denim/50" aria-hidden="true">–</span>
            {b.day}
          </>
        )}
      </p>
      <p className="mt-2 font-ui text-[0.72rem] font-medium uppercase tracking-[0.24em] text-denim/75">
        {b && !sameMonth ? `${a.month} – ${b.month} ${b.year}` : `${a.month} ${a.year}`}
      </p>
    </div>
  );
}

export function EventsList({ upcoming, past }: { upcoming: StudioEvent[]; past: StudioEvent[] }) {
  return (
    <>
      {upcoming.length ? (
        <ul className="border-t border-denim/20">
          {upcoming.map((e) => (
            <li
              key={e.id}
              className="grid gap-5 border-b border-denim/20 py-9 md:grid-cols-[12rem_1fr_auto] md:items-center md:gap-10"
            >
              <DateBlock date={e.date} endDate={e.endDate} />
              <div>
                <p className="font-ui text-[0.68rem] font-medium uppercase tracking-[0.26em] text-balloon">{e.type}</p>
                <h3 className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-normal leading-tight">{e.title}</h3>
                <p className="mt-2 font-ui text-[0.95rem] text-denim/75">
                  {e.venue} <span aria-hidden="true">·</span> {e.city}
                  {e.time && (
                    <>
                      {" "}
                      <span aria-hidden="true">·</span> {e.time}
                    </>
                  )}
                </p>
              </div>
              {e.link && (
                <a
                  href={e.link.href}
                  className="art-bid-button justify-self-start font-ui text-[0.72rem] font-medium uppercase tracking-[0.24em] md:justify-self-end"
                >
                  {e.link.label} <span aria-hidden="true">→</span>
                  <span className="sr-only"> — {e.title}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-ui text-denim/75">Nothing scheduled right now — check back soon.</p>
      )}

      {past.length > 0 && (
        <div className="mt-14">
          <h3 className="font-ui text-[0.7rem] font-medium uppercase tracking-[0.3em] text-denim/60">Past</h3>
          <ul className="mt-4 font-ui text-[0.9rem] text-denim/60">
            {past.map((e) => {
              const p = parts(e.date);
              return (
                <li key={e.id} className="flex flex-wrap gap-x-3 border-b border-denim/10 py-3">
                  <span className="w-24 shrink-0 tabular-nums">
                    {p.month} {p.year}
                  </span>
                  <span className="text-denim/80">{e.title}</span>
                  <span aria-hidden="true">·</span>
                  <span>{e.type}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
