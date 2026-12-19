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
  "Gold finance from ASR Finance: finance against your gold ornaments, valued in your presence for purity and weight. Eligibility, documents and process explained.";

export const metadata = pageMetadata({
  title: "Gold Finance – Finance Against Gold Ornaments",
  description,
  path: "/gold-finance",
  image: "/images/gold-valuation.jpg",
  imageAlt: "A gold bracelet held up for inspection at a jewellery counter",
});

const faqs = [
  ...faqGroups.find((g) => g.id === "gold")!.faqs,
  {
    q: "Can I repay early?",
    a: "Speak to us about early repayment. The terms for part-payment and closure, including any applicable charges, are set out in your agreement.",
  },
  {
    q: "What kinds of gold are accepted?",
    a: "Gold ornaments are generally accepted. Tell us what you have when you enquire and we will confirm what can be considered.",
  },
];

export default function GoldFinancePage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Gold Finance", serviceType: "Gold loan", description, path: "/gold-finance" })} />

      {/* Hero */}
      <section className="bg-sand">
        <div className="container-site grid gap-12 pb-16 pt-10 lg:grid-cols-12 lg:pb-0 lg:pt-14">
          <div className="lg:col-span-6 lg:pb-24">
            <Breadcrumbs items={[{ name: "Gold Finance", path: "/gold-finance" }]} />
            <p className="eyebrow mt-12 lg:mt-20">Gold finance</p>
            <h1 className="h-display mt-5 max-w-[15ch]">Finance against your gold ornaments</h1>
            <p className="lede mt-6 max-w-lg">
              Your gold keeps its value. Gold finance lets you use that value for an immediate need, and take your ornaments home
              again once the finance is repaid.
            </p>
            <div className="hero-actions mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" arrow>Enquire about gold finance</ButtonLink>
              <ButtonLink href="#documents" variant="secondary">Documents required</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Photo name="goldBangles" priority sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] lg:aspect-[3/4] lg:h-full" />
          </div>
        </div>
      </section>

      {/* Facts strip */}
      <section className="border-b border-line">
        <dl className="container-site grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { t: "Valued in your presence", d: "Purity and net weight are checked at the counter, in front of you." },
            { t: "Terms explained first", d: "You know the amount, rate and charges before you sign." },
            { t: "Returned on closure", d: "Ornaments are handed back when the finance is fully repaid." },
          ].map((f) => (
            <div key={f.t} className="py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <dt className="font-display font-bold text-ink">{f.t}</dt>
              <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{f.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* About gold finance */}
      <section>
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <Photo name="goldValuation" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionIntro eyebrow="How it works" title="What is gold finance?" />
            <div className="mt-6 space-y-5 leading-relaxed text-muted">
              <p>
                Gold finance is secured against gold ornaments that you own. You pledge the ornaments with us, receive finance
                based on their assessed value, and repay it over the agreed term. When the outstanding amount is cleared, the
                ornaments are returned to you.
              </p>
              <p>
                Because the finance is secured by gold, the assessment focuses mainly on the ornaments themselves: their purity
                and net weight, after excluding stones and other non-gold parts. The amount available depends on this
                assessment and the norms that apply at the time.
              </p>
              <p>
                It is often used for short-term needs such as a medical expense, school or college fees, a family function, or
                working capital for a small business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility + documents */}
      <section id="documents" className="scroll-mt-24 bg-paper">
        <div className="container-site grid gap-16 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="Eligibility" title="Who can apply" />
            <div className="mt-8">
              <Checklist
                items={[
                  "Indian residents aged 18 years or above",
                  "You must be the owner of the gold ornaments you pledge",
                  "Valid proof of identity and address",
                ]}
              />
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <SectionIntro eyebrow="Documents" title="What to bring with you" />
            <div className="mt-8">
              <DocumentTable
                rows={[
                  { label: "Your gold ornaments", items: "The ornaments you wish to pledge." },
                  { label: "Proof of identity", items: "Aadhaar card, PAN card, voter ID, passport or driving licence." },
                  { label: "Proof of address", items: "Aadhaar card, voter ID, passport, driving licence or a recent utility bill." },
                  { label: "Photograph", items: "Recent passport-size photographs." },
                ]}
                note="This is the usual list. We will confirm the exact documents for your application when you contact us."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section>
        <div className="container-site grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <SectionIntro
              eyebrow="Process"
              title="At the branch, step by step"
              body="Most of the process happens in a single visit once your documents are in order."
            />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ProcessSteps
              layout="stack"
              steps={[
                { title: "Bring your ornaments and documents", body: "Visit us with the gold you want to pledge and your KYC documents." },
                { title: "Valuation in your presence", body: "Your ornaments are tested for purity and weighed. Stones and other non-gold parts are not counted." },
                { title: "Review the terms", body: "We explain the finance amount, rate, tenure and applicable charges. Take your time to read them." },
                { title: "Sign and receive the finance", body: "Once you accept, the ornaments are sealed and recorded, you receive a pledge receipt, and the amount is disbursed." },
                { title: "Repay and collect your gold", body: "Repay as agreed. On closure, your ornaments are returned against the receipt." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-paper">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="FAQ" title="Gold finance questions" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <RelatedServices current="gold-finance" />
      <EnquiryBand title="Have your ornaments assessed." body="Contact us to arrange a visit, or ask any question about gold finance before you come in." />
    </>
  );
}
