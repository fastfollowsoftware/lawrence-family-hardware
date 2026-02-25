import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PhoneIcon, StarIcon } from "../components/icons";
import { contact } from "../data";

export const metadata: Metadata = {
  title: "About Us | Lawrence Family Hardware",
  description:
    "Family-owned and operated since 2006 on Main Street in Vilonia, Arkansas. Learn our story and what makes us more than just a hardware store.",
};

export default function AboutPage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-[40vh] flex items-end pb-16 mt-16">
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
            About Us
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-cream leading-[1.05]">
            Not a franchise. Not a chain.<br />
            <span className="text-rust">Just family.</span>
          </h1>
        </div>
      </section>

      {/* ─── OUR STORY ─── */}
      <section className="py-24 px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="overflow-hidden shadow-2xl">
              <Image
                src="/images/photo-4.webp"
                alt="Lawrence Family Hardware logo and branding"
                width={600}
                height={600}
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 md:-right-8 bg-rust text-cream p-5 shadow-xl">
              <div className="text-3xl font-extrabold leading-none">19+</div>
              <div className="text-xs tracking-[0.15em] uppercase mt-1">Years Strong</div>
            </div>
          </div>

          <div>
            <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
              Our Story
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal leading-tight mb-6">
              Slingin&apos; feed since 2006.
            </h2>
            <p className="text-warm-gray leading-relaxed mb-5">
              Lawrence Family Hardware opened its doors on Main Street in Vilonia back in 2006 with a simple mission: serve the community like neighbors, because that&apos;s exactly what we are. What started as a local hardware store has grown into something our customers say is so much more than just a hardware store.
            </p>
            <p className="text-warm-gray leading-relaxed mb-5">
              We carry everything from electrical and plumbing supplies to livestock feed, baby chicks, fishing bait, hunting gear, fencing, bulk seeds, and building materials. Our customers keep coming back because they find what they need, save money compared to the big box stores, and get treated right every single time.
            </p>
            <p className="text-warm-gray leading-relaxed mb-5">
              We&apos;re a faith-driven, family-operated business. Everything we do, we do to God&apos;s glory &mdash; from the way we greet you at the door to the way we price our products. That&apos;s not a slogan. It&apos;s how we run things.
            </p>
            <p className="text-warm-gray leading-relaxed italic text-sm">
              &ldquo;Whether you eat or drink or whatever you do, do it all for the glory of God.&rdquo; &mdash; 1 Corinthians 10:31
            </p>
          </div>
        </div>
      </section>

      {/* ─── VALUES ─── */}
      <section className="bg-charcoal py-24 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
              What We Stand For
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-cream">
              Built on three things.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Family First",
                desc: "Family-owned and operated from day one. You're not a number here — you're a neighbor. We know your name and we remember what you're working on.",
              },
              {
                title: "Faith-Driven",
                desc: "Our faith guides every decision. We believe in honest pricing, genuine service, and treating every person who walks through our door with respect and kindness.",
              },
              {
                title: "Community Roots",
                desc: "Vilonia is home. We sponsor local events, support our neighbors through storms, and keep our prices lower than the big boxes because that's what community does.",
              },
            ].map((v) => (
              <div key={v.title} className="bg-white/5 border border-white/10 p-8">
                <h3 className="text-cream font-bold text-xl mb-3">{v.title}</h3>
                <p className="text-warm-light/70 leading-relaxed text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS STRIP ─── */}
      <section className="bg-charcoal border-t border-white/10 py-14 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "19+", label: "Years in Business" },
            { value: "86+", label: "Google Reviews" },
            { value: "4.8", label: "Star Rating", stars: true },
            { value: "16+", label: "Departments" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-4xl md:text-5xl font-extrabold text-cream">{s.value}</div>
              {s.stars && (
                <div className="flex justify-center gap-0.5 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="w-4 h-4 text-star" />
                  ))}
                </div>
              )}
              <div className="text-warm-light/50 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Visit Us
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal mb-4">
            Come see us on Main Street.
          </h2>
          <p className="text-warm-gray leading-relaxed mb-8 max-w-lg mx-auto">
            We&apos;re at 1050 Main St in Vilonia. Stop by Monday through Saturday &mdash; we open early and we&apos;ll take care of you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={contact.mapsCid}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-rust hover:bg-rust-dark text-cream font-semibold px-7 py-3 transition-colors"
            >
              Get Directions
            </a>
            <a
              href={contact.phoneTel}
              className="border-2 border-charcoal/20 hover:border-charcoal/40 text-charcoal font-semibold px-7 py-3 transition-colors inline-flex items-center gap-2"
            >
              <PhoneIcon className="w-5 h-5" />
              Call Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
