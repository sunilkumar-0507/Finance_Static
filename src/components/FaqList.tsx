import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

export type Faq = { q: string; a: string };

/** Accessible accordion built on native <details>; works without JavaScript. */
export function FaqList({ faqs, className = "" }: { faqs: Faq[]; className?: string }) {
  return (
    <Reveal className={`divide-y divide-line border-y border-line ${className}`}>
      {faqs.map((f) => (
        <details key={f.q} className="faq-item group">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-left">
            <span className="font-display text-[1.05rem] font-semibold leading-snug text-ink transition-colors group-hover:text-violet-600 group-open:text-violet-600">{f.q}</span>
            <Plus aria-hidden className="faq-icon mt-0.5 size-5 shrink-0 text-violet-600 transition-transform duration-200" />
          </summary>
          <p className="faq-answer max-w-[46rem] pb-6 pr-10 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </Reveal>
  );
}
