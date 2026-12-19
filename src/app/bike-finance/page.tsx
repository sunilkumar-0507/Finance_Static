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
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

const description =
  "Two-wheeler finance from ASR Finance for motorcycles and scooters. See who can apply, the documents you need and how the application works.";

export const metadata = pageMetadata({
  title: "Bike Finance – Two-Wheeler Finance",
  description,
  path: "/bike-finance",
  image: "/images/scooter.jpg",
  imageAlt: "A mint-green scooter parked on a city street",
});

const faqs = [
  {
    q: "Which two-wheelers can I get finance for?",
    a: "Motorcycles and scooters, including electric scooters. Tell us the model you are considering and we will confirm the details.",
  },
  {
    q: "Do I need a driving licence to apply?",
    a: "A valid driving licence is usually required, and it also serves as proof of identity and address.",
  },
  {
    q: "How long does the process take?",
    a: "It depends on how quickly documents are submitted and verified. Having the dealer quotation and your documents ready helps.",
  },
  {
    q: "Will the finance be noted on my registration certificate?",
    a: "Yes. The finance is recorded on the registration certificate as required, and this is removed once the finance is fully repaid.",
  },
];

export default function BikeFinancePage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Bike Finance", serviceType: "Two-wheeler loan", description, path: "/bike-finance" })} />

      {/* Hero */}
      <section className="border-b border-line">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="container-site flex flex-col pb-16 pt-10 lg:mr-0 lg:max-w-[38rem] lg:pb-24 lg:pt-14 lg:pr-14">
            <Breadcrumbs items={[{ name: "Bike Finance", path: "/bike-finance" }]} />
            <div className="mt-12 lg:my-auto lg:pt-10">
              <p className="eyebrow">Bike finance</p>
              <h1 className="h-display mt-5">Two-wheeler finance, kept simple</h1>
              <p className="lede mt-6">
                For a motorcycle or scooter to get to work, run errands, or serve your business. Fewer documents, a short process.
              </p>
              <ButtonLink href="/contact" className="hero-actions mt-9" arrow>Enquire about bike finance</ButtonLink>
            </div>
          </div>
          <Photo name="scooter" priority sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]" />
        </div>
      </section>

      {/* Overview + eligibility */}
      <section>
        <div className="container-site grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-6">
            <SectionIntro eyebrow="Two-wheeler finance" title="What it covers" />
            <div className="mt-6 space-y-5 leading-relaxed text-muted">
              <p>
                Bike finance helps you buy a new two-wheeler and pay for it in instalments. It is available for commuter
                motorcycles, scooters and electric two-wheelers bought from an authorised dealer.
              </p>
              <p>
                Bring us the dealer&apos;s quotation for the model you have chosen. We explain the finance available, your
                instalments and the applicable charges before you sign.
              </p>
            </div>
            <Photo name="motorbike" sizes="(min-width: 1024px) 45vw, 100vw" className="mt-10 aspect-[16/9]" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border border-line p-8 lg:p-10">
              <h2 className="text-2xl font-bold">Eligibility</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">You can usually apply if you are:</p>
              <div className="mt-6">
                <Checklist
                  items={[
                    "An Indian resident aged 18 years or above",
                    "Salaried, self-employed, or earning a regular income",
                    "Able to provide valid KYC documents",
                    "Holding a valid driving licence",
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="bg-paper">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="Documentation" title="Documents you will need" />
          </div>
          <div className="lg:col-span-8">
            <DocumentTable
              rows={[
                { label: "Proof of identity", items: "Aadhaar card, PAN card, voter ID or driving licence." },
                { label: "Proof of address", items: "Aadhaar card, driving licence, voter ID or a recent utility bill." },
                { label: "Proof of income", items: "Salary slips or bank statements, as applicable." },
                { label: "Vehicle quotation", items: "Quotation from the dealer for the two-wheeler you are buying." },
                { label: "Photographs", items: "Recent passport-size photographs." },
              ]}
              note="We confirm the final list when you enquire."
            />
          </div>
        </div>
      </section>

      {/* Process + FAQ side by side */}
      <section>
        <div className="container-site grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <SectionIntro eyebrow="Application process" title="Four steps to your two-wheeler" />
            <div className="mt-10">
              <ProcessSteps
                layout="stack"
                steps={[
                  { title: "Choose your two-wheeler", body: "Pick the model and get a quotation from the dealer." },
                  { title: "Contact us", body: "Share the quotation and your details. We will list the documents." },
                  { title: "Verification", body: "We verify your documents and assess the application." },
                  { title: "Sign and ride", body: "Sign the agreement; payment is made to the dealer as agreed." },
                ]}
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionIntro eyebrow="FAQ" title="Bike finance questions" />
            <FaqList faqs={faqs} className="mt-10" />
          </div>
        </div>
      </section>

      <RelatedServices current="bike-finance" />
      <EnquiryBand title="Picked out a two-wheeler?" body="Send us the quotation and we will take it from there." />
    </>
  );
}
