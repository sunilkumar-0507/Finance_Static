import { ContactDetails } from "@/components/ContactDetails";
import { EnquiryForm } from "@/components/EnquiryForm";
import { LocationMap } from "@/components/LocationMap";
import { PageHeader } from "@/components/PageHeader";
import { ProcessSteps } from "@/components/ProcessSteps";
import { pageMetadata } from "@/lib/metadata";
import { directionsUrl, formattedAddress } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact ASR Finance in T. Nagar, Chennai about gold, car, bike, personal or business finance. Send an enquiry, call us, or get directions to our office.",
  path: "/contact",
});

export default function ContactPage() {
  const address = formattedAddress();
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact Us", path: "/contact" }]}
        eyebrow="Contact"
        title="Contact ASR Finance"
        lede="Tell us what you need. We will get back to you to discuss your requirement, with no obligation to proceed."
      />

      <section>
        <div className="container-site grid gap-14 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold">Send an enquiry</h2>
            <p className="mt-3 max-w-lg leading-relaxed text-muted">
              Please do not include sensitive information such as account numbers or document copies in this form.
            </p>
            <div className="mt-10">
              <EnquiryForm />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <ContactDetails />
            {address && (
              <a
                href={directionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-[0.95rem] font-semibold text-ink underline underline-offset-4"
              >
                Get directions
              </a>
            )}
            <div className="mt-12 bg-navy-50 p-7">
              <h2 className="text-lg font-bold">What happens next</h2>
              <div className="mt-6">
                <ProcessSteps
                  layout="stack"
                  steps={[
                    { title: "We get in touch", body: "A member of our team contacts you on the number you provide." },
                    { title: "We discuss your requirement", body: "We explain the options and the documents needed." },
                    { title: "You decide", body: "Apply when you are ready. There is no obligation." },
                  ]}
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <LocationMap />
    </>
  );
}
