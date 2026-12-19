import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryBand } from "@/components/EnquiryBand";
import { Photo } from "@/components/Photo";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "About ASR Finance: who we are, the finance we offer and how we work with customers, from the first conversation through to the final repayment.",
  path: "/about",
});

const commitments = [
  {
    title: "Plain explanations",
    body: "We explain the amount, rate, tenure, charges and your obligations in simple language, and answer questions before you sign.",
  },
  {
    title: "Fair assessment",
    body: "Applications are assessed on documented, consistent criteria. If we cannot proceed, we tell you clearly.",
  },
  {
    title: "Respect for your information",
    body: "Your documents and personal details are used only to process your application and meet legal obligations.",
  },
  {
    title: "Responsible recovery",
    body: "If you face difficulty repaying, talk to us early. We deal with every customer courteously and in line with applicable regulations.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section>
        <div className="container-site pt-10 lg:pt-14">
          <Breadcrumbs items={[{ name: "About Us", path: "/about" }]} />
          <div className="mt-12 max-w-4xl lg:mt-16">
            <p className="eyebrow">About ASR Finance</p>
            <h1 className="h-display mt-5">A finance company you can sit across the table from</h1>
          </div>
        </div>
        <div className="container-site mt-12 lg:mt-16">
          <Photo name="town" priority sizes="(min-width: 1216px) 1216px, 100vw" className="aspect-[16/9] lg:aspect-[5/2]" />
        </div>
      </section>

      {/* Story */}
      <section>
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <h2 className="h-section">Who we are</h2>
          </div>
          <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-muted lg:col-span-7 lg:col-start-6">
            <p className="font-display text-[1.35rem] font-semibold leading-[1.5] tracking-[-0.01em] text-ink">
              ASR Finance helps individuals, families and small businesses meet their financial needs with gold, vehicle, personal
              and business finance.
            </p>
            <p>
              Our customers include salaried professionals buying their first car, families planning a wedding or paying for
              education, and shopkeepers and traders who need working capital. What they have in common is a clear purpose, and
              the wish to understand exactly what they are signing up for.
            </p>
            <p>
              That is how we approach every application. We listen to the requirement, recommend the type of finance that suits
              it, explain the documents and the terms, and stay available throughout the life of the finance, not only on the
              day it is disbursed.
            </p>
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="bg-ink text-white">
        <div className="container-site py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow text-violet-300">Our commitments</p>
            <h2 className="h-section mt-5 text-white">What you can expect from us</h2>
          </div>
          <div className="mt-14 grid gap-px bg-white/15 sm:grid-cols-2">
            {commitments.map((c) => (
              <div key={c.title} className="bg-ink py-8 sm:p-10 sm:first:pl-0 sm:[&:nth-child(3)]:pl-0">
                <h3 className="text-xl font-bold text-white">{c.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/70">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section>
        <div className="container-site grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <Photo name="notebook" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <p className="eyebrow">What we offer</p>
            <h2 className="h-section mt-5">Our services</h2>
            <ul className="mt-10 border-t border-line">
              {services.map((s) => (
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
        </div>
      </section>

      <EnquiryBand title="Come and talk to us." body="Whether you are ready to apply or just exploring, we are happy to explain your options." />
    </>
  );
}
