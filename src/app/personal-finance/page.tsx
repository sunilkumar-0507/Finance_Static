import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/Button";
import { Checklist } from "@/components/Checklist";
import { DocumentTable } from "@/components/DocumentTable";
import { EnquiryBand } from "@/components/EnquiryBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { RelatedServices } from "@/components/RelatedServices";
import { SectionIntro } from "@/components/SectionIntro";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

const description =
  "Personal finance from ASR Finance for planned personal and family expenses. Eligibility for salaried and self-employed applicants, documents and common questions.";

export const metadata = pageMetadata({
  title: "Personal Finance",
  description,
  path: "/personal-finance",
  image: "/images/home-interior.jpg",
  imageAlt: "The bright interior of a newly finished family home",
});

const uses = [
  { t: "Family functions", d: "Weddings, ceremonies and other occasions you are planning for." },
  { t: "Education", d: "Admission and tuition fees, books and related costs." },
  { t: "Medical expenses", d: "Treatment and hospital costs not covered by insurance." },
  { t: "Home improvement", d: "Repairs, renovation, furniture and appliances." },
  { t: "Travel", d: "Planned travel for family or personal reasons." },
  { t: "Other planned expenses", d: "Speak to us about your requirement." },
];

const faqs = [
  {
    q: "Do I need to give security for personal finance?",
    a: "Personal finance is generally assessed on your income and repayment capacity. We will tell you if any security or guarantor is required for your application.",
  },
  {
    q: "Can self-employed people apply?",
    a: "Yes. Self-employed applicants provide income tax returns and bank statements in place of salary slips.",
  },
  {
    q: "How is the finance amount decided?",
    a: "It depends on your income, existing obligations, repayment history and our assessment. You will see the amount, rate, tenure and charges before you accept.",
  },
  {
    q: "Does my credit history matter?",
    a: "Yes. As part of the assessment we check your credit history with credit information companies, with your consent.",
  },
];

export default function PersonalFinancePage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Personal Finance", serviceType: "Personal loan", description, path: "/personal-finance" })} />

      {/* Hero */}
      <section className="bg-paper">
        <div className="container-site pt-10 lg:pt-14">
          <Breadcrumbs items={[{ name: "Personal Finance", path: "/personal-finance" }]} />
        </div>
        <div className="container-site grid gap-12 pb-20 pt-12 lg:grid-cols-12 lg:pb-28 lg:pt-16">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="grid grid-cols-5 gap-4">
              <Photo name="homeInterior" priority sizes="(min-width: 1024px) 30vw, 60vw" className="col-span-3 aspect-[3/4]" />
              <Photo name="wedding" sizes="(min-width: 1024px) 20vw, 40vw" className="col-span-2 mt-16 aspect-[3/4]" />
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8 lg:pt-10">
            <p className="eyebrow">Personal finance</p>
            <h1 className="h-display mt-5">For the expenses you plan for</h1>
            <p className="lede mt-6">
              Some costs are too large to meet from one month&apos;s income but too important to postpone. Personal finance spreads
              them into instalments that fit your budget.
            </p>
            <ButtonLink href="/contact" className="hero-actions mt-9" arrow>Enquire about personal finance</ButtonLink>
          </div>
        </div>
      </section>

      {/* Uses */}
      <section>
        <div className="container-site py-20 lg:py-28">
          <SectionIntro
            eyebrow="Service details"
            title="What customers use it for"
            body="Personal finance can be used for most legitimate personal and family needs. A few common examples:"
          />
          <dl className="mt-12 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
            {uses.map((u) => (
              <div key={u.t} className="border-b border-line py-7 sm:pr-10">
                <dt className="font-display text-lg font-bold">{u.t}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{u.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Eligibility + documents */}
      <section className="bg-navy-50">
        <div className="container-site grid gap-16 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <SectionIntro eyebrow="Eligibility" title="Who can apply" />
            <div className="mt-8">
              <Checklist
                items={[
                  "Indian residents aged 21 years or above",
                  "Salaried with a regular monthly income, or self-employed with income records",
                  "A satisfactory credit and repayment history",
                  "Able to provide valid KYC documents",
                ]}
              />
            </div>
          </div>
          <div>
            <SectionIntro eyebrow="Documentation" title="Documents required" />
            <div className="mt-8">
              <DocumentTable
                rows={[
                  { label: "Identity and address", items: "Aadhaar card, PAN card, and passport, voter ID or driving licence." },
                  { label: "Income – salaried", items: "Last three months' salary slips and six months' bank statements." },
                  { label: "Income – self-employed", items: "Income tax returns and recent bank statements." },
                  { label: "Photographs", items: "Recent passport-size photographs." },
                ]}
                note="Indicative list. We confirm the documents for your profile when you contact us."
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="FAQ" title="Personal finance questions" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <RelatedServices current="personal-finance" />
      <EnquiryBand />
    </>
  );
}
