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
  "Business finance from ASR Finance for working capital, stock, equipment and expansion. Eligibility, documents and how to make a business finance enquiry.";

export const metadata = pageMetadata({
  title: "Business Finance – Working Capital and Growth",
  description,
  path: "/business-finance",
  image: "/images/market-stall.jpg",
  imageAlt: "Embroidered handbags hanging at a market stall",
});

const needs = [
  { t: "Working capital", d: "Cover day-to-day running costs and manage gaps between paying suppliers and receiving payment." },
  { t: "Stock and inventory", d: "Buy stock ahead of a busy season or take advantage of a bulk purchase." },
  { t: "Equipment and machinery", d: "Purchase or upgrade the tools your business depends on." },
  { t: "Premises and expansion", d: "Renovate, fit out a new outlet or expand your existing space." },
];

const faqs = [
  {
    q: "Which businesses can apply?",
    a: "Proprietorships, partnerships and companies with an established, verifiable business can enquire. Shops, traders, service providers and small manufacturers are all welcome to speak to us.",
  },
  {
    q: "Does my business need to be registered?",
    a: "We will need some proof that the business exists and is operating, such as GST registration, a shop and establishment licence, or Udyam registration.",
  },
  {
    q: "How do you assess a business application?",
    a: "We look at the business's history, turnover and cash flow as shown in bank statements and financial records, along with the promoter's credit history.",
  },
];

export default function BusinessFinancePage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Business Finance", serviceType: "Business loan", description, path: "/business-finance" })} />

      {/* Hero: navy, text-led with photograph inset */}
      <section className="bg-ink text-white">
        <div className="container-site grid gap-12 pb-16 pt-10 lg:grid-cols-12 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-7">
            <Breadcrumbs tone="light" items={[{ name: "Business Finance", path: "/business-finance" }]} />
            <p className="eyebrow mt-12 text-violet-300 lg:mt-20">Business finance</p>
            <h1 className="h-display mt-5 text-white">Finance that keeps your business moving</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              For proprietors, traders and small enterprises who need funds for working capital, stock, equipment or growth.
            </p>
            <div className="hero-actions mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="light" arrow>Make a business enquiry</ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Photo name="marketStall" priority sizes="(min-width: 1024px) 30vw, 100vw" className="aspect-[4/3] lg:aspect-[3/4]" />
          </div>
        </div>
      </section>

      {/* Needs */}
      <section>
        <div className="container-site grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <SectionIntro
              eyebrow="Business financing"
              title="What business finance can be used for"
              body="Every business is different. Tell us what you need the funds for and we will discuss what is possible."
            />
          </div>
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {needs.map((n, i) => (
              <div key={n.t}>
                <span className="font-display text-sm font-semibold tabular-nums text-violet-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-bold">{n.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{n.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="border-y border-line bg-paper">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:py-24">
          <div className="lg:col-span-5">
            <Photo name="vegetableCart" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionIntro eyebrow="Eligibility" title="Who can apply" />
            <div className="mt-8">
              <Checklist
                items={[
                  "Proprietorships, partnerships, LLPs and private limited companies",
                  "A business that has been operating for a reasonable period, with records to show it",
                  "Business transactions routed through a bank account",
                  "A satisfactory credit history for the business and its promoters",
                ]}
              />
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
                { label: "Promoter KYC", items: "PAN card and Aadhaar card of the proprietor, partners or directors." },
                { label: "Business proof", items: "GST registration, Udyam registration, shop and establishment licence, or partnership deed / incorporation documents." },
                { label: "Bank statements", items: "Business bank account statements for the recent months." },
                { label: "Financial records", items: "Income tax returns and, where available, financial statements." },
                { label: "Address proof", items: "Proof of business and residential address." },
              ]}
              note="Requirements vary with the type of business and the finance sought. We confirm the list after our first conversation."
            />
          </div>
        </div>
      </section>

      {/* Enquiry process */}
      <section className="bg-navy-50">
        <div className="container-site py-20 lg:py-24">
          <SectionIntro eyebrow="Enquiry process" title="How a business enquiry works" />
          <div className="mt-12">
            <ProcessSteps
              steps={[
                { title: "Initial conversation", body: "Tell us about your business and what the funds are for." },
                { title: "Document review", body: "Share business and financial documents so we can understand your cash flows." },
                { title: "Assessment", body: "We assess the application and may visit your place of business." },
                { title: "Terms and disbursal", body: "We share the terms in writing. Once signed, the finance is disbursed." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <SectionIntro eyebrow="FAQ" title="Business finance questions" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <RelatedServices current="business-finance" />
      <EnquiryBand title="Tell us about your business." body="A short conversation is the best way to find out what is possible for your business." />
    </>
  );
}
