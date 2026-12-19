import Link from "next/link";
import { EnquiryBand } from "@/components/EnquiryBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { faqGroups } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about ASR Finance: how to apply, documents, rates and approval, gold finance, vehicle finance, and personal and business finance.",
  path: "/faq",
});

export default function FaqPage() {
  const all = faqGroups.flatMap((g) => g.faqs);
  return (
    <>
      <JsonLd data={faqSchema(all)} />
      <PageHeader
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        eyebrow="Help"
        title="Frequently asked questions"
        lede="If your question is not answered here, contact us and we will be glad to help."
      />

      <section>
        <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <nav aria-label="FAQ topics" className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">Topics</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-0 lg:border-l lg:border-line">
                {faqGroups.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`} className="block py-1 text-[0.95rem] text-muted hover:text-ink lg:-ml-px lg:border-l lg:border-transparent lg:py-2 lg:pl-4 lg:hover:border-ink">
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="space-y-16 lg:col-span-8 lg:col-start-5">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} className="scroll-mt-28" aria-labelledby={`${g.id}-h`}>
                <h2 id={`${g.id}-h`} className="text-2xl font-bold">{g.title}</h2>
                <FaqList faqs={g.faqs} className="mt-6" />
              </section>
            ))}
            <p className="text-muted">
              Still have a question? <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">Contact us</Link>.
            </p>
          </div>
        </div>
      </section>

      <EnquiryBand />
    </>
  );
}
