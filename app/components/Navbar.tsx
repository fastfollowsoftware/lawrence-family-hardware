"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PhoneIcon } from "./icons";

const links = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-charcoal/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-5 relative">
        <Link href="/" className="absolute top-1/2 -translate-y-1/3 z-10">
          <Image
            src="/images/lfh-logo.png"
            alt="Lawrence Family Hardware"
            width={88}
            height={88}
            className="rounded-full object-cover ring-2 ring-charcoal/50 shadow-lg"
          />
        </Link>
        {/* Spacer for the overhanging logo */}
        <div className="w-24" />

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-warm-light/80 hover:text-cream text-sm tracking-wide transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+15017963300"
            className="ml-2 bg-rust text-cream text-sm font-semibold px-4 py-1.5 hover:bg-rust-dark transition-colors"
          >
            (501) 796-3300
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-cream"
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-charcoal border-t border-white/10 px-5 pb-4 pt-2 space-y-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block text-warm-light/80 hover:text-cream text-sm"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+15017963300"
            className="inline-flex items-center gap-2 bg-rust text-cream text-sm font-semibold px-4 py-1.5"
          >
            <PhoneIcon className="w-4 h-4" /> (501) 796-3300
          </a>
        </div>
      )}
    </nav>
  );
}
