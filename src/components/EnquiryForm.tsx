"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, Send } from "lucide-react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/**
 * Enquiry form without a server: it prepares the message and opens WhatsApp
 * (preferred) or the visitor's email app, addressed to ASR Finance.
 * Nothing is stored or sent anywhere else.
 */
export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [error, setError] = useState("");
  const channel = site.contact.whatsapp ? "whatsapp" : site.contact.email ? "email" : null;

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
    const service = String(data.get("service"));
    const message = String(data.get("message")).trim();
    const text = [
      `Enquiry from the ASR Finance website`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      service && `Service: ${service}`,
      message && `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    if (channel === "whatsapp") {
      window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    } else if (channel === "email") {
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Website enquiry – ${service || "General"}`)}&body=${encodeURIComponent(text)}`;
    } else {
      setError("Online enquiries are not available yet. Please contact us by phone or visit us in person.");
      return;
    }
    setError("");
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
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-violet-600 px-7 font-semibold text-white transition-all duration-300 hover:-translate-y-px hover:bg-violet-700 hover:shadow-[0_10px_24px_-10px_rgb(112_25_214/0.65)]">
          Send enquiry <Send aria-hidden className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>
        <p className="text-[0.8125rem] text-subtle">
          {channel === "whatsapp" ? "Opens WhatsApp with your message ready to send." : channel === "email" ? "Opens your email app with your message ready to send." : ""}
        </p>
      </div>
      {error && <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-2">{error}</p>}
    </form>
  );
}
