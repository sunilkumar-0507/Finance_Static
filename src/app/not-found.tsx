import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { services } from "@/lib/services";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section>
      <div className="container-site grid gap-14 py-24 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-6">
          <p className="eyebrow">404</p>
          <h1 className="h-display mt-5">This page could not be found</h1>
          <p className="lede mt-6">The link may be out of date, or the page may have moved.</p>
          <ButtonLink href="/" className="mt-9" arrow>Go to the homepage</ButtonLink>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Our services</p>
          <ul className="mt-4 border-t border-line">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link href={s.href} className="block py-3.5 font-semibold hover:text-violet-600">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
