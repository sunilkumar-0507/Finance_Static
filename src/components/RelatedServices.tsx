import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, type ServiceSlug } from "@/lib/services";
import { Reveal } from "./Reveal";

/** Internal links to the other services, shown near the foot of each service page. */
export function RelatedServices({ current }: { current: ServiceSlug }) {
  const others = services.filter((s) => s.slug !== current);
  return (
    <section className="border-t border-line">
      <div className="container-site py-16 lg:py-20">
        <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Other services</h2>
        <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {others.map((s, i) => (
            <li key={s.slug} className="bg-white">
              <Reveal delay={i * 0.06} y={14} className="h-full">
              <Link href={s.href} className="group flex h-full flex-col justify-between gap-6 p-5 transition-colors duration-300 hover:bg-violet-50">
                <span className="font-display font-bold text-ink group-hover:text-violet-600">{s.name}</span>
                <ArrowRight aria-hidden className="size-4 text-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-violet-600" />
              </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
