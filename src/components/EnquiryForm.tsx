"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error" | "activation";

/**
 * Enquiry form. Each submission is emailed to ASR Finance through FormSubmit
 * (see `site.enquiryEndpoint`). If delivery fails, the visitor is offered the
 * phone number and a ready-made email instead.
 */
export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    // Hidden field that only bots fill in.
    if (String(data.get("_honey") || "")) return;

    const name = String(data.get("name")).trim();
    const phone = String(data.get("phone")).trim();
    const email = String(data.get("email")).trim();
    const service = String(data.get("service")) || "Not sure yet";
    const message = String(data.get("message")).trim() || "-";
    const subject = `Website enquiry – ${service} – ${name}`;

    setMailto(
      `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\nMessage: ${message}`,
      )}`,
    );
    setStatus("sending");

    try {
      const res = await fetch(site.enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: name,
          "Mobile number": phone,
          // FormSubmit uses the "email" field as the reply-to address.
          email,
          Service: service,
          Requirement: message,
          _subject: subject,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (String(json.success) !== "true") {
        if (/activat/i.test(json.message || "")) {
          setStatus("activation");
          return;
        }
        throw new Error(json.message || `Delivery failed (${res.status})`);
      }
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.warn("Enquiry could not be delivered:", err);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-line bg-navy-50 p-8">
        <CheckCircle2 aria-hidden className="size-8 text-violet-600" strokeWidth={1.75} />
        <h3 className="mt-4 text-xl font-semibold">Thank you, your enquiry has been sent.</h3>
        <p className="mt-2 leading-relaxed text-muted">
          Our team will contact you on the number you provided. If it is urgent, call us on{" "}
          <a href={`tel:${site.contact.phoneHref}`} className="font-semibold text-ink underline underline-offset-2">
            {site.contact.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-violet-700 underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = "mt-2 block w-full rounded-sm border border-line-strong bg-white px-4 py-3 text-base text-ink placeholder:text-subtle transition-colors duration-200 hover:border-navy-700 focus:border-violet-600 focus:outline-none focus:ring-4 focus:ring-violet-100";
  const label = "block text-sm font-semibold text-ink";
  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="enq-name" className={label}>Full name</label>
        <input id="enq-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="enq-phone" className={label}>Mobile number</label>
        <input id="enq-phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel" pattern="[0-9+\s\-]{10,15}" className={field} placeholder="10-digit mobile number" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enq-email" className={label}>Email address</label>
        <input id="enq-email" name="email" type="email" required autoComplete="email" inputMode="email" className={field} placeholder="you@example.com" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enq-service" className={label}>Service you are interested in</label>
        <div className="relative">
          <select id="enq-service" name="service" defaultValue={defaultService} className={`${field} appearance-none pr-10`}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 mt-1 size-4 -translate-y-1/2 text-ink" />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enq-message" className={label}>
          Your requirement <span className="font-normal text-subtle">(optional)</span>
        </label>
        <textarea id="enq-message" name="message" rows={4} className={field} placeholder="For example, the vehicle you are planning to buy, or the amount you have in mind." />
      </div>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-[var(--color-ink)]" />
          <span>
            I agree to be contacted by ASR Finance about this enquiry. See our{" "}
            <a href="/privacy-policy" className="text-ink underline underline-offset-2">Privacy Policy</a>.
          </span>
        </label>
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="group/btn inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-violet-600 px-7 font-semibold text-white transition-all duration-300 hover:-translate-y-px hover:bg-violet-700 hover:shadow-[0_10px_24px_-10px_rgb(112_25_214/0.65)] disabled:translate-y-0 disabled:cursor-wait disabled:opacity-80 sm:w-auto"
        >
          {sending ? (
            <>Sending <Loader2 aria-hidden className="size-4 animate-spin" /></>
          ) : (
            <>Send enquiry <Send aria-hidden className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" /></>
          )}
        </button>
      </div>
      {status === "activation" && (
        <p role="alert" className="border-l-4 border-violet-600 bg-violet-50 p-4 text-sm leading-relaxed text-ink sm:col-span-2">
          The enquiry form is being set up and is not accepting messages yet. Please call us on{" "}
          <a href={`tel:${site.contact.phoneHref}`} className="font-semibold underline underline-offset-2">{site.contact.phone}</a>{" "}
          or{" "}
          <a href={mailto} className="font-semibold underline underline-offset-2">send it by email</a>.
          {/* For the site owner: open the "Activate Form" email from FormSubmit in {site.contact.email} and click the link. */}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm leading-relaxed text-red-700 sm:col-span-2">
          Sorry, your enquiry could not be sent just now. Please call us on{" "}
          <a href={`tel:${site.contact.phoneHref}`} className="font-semibold underline underline-offset-2">{site.contact.phone}</a>{" "}
          or{" "}
          <a href={mailto} className="font-semibold underline underline-offset-2">send it by email</a>.
        </p>
      )}
    </form>
  );
}
