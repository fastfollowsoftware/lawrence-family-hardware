import type { Metadata } from "next";
import Image from "next/image";
import { PhoneIcon, MailIcon, MapPinIcon } from "../components/icons";
import { hours, contact } from "../data";

export const metadata: Metadata = {
  title: "Contact & Hours | Lawrence Family Hardware",
  description:
    "Visit us at 1050 Main St, Vilonia, AR 72173. Open Mon-Fri 7:30a-5:30p, Sat 8a-5p. Call (501) 796-3300 or email lawrencehardware@tcworks.net.",
};

export default function ContactPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-[35vh] flex items-end pb-16 mt-16">
        <Image
          src="/images/photo-1.webp"
          alt="Lawrence Family Hardware storefront"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 w-full">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Come See Us
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-cream leading-[1.05]">
            We&apos;re on Main Street.
          </h1>
        </div>
      </section>

      {/* ─── CONTACT GRID + MAP ─── */}
      <section className="bg-charcoal py-24 px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-8">
          {/* Left: Info cards */}
          <div className="md:col-span-2 space-y-6">
            {/* Hours */}
            <div className="bg-white/5 border border-white/10 p-6">
              <h2 className="text-cream font-bold text-lg mb-4">Hours</h2>
              <div className="space-y-2">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className={`flex justify-between text-sm ${
                      h.time === "Closed" ? "text-warm-light/40" : "text-warm-light/80"
                    }`}
                  >
                    <span className="font-medium">{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="bg-white/5 border border-white/10 p-6">
              <h2 className="text-cream font-bold text-lg mb-2">Address</h2>
              <p className="text-warm-light/80 text-sm">{contact.address}</p>
              <p className="text-warm-light/80 text-sm mb-4">{contact.city}</p>
              <a
                href={contact.mapsCid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-rust hover:text-cream text-sm font-semibold transition-colors"
              >
                <MapPinIcon className="w-4 h-4" />
                Get Directions &rarr;
              </a>
            </div>

            {/* Phone */}
            <a
              href={contact.phoneTel}
              className="flex items-center justify-center gap-3 bg-rust hover:bg-rust-dark text-cream font-semibold py-4 transition-colors w-full"
            >
              <PhoneIcon className="w-5 h-5" />
              {contact.phone}
            </a>

            {/* Email */}
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 hover:border-white/20 text-cream font-semibold py-4 transition-colors w-full"
            >
              <MailIcon className="w-5 h-5" />
              {contact.email}
            </a>
          </div>

          {/* Right: Map */}
          <div className="md:col-span-3 overflow-hidden min-h-[450px]">
            <iframe
              title="Lawrence Family Hardware location"
              src={contact.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 450 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ─── ADDITIONAL INFO ─── */}
      <section className="py-20 px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
              Accessibility
            </p>
            <h2 className="text-2xl font-extrabold text-charcoal mb-4">
              Everyone&apos;s welcome.
            </h2>
            <ul className="space-y-2 text-warm-gray text-sm">
              <li className="flex items-start gap-2">
                <span className="text-rust mt-0.5">&bull;</span>
                Wheelchair-accessible parking lot
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rust mt-0.5">&bull;</span>
                Wheelchair-accessible entrance
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rust mt-0.5">&bull;</span>
                In-store pickup available
              </li>
            </ul>
          </div>
          <div>
            <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
              Payment
            </p>
            <h2 className="text-2xl font-extrabold text-charcoal mb-4">
              We make it easy.
            </h2>
            <ul className="space-y-2 text-warm-gray text-sm">
              <li className="flex items-start gap-2">
                <span className="text-rust mt-0.5">&bull;</span>
                Credit and debit cards accepted
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rust mt-0.5">&bull;</span>
                Cash always welcome
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─── EMAIL CTA ─── */}
      <section className="bg-charcoal py-20 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-cream mb-4">
            Send us a message.
          </h2>
          <p className="text-warm-light/60 leading-relaxed mb-8">
            Have a question about a product, pricing, or availability? Drop us an email and we&apos;ll get back to you.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="bg-rust hover:bg-rust-dark text-cream font-semibold px-7 py-3 transition-colors inline-flex items-center gap-2"
          >
            <MailIcon className="w-5 h-5" />
            {contact.email}
          </a>
        </div>
      </section>
    </>
  );
}
