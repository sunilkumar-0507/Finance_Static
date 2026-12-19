import { Check } from "lucide-react";
import { Reveal } from "./Reveal";

export function Checklist({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <Reveal><ul className={`grid gap-x-10 gap-y-3.5 ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-ink/85">
          <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-violet-100">
            <Check className="size-3 text-violet-700" strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul></Reveal>
  );
}
