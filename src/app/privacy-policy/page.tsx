import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/metadata";
import { formattedAddress, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How ASR Finance collects, uses, stores and protects your personal information, and the choices available to you.",
  path: "/privacy-policy",
});

const updated = "19 December 2026";

export default function PrivacyPolicyPage() {
  const address = formattedAddress();
  return (
    <>
      <PageHeader crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]} title="Privacy Policy" lede={`Last updated: ${updated}`} />
      <section>
        <div className="container-site py-16 lg:py-20">
          <article className="prose-legal">
            <p>
              This policy explains how {site.legalName} (&quot;ASR Finance&quot;, &quot;we&quot;, &quot;us&quot;) collects, uses
              and protects personal information when you visit this website, make an enquiry or apply for any of our services.
            </p>

            <h2>Information we collect</h2>
            <h3>Information you give us</h3>
            <ul>
              <li>Contact details such as your name, mobile number, email address and postal address.</li>
              <li>Details of your enquiry, including the service you are interested in.</li>
              <li>
                When you apply for finance: identity and address documents, income and employment details, bank statements, and
                information about the gold, vehicle or business involved.
              </li>
            </ul>
            <h3>Information collected automatically</h3>
            <p>
              When you browse this website, our hosting provider may record technical information such as your IP address,
              browser type and the pages you visit. This is used to keep the website secure and working properly.
            </p>

            <h2>How we use your information</h2>
            <ul>
              <li>To respond to your enquiry and contact you about it.</li>
              <li>To assess, process and administer your application and any finance provided.</li>
              <li>To verify your identity and carry out checks required by law, including KYC requirements.</li>
              <li>To obtain credit information from credit information companies, with your consent.</li>
              <li>To comply with legal, regulatory and tax obligations.</li>
              <li>To improve our services and this website.</li>
            </ul>

            <h2>Consent</h2>
            <p>
              By submitting an enquiry you consent to being contacted by us about it. You may withdraw your consent at any time by
              contacting us. Withdrawing consent does not affect processing already carried out, or processing we are required to
              carry out by law.
            </p>

            <h2>Sharing your information</h2>
            <p>We do not sell your personal information. We share it only where necessary, with:</p>
            <ul>
              <li>Credit information companies, for credit assessment and reporting.</li>
              <li>Service providers who help us operate, such as verification agencies and IT service providers, under confidentiality obligations.</li>
              <li>Government, regulatory or law enforcement authorities, where required by law.</li>
            </ul>

            <h2>Enquiries sent through this website</h2>
            <p>
              When you use the enquiry form, it prepares an email to us containing the details you enter (your name, mobile
              number, email address, the service you are interested in and your message). The email is sent from your own email
              application when you press Send there. The website itself does not store or transmit these details. We use them
              only to respond to your enquiry.
            </p>

            <h2>Map</h2>
            <p>
              Our contact page shows an embedded Google Map of our office. When it loads, Google may collect information in line
              with its own privacy policy. The &ldquo;Get directions&rdquo; link opens Google Maps.
            </p>

            <h2>Retention and security</h2>
            <p>
              We keep personal information for as long as needed for the purposes described here and for the periods required by
              law. We use reasonable physical, technical and administrative safeguards to protect it from unauthorised access,
              loss or misuse.
            </p>

            <h2>Your rights</h2>
            <p>
              Subject to applicable law, including the Digital Personal Data Protection Act, 2023, you may ask to access, correct or
              update your personal information, withdraw consent, or raise a grievance about how it has been handled.
            </p>

            <h2>Cookies</h2>
            <p>
              This website does not set advertising or tracking cookies of its own. The embedded Google Map may set cookies controlled by Google. If analytics are added in future, this policy will be
              updated to describe them.
            </p>

            <h2>Changes to this policy</h2>
            <p>We may update this policy from time to time. The date at the top of this page shows when it was last revised.</p>

            <h2>Contact</h2>
            <p>For any question or request about your personal information, contact us:</p>
            <ul>
              {site.contact.email && <li>Email: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></li>}
              {site.contact.phone && <li>Phone: {site.contact.phone}</li>}
              {address && <li>Address: {address}</li>}
              {!site.contact.email && !site.contact.phone && !address && <li>Through our <a href="/contact">contact page</a>.</li>}
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}
