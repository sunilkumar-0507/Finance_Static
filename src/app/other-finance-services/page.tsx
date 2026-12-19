import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryBand } from "@/components/EnquiryBand";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { SectionIntro } from "@/components/SectionIntro";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";
import { services } from "@/lib/services";

const description =
  "Have a finance requirement that is not covered by our gold, vehicle, personal or business finance? Tell ASR Finance about it and we will let you know if we can help.";

export const metadata = pageMetadata({
  title: "Other Finance Services",
  description,
  path: "/other-finance-services",
});

/**
 * CONFIRM WITH CLIENT: if ASR Finance offers further specific products, list
 * them here as { name, body } entries. Leave empty until they are confirmed.
 */
const additionalServices: { name: string; body: string }[] = [];

export default function OtherFinanceServicesPage() {
  const core = services.filter((s) => s.slug !== "other-finance-services");
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Other Finance Services", serviceType: "Financial services", description, path: "/other-finance-services" })} />

      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-site pt-10 lg:pt-14">
          <Breadcrumbs items={[{ name: "Other Finance Services", path: "/other-finance-services" }]} />
          <div className="grid gap-10 pb-16 pt-12 lg:grid-cols-12 lg:pb-20 lg:pt-16">
            <div className="lg:col-span-7">
              <p className="eyebrow">Other finance services</p>
              <h1 className="h-display mt-5">Not every requirement fits a category</h1>
            </div>
            <p className="lede lg:col-span-4 lg:col-start-9 lg:pt-14">
              If you need finance for something not covered by our main services, tell us about it. We will give you a straight
              answer on whether we can help.
            </p>
          </div>
        </div>
        <div className="container-site pb-16 lg:pb-20">
          <Photo name="town" priority sizes="(min-width: 1216px) 1216px, 100vw" className="aspect-[16/9] lg:aspect-[3/1]" />
        </div>
      </section>

      {additionalServices.length > 0 && (
        <section>
          <div className="container-site py-20 lg:py-24">
            <SectionIntro eyebrow="Also offered" title="Additional services" />
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {additionalServices.map((s) => (
                <div key={s.name} className="border-t-2 border-ink pt-6">
                  <h3 className="text-lg font-bold">{s.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main services reminder + enquiry */}
      <section>
        <div className="container-site grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <SectionIntro
              eyebrow="Start with our main services"
              title="Is your need covered here?"
              body="Many requirements turn out to fit one of these. Each page lists eligibility, documents and the process."
            />
            <ul className="mt-10 border-t border-line">
              {core.map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link href={s.href} className="group flex items-center justify-between gap-4 py-5">
                    <span>
                      <span className="block font-display text-lg font-bold group-hover:text-violet-600">{s.name}</span>
                      <span className="mt-1 block text-[0.95rem] text-muted">{s.summary}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-ink/40 group-hover:text-violet-600" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border border-line bg-paper p-6 sm:p-10">
              <h2 className="text-2xl font-bold">Describe your requirement</h2>
              <p className="mt-3 leading-relaxed text-muted">
                A few lines about what you need and roughly when you need it is enough for us to respond.
              </p>
              <div className="mt-8">
                <EnquiryForm defaultService="Other Finance Services" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryBand title="Prefer to talk it through?" body="Contact us and explain your requirement. If we cannot help, we will tell you so." />
    </>
  );
}
