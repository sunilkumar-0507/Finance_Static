import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "The terms that apply to your use of the ASR Finance website and the information published on it.",
  path: "/terms-and-conditions",
});

const updated = "19 December 2026";

export default function TermsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Terms and Conditions", path: "/terms-and-conditions" }]}
        title="Terms and Conditions"
        lede={`Last updated: ${updated}`}
      />
      <section>
        <div className="container-site py-16 lg:py-20">
          <article className="prose-legal">
            <p>
              These terms apply to your use of this website, operated by {site.legalName} (&quot;ASR Finance&quot;, &quot;we&quot;,
              &quot;us&quot;). By using the website you accept these terms. If you do not agree with them, please do not use the
              website.
            </p>

            <h2>Information on this website</h2>
            <p>
              The content on this website is for general information only. It describes the types of finance we offer, but it is
              not an offer, a sanction, or a commitment to provide finance. Eligibility criteria and document lists are indicative
              and may change.
            </p>

            <h2>Applications and finance</h2>
            <ul>
              <li>All finance is subject to eligibility, verification of documents and our assessment and credit policies.</li>
              <li>
                The amount, interest rate, tenure, charges and other terms are set out in the sanction letter and agreement for each
                customer. Those documents govern your finance and take precedence over anything on this website.
              </li>
              <li>We may decline any application at our discretion and in accordance with applicable law.</li>
              <li>Please read your agreement carefully and ask us about anything you do not understand before signing.</li>
            </ul>

            <h2>Accuracy</h2>
            <p>
              We take care to keep this website accurate and up to date, but we do not guarantee that all information is complete or
              current. Please confirm any detail that is important to your decision with us directly.
            </p>

            <h2>Enquiries</h2>
            <p>
              Submitting an enquiry does not create any obligation on you or on us. Please do not send sensitive information, such as
              bank account numbers, passwords or document copies, through the website enquiry form.
            </p>

            <h2>Beware of fraud</h2>
            <p>
              ASR Finance will never ask you for your passwords, OTPs or PINs, and will not ask you to pay an advance fee to an
              individual&apos;s personal account in order to secure finance. If you receive such a request in our name, do not respond,
              and contact us using the details on this website.
            </p>

            <h2>Intellectual property</h2>
            <p>
              The ASR Finance name, logo and the content of this website belong to ASR Finance or are used with permission. They may not
              be copied or used without our written consent.
            </p>

            <h2>Links to other websites</h2>
            <p>
              This website may link to other websites, for example WhatsApp or map services. We are not responsible for the content or
              privacy practices of those websites.
            </p>

            <h2>Limitation of liability</h2>
            <p>
              To the extent permitted by law, ASR Finance is not liable for any loss arising from the use of, or reliance on, the
              information on this website.
            </p>

            <h2>Governing law</h2>
            <p>These terms are governed by the laws of India.</p>

            <h2>Changes</h2>
            <p>We may revise these terms at any time. The date at the top of this page shows when they were last updated.</p>
          </article>
        </div>
      </section>
    </>
  );
}
