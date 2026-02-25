import Link from "next/link";
import { contact } from "../data";
import { PhoneIcon, FacebookIcon, MailIcon } from "./icons";

const pageLinks = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/10 py-10 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <Link href="/" className="text-cream font-bold tracking-wide">
              Lawrence Family Hardware
            </Link>
            <span className="text-warm-light/40 text-sm ml-3">
              {contact.address}, {contact.city}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-warm-light/50 hover:text-cream transition-colors"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="text-warm-light/50 hover:text-cream transition-colors"
              aria-label="Email"
            >
              <MailIcon />
            </a>
            <a
              href={contact.phoneTel}
              className="text-warm-light/50 hover:text-cream transition-colors"
              aria-label="Call"
            >
              <PhoneIcon />
            </a>
          </div>
        </div>

        {/* Page links */}
        <div className="flex justify-center gap-8 mt-6 pt-6 border-t border-white/5">
          {pageLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-warm-light/40 hover:text-cream text-sm transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-white/5 text-center text-warm-light/30 text-xs">
          &copy; {new Date().getFullYear()} Lawrence Family Hardware Stores LLC.
        </div>
      </div>
    </footer>
  );
}
