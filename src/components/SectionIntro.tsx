import { Reveal } from "./Reveal";

export function SectionIntro({ eyebrow, title, body, className = "" }: { eyebrow?: string; title: string; body?: string; className?: string }) {
  return (
    <Reveal className={className}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`h-section ${eyebrow ? "mt-5" : ""}`}>{title}</h2>
      {body && <p className="mt-5 max-w-xl leading-relaxed text-muted">{body}</p>}
    </Reveal>
  );
}
