"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CTA_BOOK_COUNSELLING, SITE } from "@/lib/site";
import { WhatsAppIcon } from "./icons/WhatsAppIcon";
import { dispatchHomePopup } from "./HomeLeadPopup";

type HeaderLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

type HeaderProps = {
  whatsapp?: string;
  applyLabel?: string;
  navLinks?: HeaderLink[];
};

const DEFAULT_NAV_LINKS: HeaderLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Universities", href: "/#partners" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact-us" },
  {
    label: "Legal",
    href: "#",
    dropdown: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export function Header({
  whatsapp = SITE.whatsapp,
  applyLabel = CTA_BOOK_COUNSELLING,
  navLinks = DEFAULT_NAV_LINKS,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close on Escape + lock body scroll while the mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40">
      {/* Top bar — disclaimer */}
      <div
        role="note"
        aria-label="Website disclaimer"
        className="bg-[color:var(--forest-deep)] text-[color:var(--ivory)] border-b border-[rgba(0,179,169,0.3)]"
      >
        <div className="container-x flex items-center justify-center gap-2 py-1.5 sm:py-2 text-center">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="hidden sm:block flex-none text-[color:var(--gold-soft)]"
            aria-hidden
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
          <p className="max-w-4xl text-[10.5px] leading-relaxed sm:text-[11.5px]">
            <strong className="font-semibold text-white">AdmissionDesk</strong>
            {" "}is an authorised admission partner &amp; independent
            consultancy. This is not the official website of Uttaranchal University,
            UPES or any other listed university.
          </p>
        </div>
      </div>

      {/* Main nav */}
      <div className="bg-white/95 backdrop-blur-lg border-b border-[color:var(--rule-soft)] shadow-[0_2px_14px_-12px_rgba(36,18,82,0.4)]">
        <div className="container-x flex items-center justify-between py-1.5">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center group" aria-label={SITE.name}>
            <Image
              src="/logo.png"
              alt={SITE.name}
              width={260}
              height={80}
              className="h-12 sm:h-14 md:h-16 max-w-[160px] sm:max-w-[200px] md:max-w-none"
              style={{ width: "auto" }}
              priority
            />
          </Link>

          {/* Desktop nav */}
          {navLinks.length > 0 ? (
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label} className="relative group">
                    <button
                      type="button"
                      className="flex items-center gap-1 px-3.5 py-2 text-sm font-medium text-[color:var(--ink-soft)] rounded-full hover:bg-[color:var(--cream)] hover:text-[color:var(--forest)] transition-all"
                    >
                      {link.label}
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                    <div className="absolute top-full left-0 hidden group-hover:block pt-1 z-50 min-w-[160px]">
                      <div className="bg-[color:var(--ivory)] border border-[color:var(--rule-soft)] rounded-xl shadow-[var(--shadow-float)] py-1 overflow-hidden">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-4 py-2.5 text-sm text-[color:var(--ink-soft)] hover:bg-[color:var(--cream)] hover:text-[color:var(--forest-deep)] transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <a
                    key={`${link.href}-${link.label}`}
                    href={link.href}
                    className="px-3.5 py-2 text-sm font-semibold text-[color:var(--ink)] rounded-full hover:bg-[color:var(--ivory-deep)] hover:text-[color:var(--forest)] transition-all"
                  >
                    {link.label}
                  </a>
                )
              )}
            </nav>
          ) : null}

          {/* CTAs */}
          <div className="flex items-center gap-2.5">
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                "Hi, I'd like to talk to a counsellor about admissions."
              )}`}
              className="inline-flex btn-whatsapp text-sm py-2.5 px-2.5 sm:px-4"
              data-event="whatsapp_click"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon size={16} />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <button type="button" onClick={dispatchHomePopup} className="btn-primary rounded-full text-sm font-semibold py-2.5 px-2.5 sm:px-5" aria-label={applyLabel}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="sm:hidden" aria-hidden>
                <path d="M16.1 2.6a2.9 2.9 0 014.1 4.1L7.7 19.3l-4.1.7c-.7.1-1.2-.5-1.1-1.1l.7-4.1L16.1 2.6zM18.7 5.3a.9.9 0 00-1.3 0l-1 1 2.3 2.3 1-1a.9.9 0 000-1.3l-1-1zM6.3 15.3l-.4 2.6 2.6-.4 8.3-8.3-2.3-2.3-8.2 8.4z" />
              </svg>
              <span className="hidden sm:inline">{applyLabel}</span>
            </button>

            {/* Hamburger — mobile only */}
            {navLinks.length > 0 ? (
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="md:hidden inline-flex items-center justify-center p-2 -mr-1 text-[color:var(--forest-deep)] rounded-lg hover:bg-[color:var(--cream)] transition-colors"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {navLinks.length > 0 ? (
        <div
          className={`md:hidden fixed inset-0 z-50 overflow-hidden ${menuOpen ? "" : "pointer-events-none"}`}
          aria-hidden={!menuOpen}
        >
          {/* Backdrop */}
          <div
            onClick={closeMenu}
            className={`absolute inset-0 bg-[color:var(--ink)]/40 backdrop-blur-sm transition-opacity duration-300 ${
              menuOpen ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Panel */}
          <nav
            id="mobile-nav-drawer"
            className={`absolute right-0 top-0 h-full w-[82%] max-w-[320px] bg-[color:var(--ivory)] shadow-[var(--shadow-modal)] flex flex-col transition-transform duration-300 ease-out ${
              menuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[color:var(--rule-soft)]">
              <span className="eyebrow text-[color:var(--forest)]">Menu</span>
              <button
                type="button"
                onClick={closeMenu}
                className="inline-flex items-center justify-center p-2 -mr-1 text-[color:var(--ink-soft)] rounded-lg hover:bg-[color:var(--cream)] transition-colors"
                aria-label="Close menu"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label} className="py-1">
                    <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wide text-[color:var(--muted)]">
                      {link.label}
                    </p>
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenu}
                        className="block px-4 py-3 text-base font-medium text-[color:var(--ink-soft)] rounded-lg hover:bg-[color:var(--cream)] hover:text-[color:var(--forest-deep)] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <a
                    key={`${link.href}-${link.label}`}
                    href={link.href}
                    onClick={closeMenu}
                    className="block px-4 py-3 text-base font-medium text-[color:var(--ink-soft)] rounded-lg hover:bg-[color:var(--cream)] hover:text-[color:var(--forest)] transition-colors"
                  >
                    {link.label}
                  </a>
                )
              )}
            </div>

            <div className="px-5 py-4 border-t border-[color:var(--rule-soft)] flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  dispatchHomePopup();
                }}
                className="btn-primary w-full justify-center text-sm py-3"
              >
                {applyLabel}
              </button>
              <a
                href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                  "Hi, I'd like to talk to a counsellor about admissions."
                )}`}
                onClick={closeMenu}
                className="btn-whatsapp w-full justify-center text-sm py-3"
                data-event="whatsapp_click"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} />
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
