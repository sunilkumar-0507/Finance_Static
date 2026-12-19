import { Breadcrumbs } from "./Breadcrumbs";

/** Header for text-led pages (FAQ, contact, legal). */
export function PageHeader({
  title,
  lede,
  crumbs,
  eyebrow,
}: {
  title: string;
  lede?: string;
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
}) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="container-site pb-14 pt-10 lg:pb-20 lg:pt-14">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-3xl lg:mt-14">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className={`h-display ${eyebrow ? "mt-5" : ""}`}>{title}</h1>
          {lede && <p className="lede mt-6 max-w-2xl">{lede}</p>}
        </div>
      </div>
    </section>
  );
}
