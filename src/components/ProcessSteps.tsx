import { Reveal } from "./Reveal";

export type Step = { title: string; body: string };

/** Numbered process. "row" for wide sections, "stack" for narrow columns. */
export function ProcessSteps({ steps, layout = "row" }: { steps: Step[]; layout?: "row" | "stack" }) {
  if (layout === "stack") {
    return (
      <ol className="relative space-y-8 border-l border-line pl-8">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <Reveal delay={i * 0.08} y={18}>
            <span className="absolute -left-[2.6rem] top-0 flex size-6 items-center justify-center rounded-full bg-violet-600 text-[0.7rem] font-semibold text-white ring-4 ring-white">
              {i + 1}
            </span>
            <h3 className="text-base font-semibold">{s.title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className={`grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 ${steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="group relative bg-white transition-colors duration-300 hover:bg-violet-50/60">
          <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-violet-600 transition-transform duration-500 ease-out group-hover:scale-x-100" />
          <Reveal delay={i * 0.1} y={18} className="h-full p-7">
          <span className="font-display text-sm font-semibold tabular-nums text-violet-600">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-5 text-[1.05rem] font-semibold">{s.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.body}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
