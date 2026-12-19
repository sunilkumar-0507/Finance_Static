import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { formattedAddress, site } from "@/lib/site";

/** Lists only the contact channels that have been configured in lib/site.ts. */
export function ContactDetails({ className = "" }: { className?: string }) {
  const address = formattedAddress();
  const rows = [
    site.contact.phone && {
      icon: Phone,
      label: "Phone",
      value: <a href={`tel:${site.contact.phoneHref}`} className="hover:underline">{site.contact.phone}</a>,
    },
    site.contact.whatsapp && {
      icon: MessageCircle,
      label: "WhatsApp",
      value: (
        <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:underline">
          Message us on WhatsApp
        </a>
      ),
    },
    site.contact.email && {
      icon: Mail,
      label: "Email",
      value: <a href={`mailto:${site.contact.email}`} className="break-all hover:underline">{site.contact.email}</a>,
    },
    address && { icon: MapPin, label: "Address", value: <span>{address}</span> },
    site.hours.length > 0 && {
      icon: Clock,
      label: "Office hours",
      value: (
        <span className="block space-y-0.5">
          {site.hours.map((h) => (
            <span key={h.days} className="block">{h.days}: {h.time}</span>
          ))}
        </span>
      ),
    },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: React.ReactNode }[];

  if (rows.length === 0) return null;

  return (
    <dl className={`divide-y divide-line border-y border-line ${className}`}>
      {rows.map((r) => (
        <div key={r.label} className="flex gap-4 py-4">
          <r.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-violet-600" strokeWidth={1.75} />
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">{r.label}</dt>
            <dd className="mt-1 text-ink">{r.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
