import { format } from "date-fns";
import { CalendarCheck, CalendarClock } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import type { YatraDates } from "@/lib/data/yatra-dates";

const fmt = (iso: string) => format(new Date(`${iso}T00:00:00+05:30`), "d MMMM yyyy");

/** Opening-date table for a yatra. Announced dates also get Event markup. */
export function YatraDatesTable({ dates, label }: { dates: YatraDates; label: string }) {
  const events = dates.shrines
    .filter((s) => s.date)
    .map((s) => ({
      "@context": "https://schema.org",
      "@type": "Event",
      name: [s.name, label, dates.year].filter(Boolean).join(" "),
      startDate: s.date,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: s.name, address: s.place },
      description: s.howAnnounced,
    }));

  return (
    <div>
      {events.map((e, i) => (
        <JsonLd key={i} data={e} />
      ))}
      <p className="text-sm text-muted-foreground">
        Last updated <time dateTime={dates.lastUpdated}>{fmt(dates.lastUpdated)}</time>. We update this page the day
        each date is officially announced.
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="bg-muted/60">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">Shrine</th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">{dates.year} date</th>
              <th scope="col" className="px-4 py-3 font-semibold text-foreground">How the date is set</th>
              {dates.shrines.some((s) => s.winterSeat) && (
                <th scope="col" className="px-4 py-3 font-semibold text-foreground">Winter seat</th>
              )}
            </tr>
          </thead>
          <tbody>
            {dates.shrines.map((s) => (
              <tr key={s.name} className="border-t border-border align-top">
                <th scope="row" className="px-4 py-3 font-medium text-foreground">
                  {s.name}
                  <span className="block text-xs font-normal text-muted-foreground">{s.place}</span>
                </th>
                <td className="px-4 py-3">
                  {s.date ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                      <CalendarCheck className="size-4" /> {fmt(s.date)}
                    </span>
                  ) : (
                    <span className="inline-flex flex-col gap-0.5">
                      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                        <CalendarClock className="size-4 text-muted-foreground" /> Not announced yet
                      </span>
                      <span className="text-xs text-muted-foreground">Expected: {s.expectedWindow}</span>
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-foreground/90">{s.howAnnounced}</td>
                {dates.shrines.some((x) => x.winterSeat) && (
                  <td className="px-4 py-3 text-foreground/90">{s.winterSeat ?? ""}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
