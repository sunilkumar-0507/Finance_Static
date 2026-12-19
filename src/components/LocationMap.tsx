import { MapPin, Navigation } from "lucide-react";
import { directionsUrl, formattedAddress, mapEmbedUrl, site } from "@/lib/site";

/** Office location: an embedded Google Map plus a button that opens directions in Google Maps. */
export function LocationMap() {
  const address = formattedAddress();
  if (!address) return null;

  return (
    <section aria-labelledby="visit-us" className="border-t border-line bg-paper">
      <div className="container-site grid gap-10 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
        <div className="lg:col-span-4">
          <p className="eyebrow">Visit us</p>
          <h2 id="visit-us" className="h-section mt-4">Find our office</h2>
          <p className="mt-5 flex gap-3 leading-relaxed text-ink">
            <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-violet-600" strokeWidth={1.75} />
            <span>{address}</span>
          </p>
          <a
            href={directionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-violet-600 px-7 font-semibold text-white transition-all duration-300 hover:-translate-y-px hover:bg-violet-700 sm:w-auto"
          >
            <Navigation aria-hidden className="size-4" /> Get directions
          </a>
          <p className="mt-3 text-[0.8125rem] text-subtle">Opens Google Maps with directions from your location.</p>
        </div>

        <div className="lg:col-span-8">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-line bg-sand shadow-card sm:aspect-[16/9]">
            <iframe
              src={mapEmbedUrl()}
              title={`Map showing the location of ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
