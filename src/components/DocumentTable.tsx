import { Reveal } from "./Reveal";

/** Two-column list of document groups: what it is for, and what is accepted. */
export function DocumentTable({ rows, note }: { rows: { label: string; items: string }[]; note?: string }) {
  return (
    <Reveal>
      <dl className="divide-y divide-line border-y border-line">
        {rows.map((r) => (
          <div key={r.label} className="grid gap-1 py-4 transition-colors duration-200 hover:bg-violet-50/50 sm:grid-cols-[13rem_1fr] sm:gap-8 sm:px-3">
            <dt className="text-[0.95rem] font-semibold text-ink">{r.label}</dt>
            <dd className="leading-relaxed text-muted">{r.items}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="mt-4 text-sm leading-relaxed text-subtle">{note}</p>}
    </Reveal>
  );
}
