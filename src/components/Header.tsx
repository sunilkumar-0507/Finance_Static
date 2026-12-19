"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { services } from "@/lib/services";
import { site, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsApp";

const before = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
];
const after = [
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

const ease = [0.22, 0.61, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Compact the header and add a soft shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href;
  const servicesActive = services.some((s) => pathname === s.href);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white transition-[box-shadow,border-color] duration-300 ${
        scrolled || open ? "border-transparent shadow-header" : "border-line"
      }`}
    >
      {/* Thin brand rule: navy into the logo's violet accent */}
      <div aria-hidden className="flex h-1">
        <span className="flex-[3] bg-ink" />
        <span className="flex-1 bg-violet-600" />
      </div>

      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>

      <div
        className={`container-site flex items-center justify-between gap-6 transition-[height] duration-300 ease-out ${
          scrolled ? "h-[4.75rem] lg:h-[5.25rem]" : "h-20 lg:h-24"
        }`}
      >
        <Logo priority />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 xl:gap-1">
            {before.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navLink(isActive(item.href))} aria-current={isActive(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="group relative">
              <button type="button" aria-haspopup="true" className={`${navLink(servicesActive)} inline-flex items-center gap-1`}>
                Services
                <ChevronDown aria-hidden className="size-4 transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-1/2 top-full w-[34rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 ease-out group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line shadow-card">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={s.href} className="group/item block h-full bg-white p-4 transition-colors duration-200 hover:bg-violet-50">
                        <span className={`block text-[0.95rem] font-semibold transition-colors group-hover/item:text-violet-600 ${isActive(s.href) ? "text-violet-600" : "text-ink"}`}>
                          {s.name}
                        </span>
                        <span className="mt-1 block text-[0.8125rem] leading-snug text-muted">{s.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            {after.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navLink(isActive(item.href))} aria-current={isActive(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center rounded-sm bg-violet-600 px-6 text-[0.95rem] font-semibold text-white transition-all duration-300 hover:-translate-y-px hover:bg-violet-700 hover:shadow-[0_8px_20px_-8px_rgb(112_25_214/0.6)]"
          >
            Make an enquiry
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex size-12 items-center justify-center rounded-sm text-ink transition-colors hover:bg-violet-50 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "x" : "menu"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
              className="inline-flex"
            >
              {open ? <X className="size-7" /> : <Menu className="size-7" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease }}
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto border-t border-line bg-white lg:hidden"
            style={{ ["--header-h" as string]: scrolled ? "5rem" : "5.25rem" }}
          >
            <nav aria-label="Mobile" className="container-site pb-10 pt-4">
              <ul className="divide-y divide-line">
                {before.map((item, i) => (
                  <MobileItem key={item.href} i={i}>
                    <Link href={item.href} className={mobileLink(isActive(item.href))}>{item.label}</Link>
                  </MobileItem>
                ))}
              </ul>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-violet-600">Services</p>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {services.map((s, i) => (
                  <MobileItem key={s.slug} i={i + 2}>
                    <Link href={s.href} className={mobileLink(isActive(s.href))}>{s.name}</Link>
                  </MobileItem>
                ))}
              </ul>

              <ul className="mt-4 divide-y divide-line">
                {after.map((item, i) => (
                  <MobileItem key={item.href} i={i + 8}>
                    <Link href={item.href} className={mobileLink(isActive(item.href))}>{item.label}</Link>
                  </MobileItem>
                ))}
              </ul>

              <motion.div
                className="mt-8 grid gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.35, ease }}
              >
                <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-sm bg-violet-600 px-5 font-semibold text-white">
                  Make an enquiry
                </Link>
                {site.contact.phone && (
                  <a href={`tel:${site.contact.phoneHref}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-line-strong font-semibold">
                    <Phone aria-hidden className="size-4" /> Call {site.contact.phone}
                  </a>
                )}
                {site.contact.whatsapp && (
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-line-strong font-semibold">
                    <WhatsAppIcon className="size-4 text-[#1FA855]" /> Chat on WhatsApp
                  </a>
                )}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MobileItem({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.04 * i, ease }}
    >
      {children}
    </motion.li>
  );
}

function mobileLink(active: boolean) {
  return `flex min-h-13 items-center py-3 text-[1.05rem] font-semibold transition-colors ${active ? "text-violet-600" : "text-ink hover:text-violet-600"}`;
}

function navLink(active: boolean) {
  return `relative px-3.5 py-2 text-[0.975rem] font-medium transition-colors duration-200 after:absolute after:inset-x-3.5 after:-bottom-1 after:h-0.5 after:origin-left after:bg-violet-600 after:transition-transform after:duration-300 after:ease-out ${
    active ? "text-ink after:scale-x-100" : "text-ink/75 hover:text-ink after:scale-x-0 hover:after:scale-x-100"
  }`;
}
