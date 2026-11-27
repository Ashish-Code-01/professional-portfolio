"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/project", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const renderLinks = (isMobile = false) =>
    links.map(({ href, label }) => (
      <li key={href}>
        <Link
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          onClick={isMobile ? () => setMenuOpen(false) : undefined}
          className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
            pathname === href
              ? "bg-[#c8f169] text-[#11140d]"
              : "text-white/65 hover:text-[#c8f169]"
          }`}
        >
          {label}
        </Link>
      </li>
    ));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0e100e]/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-3 text-white"
          aria-label="Ashish Vishwakarma home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c8f169] text-sm font-black text-[#11140d]">
            AV
          </span>
          <span className="font-semibold tracking-tight">
            Ashish<span className="text-[#c8f169]">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">{renderLinks()}</ul>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#c8f169] hover:text-[#c8f169] md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-navigation" : undefined}
        >
          <span className="text-xl leading-none" aria-hidden="true">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#121511] px-5 py-3 md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1">
            {renderLinks(true)}
          </ul>
        </nav>
      )}
    </header>
  );
}
