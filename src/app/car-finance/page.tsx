import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { Checklist } from "@/components/Checklist";
import { DocumentTable } from "@/components/DocumentTable";
import { EnquiryBand } from "@/components/EnquiryBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { ProcessSteps } from "@/components/ProcessSteps";
import { RelatedServices } from "@/components/RelatedServices";
import { SectionIntro } from "@/components/SectionIntro";
import { faqGroups } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

const description =
  "Car finance from ASR Finance for new and pre-owned cars. Check eligibility for salaried and self-employed applicants, the documents required and the application process.";

export const metadata = pageMetadata({
  title: "Car Finance – New and Pre-Owned Cars",
  description,
  path: "/car-finance",
  image: "/images/car.jpg",
  imageAlt: "A silver hatchback parked on a residential street",
});

export default function CarFinancePage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Car Finance", serviceType: "Car loan", description, path: "/car-finance" })} />

      {/* Hero: title row, then a wide photograph */}
      <section>
        <div className="container-site pt-10 lg:pt-14">
          <Breadcrumbs items={[{ name: "Car Finance", path: "/car-finance" }]} />
          <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">Car finance</p>
              <h1 className="h-display mt-5">Finance for the car you have chosen</h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="lede">For a new car from the showroom or a pre-owned car in good condition.</p>
              <ButtonLink href="/contact" className="hero-actions mt-7" arrow>Enquire about car finance</ButtonLink>
            </div>
          </div>
        </div>
        <div className="container-site mt-12 lg:mt-16">
          <Photo name="car" priority sizes="(min-width: 1216px) 1216px, 100vw" className="aspect-[16/9] lg:aspect-[21/9]" position="center 60%" />
        </div>
      </section>

      {/* New vs pre-owned */}
      <section>
        <div className="container-site py-20 lg:py-28">
          <SectionIntro
            eyebrow="What we finance"
            title="New and pre-owned cars"
            body="The process is similar for both. The difference lies mainly in how the vehicle is assessed and the documents that come with it."
          />
          <div className="mt-14 grid gap-px border border-line bg-line md:grid-cols-2">
            <article className="bg-white p-8 lg:p-12">
              <h3 className="text-2xl font-bold">New car finance</h3>
              <p className="mt-4 leading-relaxed text-muted">
                For a new car bought from an authorised dealer. Bring the dealer&apos;s proforma invoice or quotation, and we will
                work out the finance against the on-road price.
              </p>
              <h4 className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-subtle">You will need</h4>
              <div className="mt-4">
                <Checklist items={["Dealer quotation or proforma invoice", "Your KYC and income documents"]} />
              </div>
            </article>
            <article className="bg-white p-8 lg:p-12">
              <h3 className="text-2xl font-bold">Pre-owned car finance</h3>
              <p className="mt-4 leading-relaxed text-muted">
                For a used car bought from a dealer or an individual seller. The finance depends on the car&apos;s age, condition
                and valuation, together with your eligibility.
              </p>
              <h4 className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-subtle">You will need</h4>
              <div className="mt-4">
                <Checklist items={["Copy of the registration certificate (RC)", "Valid insurance", "Your KYC and income documents"]} />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="bg-navy-50">
        <div className="container-site grid gap-14 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="Eligibility" title="Who can apply" body="Indian residents with a regular, verifiable source of income." />
          </div>
          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-8">
            <div>
              <h3 className="border-b border-line-strong pb-4 text-lg font-bold">Salaried applicants</h3>
              <div className="mt-6">
                <Checklist
                  items={[
                    "Aged 21 years or above at the time of application",
                    "In continuous employment, with salary credited to a bank account",
                    "A satisfactory repayment and credit history",
                  ]}
                />
              </div>
            </div>
            <div>
              <h3 className="border-b border-line-strong pb-4 text-lg font-bold">Self-employed applicants</h3>
              <div className="mt-6">
                <Checklist
                  items={[
                    "Aged 21 years or above at the time of application",
                    "An established business or profession with income records",
                    "A satisfactory repayment and credit history",
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section>
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="Documentation" title="Documents required" />
          </div>
          <div className="lg:col-span-8">
            <DocumentTable
              rows={[
                { label: "Proof of identity", items: "Aadhaar card, PAN card (mandatory), voter ID, passport or driving licence." },
                { label: "Proof of address", items: "Aadhaar card, passport, voter ID, utility bill or rental agreement." },
                { label: "Income – salaried", items: "Recent salary slips, Form 16 or income tax returns, and bank statements." },
                { label: "Income – self-employed", items: "Income tax returns, proof of business and bank statements." },
                { label: "Vehicle documents", items: "Dealer quotation for a new car; RC and insurance copy for a pre-owned car." },
                { label: "Photographs", items: "Recent passport-size photographs." },
              ]}
              note="The exact list depends on your profile and the vehicle. We confirm it with you at the start, so there are no surprises later."
            />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line bg-paper">
        <div className="container-site py-20 lg:py-24">
          <SectionIntro eyebrow="Application process" title="How to apply for car finance" />
          <div className="mt-12">
            <ProcessSteps
              steps={[
                { title: "Share your requirement", body: "Tell us about the car you have chosen and send the quotation, or the RC for a pre-owned car." },
                { title: "Submit documents", body: "Provide your KYC and income documents. We tell you exactly what is needed." },
                { title: "Assessment", body: "We assess your application and, for a pre-owned car, the vehicle itself." },
                { title: "Agreement and payment", body: "Review and sign the agreement. Payment is made towards the vehicle as agreed." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="FAQ" title="Car finance questions" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={faqGroups.find((g) => g.id === "vehicle")!.faqs} />
          </div>
        </div>
      </section>

      <RelatedServices current="car-finance" />
      <EnquiryBand title="Planning to buy a car?" body="Send us the details of the car and we will explain the finance, the documents and what happens next." />
    </>
  );
}
