import { ButtonLink } from "./Button";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

/** Closing call-to-action used at the foot of content pages. */
export function EnquiryBand({
  title = "Talk to us about your requirement.",
  body = "Tell us what you need and we will explain the options, documents and next steps before you commit to anything.",
}: { title?: string; body?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="absolute inset-x-0 top-0 flex h-1">
        <span className="flex-[3] bg-violet-600" />
        <span className="flex-1 bg-violet-300" />
      </div>
      <div className="container-site grid items-end gap-8 py-16 md:grid-cols-[1fr_auto] lg:py-20">
        <Reveal className="max-w-2xl">
          <h2 className="h-section text-white">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">{body}</p>
        </Reveal>
        <Reveal delay={0.12} className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" arrow>Make an enquiry</ButtonLink>
          {site.contact.phone && (
            <a href={`tel:${site.contact.phoneHref}`} className="inline-flex min-h-12 items-center rounded-sm border border-white/30 px-6 font-semibold text-white hover:border-white">
              Call {site.contact.phone}
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}
