import Link from "next/link";
import { Logo } from "./Logo";
import { services } from "@/lib/services";
import { directionsUrl, formattedAddress, site, whatsappUrl } from "@/lib/site";

const company = [
  { label: "About Us", href: "/about" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const address = formattedAddress();

  return (
    <footer className="border-t border-line bg-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-5 lg:col-span-4">
          <Logo className="w-[64px]" nameClassName="text-[1.5rem]" />
          <p className="mt-6 max-w-xs leading-relaxed text-muted">
            Gold, vehicle, personal and business finance, explained clearly and handled in person.
          </p>
          {(site.contact.phone || site.contact.email || address) && (
            <address className="mt-6 space-y-1.5 text-[0.95rem] not-italic text-ink">
              {address && <p className="text-muted">{address}</p>}
              {address && (
                <p>
                  <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold text-violet-700 hover:underline">
                    Get directions
                  </a>
                </p>
              )}
              {site.contact.phone && (
                <p><a href={`tel:${site.contact.phoneHref}`} className="hover:underline">{site.contact.phone}</a></p>
              )}
              {site.contact.whatsapp && (
                <p><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp us</a></p>
              )}
              {site.contact.email && (
                <p><a href={`mailto:${site.contact.email}`} className="hover:underline">{site.contact.email}</a></p>
              )}
            </address>
          )}
        </div>

        <FooterColumn title="Services" className="md:col-span-4 lg:col-span-3 lg:col-start-6">
          {services.map((s) => (
            <li key={s.slug}><Link href={s.href} className="hover:text-ink">{s.name}</Link></li>
          ))}
        </FooterColumn>

        <FooterColumn title="Company" className="md:col-span-3 lg:col-span-2">
          {company.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-ink">{l.label}</Link></li>
          ))}
        </FooterColumn>

        <FooterColumn title="Legal" className="md:col-span-3 lg:col-span-2">
          {legal.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-ink">{l.label}</Link></li>
          ))}
        </FooterColumn>
      </div>

      <div className="bg-ink text-white/70">
        <div className="container-site flex flex-col gap-3 py-6 text-[0.8125rem] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          {site.registration ? <p>{site.registration}</p> : (
            <p>Finance is subject to eligibility, verification and the terms applicable at the time of application.</p>
          )}
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-subtle">{title}</h2>
      <ul className="mt-5 space-y-3 text-[0.95rem] text-muted">{children}</ul>
    </div>
  );
}
