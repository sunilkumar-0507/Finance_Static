import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/Photo";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FaqList } from "@/components/FaqList";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ContactDetails } from "@/components/ContactDetails";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { generalFaqs } from "@/lib/faqs";

export const metadata = {
  ...pageMetadata({
    title: "Gold, Vehicle, Personal and Business Finance",
    description:
      "ASR Finance offers gold finance, car and bike finance, personal finance and business finance. Clear terms, a straightforward process and a team you can speak to.",
    path: "/",
  }),
  title: { absolute: "ASR Finance | Gold, Vehicle, Personal and Business Finance" },
};

const steps = [
  { title: "Tell us what you need", body: "Send an enquiry, call us or visit in person. A short conversation is enough to get started." },
  { title: "Understand your options", body: "We explain the finance that suits your requirement and give you a list of the documents needed." },
  { title: "Verification", body: "We verify your documents and, where relevant, assess the gold, vehicle or business involved." },
  { title: "Agreement and disbursal", body: "You review the terms in writing. Once you accept and sign, the finance is disbursed." },
];

const principles = [
  {
    title: "Terms in writing, before you commit",
    body: "The amount, rate, tenure and every applicable charge are set out in your sanction terms. You read them before signing, not after.",
  },
  {
    title: "A documents list you can plan around",
    body: "We tell you at the start what we need for your application, so you are not asked for something new at every visit.",
  },
  {
    title: "Several kinds of finance, one relationship",
    body: "Gold, vehicle, personal and business finance under one roof. Customers who come back for a different need deal with people who already know them.",
  },
  {
    title: "Your information handled with care",
    body: "Documents you share are used to process your application and meet legal requirements. We do not sell your personal information.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1 · Hero – navy, in the logo's colours */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="container-site grid gap-12 pb-14 pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-20">
          <div className="lg:col-span-6 lg:pt-6">
            <p className="eyebrow text-violet-300">ASR Finance</p>
            <h1 className="h-display mt-6 max-w-[14ch] text-white">
              Financial Solutions Built Around <span className="text-violet-300">Your Needs.</span>
            </h1>
            <p className="lede mt-6 max-w-[34rem] text-white/75">
              Explore financial services for gold, vehicles, personal requirements, and more with ASR Finance.
            </p>
            <div className="hero-actions mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#services" arrow>Explore Our Services</ButtonLink>
              <ButtonLink href="/contact" variant="outline-light">Contact Us</ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              <Photo
                name="goldValuation"
                priority
                sizes="(min-width: 1024px) 34vw, 66vw"
                className="col-span-8 aspect-[4/5]"
              />
              <div className="col-span-4 flex flex-col gap-3 sm:gap-4">
                <Photo name="car" priority sizes="(min-width: 1024px) 16vw, 33vw" className="hero-photo-late aspect-[3/4]" position="35% center" />
                <Photo name="scooter" priority sizes="(min-width: 1024px) 16vw, 33vw" className="hero-photo-late aspect-[3/4]" position="30% center" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick links to each service */}
        <div className="border-t border-white/10">
          <ul className="hero-actions container-site grid grid-cols-2 gap-x-6 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-6 lg:gap-x-0">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={s.href}
                  className="group flex h-full items-center justify-between gap-2 border-white/10 py-4 text-[0.9rem] font-semibold text-white/80 transition-colors hover:text-white border-b border-white/10 lg:border-b-0 lg:border-l lg:px-4 lg:first:border-l-0 lg:first:pl-0"
                >
                  {s.name.replace(" Services", "")}
                  <ArrowUpRight aria-hidden className="size-4 shrink-0 text-violet-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 · Introduction */}
      <section className="bg-paper">
        <div className="container-site grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">About ASR Finance</p>
            <p className="mt-6 font-display text-[1.6rem] font-semibold leading-[1.35] tracking-[-0.015em] text-ink sm:text-[2rem]">
              Most people come to us with a specific purpose: a vehicle to buy, a family expense to plan for, or a business
              that needs working capital. Our job is to find the finance that fits, and <span className="text-violet-600">explain it plainly.</span>
            </p>
          </Reveal>
          <Reveal delay={0.15} className="space-y-5 leading-relaxed text-muted lg:col-span-4 lg:col-start-9 lg:pt-14">
            <p>
              ASR Finance provides finance against gold, finance for cars and two-wheelers, and finance for personal and business
              needs. Each application is handled by our own team, from the first conversation to disbursal.
            </p>
            <p>
              We would rather spend a few extra minutes explaining the terms than have a customer sign something they do not fully
              understand.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline">
              More about us <ArrowRight aria-hidden className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3 · Services index */}
      <section id="services" className="scroll-mt-24">
        <div className="container-site py-20 lg:py-28">
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Our services</p>
              <h2 className="h-section mt-5">Finance for the things that matter to you</h2>
            </div>
            <p className="lede lg:col-span-5 lg:col-start-8 lg:pt-10">
              Choose a service to see who it is for, the documents involved and how the process works.
            </p>
          </Reveal>

          <ul className="mt-14 border-t border-ink">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b border-line">
                <Reveal delay={i * 0.06} y={16}>
                <Link
                  href={s.href}
                  className="group relative grid before:absolute before:inset-y-0 before:-left-4 before:w-1 before:origin-top before:scale-y-0 before:bg-violet-600 before:transition-transform before:duration-300 hover:before:scale-y-100 grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 sm:grid-cols-[4rem_16rem_1fr_auto] sm:gap-x-8 lg:py-7"
                >
                  <span className="font-display text-sm font-semibold tabular-nums text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-xl font-bold tracking-[-0.015em] text-ink transition-colors group-hover:text-violet-600 sm:text-[1.4rem]">
                    {s.name}
                  </span>
                  <span className="col-start-2 mt-1.5 text-[0.95rem] leading-relaxed text-muted sm:col-start-auto sm:mt-0">{s.summary}</span>
                  <ArrowUpRight aria-hidden className="col-start-3 row-span-2 row-start-1 size-5 text-ink/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-600 sm:col-start-auto sm:row-span-1" />
                </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 · Gold finance feature */}
      <section className="bg-sand">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <Photo name="goldJewellery" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]" />
          <Reveal className="px-5 py-16 sm:px-10 lg:px-16 lg:py-24 xl:px-20">
            <p className="eyebrow">Gold finance</p>
            <h2 className="h-section mt-5 max-w-md">Use the value of your gold, without selling it</h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted">
              Bring your gold ornaments to the branch. They are examined in front of you for purity and weight, and the finance
              available is explained before you decide. When the finance is repaid, your ornaments are returned to you.
            </p>
            <dl className="mt-10 grid max-w-lg gap-px border border-line-strong/60 bg-line-strong/60 sm:grid-cols-2">
              <div className="bg-white/60 p-5">
                <dt className="text-sm font-semibold text-ink">What to bring</dt>
                <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">Your gold ornaments, proof of identity and proof of address.</dd>
              </div>
              <div className="bg-white/60 p-5">
                <dt className="text-sm font-semibold text-ink">How it is valued</dt>
                <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">By purity and net weight, assessed in your presence.</dd>
              </div>
            </dl>
            <ButtonLink href="/gold-finance" className="mt-10" arrow>About gold finance</ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* 5 & 6 · Vehicle finance */}
      <section>
        <div className="container-site py-20 lg:py-28">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Vehicle finance</p>
            <h2 className="h-section mt-5">On the road with a car or two-wheeler of your choice</h2>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <article className="lg:col-span-7">
              <Photo name="car" sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-[16/10]" />
              <Reveal className="mt-7 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <h3 className="text-2xl font-bold">Car finance</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted">
                    Finance for a new car from the showroom, or a pre-owned car you have chosen. Share the vehicle details and
                    quotation, and we will take you through the documents and the process.
                  </p>
                </div>
                <Link href="/car-finance" className="inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline">
                  Car finance <ArrowRight aria-hidden className="size-4" />
                </Link>
              </Reveal>
            </article>

            <article className="lg:col-span-5 lg:pt-24">
              <Photo name="scooter" sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3]" />
              <Reveal className="mt-7">
                <h3 className="text-2xl font-bold">Bike finance</h3>
                <p className="mt-3 leading-relaxed text-muted">
                  Two-wheeler finance for motorcycles and scooters, for daily commuting or for work. A short list of documents and
                  a simple process.
                </p>
                <Link href="/bike-finance" className="mt-5 inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:underline">
                  Bike finance <ArrowRight aria-hidden className="size-4" />
                </Link>
              </Reveal>
            </article>
          </div>
        </div>
      </section>

      {/* 7 · Other services */}
      <section className="border-y border-line bg-paper">
        <div className="container-site py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Also available</p>
              <h2 className="h-section mt-5">Personal and business requirements</h2>
            </div>
            <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
              {[
                {
                  name: "Personal Finance",
                  href: "/personal-finance",
                  body: "For planned expenses such as a family function, education, medical costs or home improvements.",
                },
                {
                  name: "Business Finance",
                  href: "/business-finance",
                  body: "For working capital, stock, equipment and other needs of an established business.",
                },
                {
                  name: "Other Services",
                  href: "/other-finance-services",
                  body: "Have a requirement that is not listed? Tell us about it and we will let you know if we can help.",
                },
              ].map((s, i) => (
                <Reveal key={s.href} delay={i * 0.1} className="border-t-2 border-violet-600 pt-6">
                  <h3 className="text-lg font-bold">{s.name}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.body}</p>
                  <Link href={s.href} className="mt-5 inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-ink underline-offset-4 hover:underline">
                    Learn more <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8 · Why ASR Finance */}
      <section>
        <div className="container-site grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Why ASR Finance</p>
              <h2 className="h-section mt-5">How we work with our customers</h2>
              <p className="mt-5 leading-relaxed text-muted">
                Finance is a commitment that runs for months or years. These are the things we hold ourselves to throughout.
              </p>
            </div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {principles.map((p, i) => (
              <li key={p.title} className="border-t border-line py-8 first:border-t-0 first:pt-0">
                <Reveal delay={i * 0.05} className="grid grid-cols-[3rem_1fr] gap-4 sm:grid-cols-[4.5rem_1fr]">
                <span className="font-display text-[2rem] font-bold leading-none text-violet-600">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
                </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9 · Process */}
      <section className="bg-navy-50">
        <div className="container-site py-20 lg:py-24">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">The process</p>
              <h2 className="h-section mt-5">From enquiry to disbursal</h2>
            </div>
            <p className="max-w-sm leading-relaxed text-muted">
              The steps are the same for every service. The documents and assessment differ, and we explain them at the start.
            </p>
          </Reveal>
          <div className="mt-12">
            <ProcessSteps steps={steps} />
          </div>
        </div>
      </section>

      {/* 10 · FAQ */}
      <section>
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 className="h-section mt-5">Frequently asked questions</h2>
            <p className="mt-5 leading-relaxed text-muted">Answers to the questions we hear most often.</p>
            <ButtonLink href="/faq" variant="secondary" className="mt-8" arrow>All questions</ButtonLink>
          </Reveal>
          <div className="lg:col-span-8">
            <FaqList faqs={generalFaqs.slice(0, 5)} />
          </div>
        </div>
      </section>

      {/* 11 · Contact */}
      <section id="contact" className="border-t border-line bg-paper">
        <div className="container-site grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h2 className="h-section mt-5">Tell us about your requirement</h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              Leave your details and a member of our team will get back to you. There is no obligation to proceed.
            </p>
            <ContactDetails className="mt-10" />
          </Reveal>
          <Reveal delay={0.12} className="rounded-md border border-line border-t-4 border-t-violet-600 bg-white p-6 shadow-card sm:p-10 lg:col-span-7">
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
