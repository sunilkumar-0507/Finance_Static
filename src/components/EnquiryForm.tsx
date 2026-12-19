"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Send } from "lucide-react";
import { services } from "@/lib/services";
import { site, whatsappUrl } from "@/lib/site";

type Status = "idle" | "opened";

/**
 * Enquiry form. "Send enquiry" opens the visitor's email app with a message
 * to ASR Finance already written (name, mobile, email, service, requirement);
 * the visitor presses Send there. No server or third-party form service.
 */
export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const phone = String(data.get("phone")).trim();
    const email = String(data.get("email")).trim();
    const service = String(data.get("service")) || "Not sure yet";
    const message = String(data.get("message")).trim() || "-";

    const subject = `Website enquiry – ${service} – ${name}`;
    const body = [
      "Hello ASR Finance,",
      "",
      "I would like to enquire about your services.",
      "",
      `Name: ${name}`,
      `Mobile number: ${phone}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Requirement: ${message}`,
    ].join("\n");

    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  }

  const field = "mt-2 block w-full rounded-sm border border-line-strong bg-white px-4 py-3 text-base text-ink placeholder:text-subtle transition-colors duration-200 hover:border-navy-700 focus:border-violet-600 focus:outline-none focus:ring-4 focus:ring-violet-100";
  const label = "block text-sm font-semibold text-ink";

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
          className="group/btn inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-violet-600 px-7 font-semibold text-white transition-all duration-300 hover:-translate-y-px hover:bg-violet-700 hover:shadow-[0_10px_24px_-10px_rgb(112_25_214/0.65)] sm:w-auto"
        >
          Send enquiry <Send aria-hidden className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>
      </div>
      {status === "opened" && (
        <div role="status" className="flex gap-3 border-l-4 border-violet-600 bg-violet-50 p-4 text-sm leading-relaxed text-ink sm:col-span-2">
          <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-violet-600" strokeWidth={1.75} />
          <p>
            Your email app should now be open with your enquiry ready. <strong>Press Send there</strong> to send it to us.
            If nothing opened, email us at{" "}
            <a href={`mailto:${site.contact.email}`} className="font-semibold underline underline-offset-2">{site.contact.email}</a>
            {site.contact.whatsapp && (
              <>
                {" "}or{" "}
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">chat with us on WhatsApp</a>
              </>
            )}
            .
          </p>
        </div>
      )}
    </form>
  );
}
