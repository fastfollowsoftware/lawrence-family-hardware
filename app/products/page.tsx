import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PhoneIcon } from "../components/icons";
import { featuredDepartments, allDepartments, contact } from "../data";

export const metadata: Metadata = {
  title: "Products & Departments | Lawrence Family Hardware",
  description:
    "16+ departments under one roof: hardware, lumber, electrical, plumbing, paint, garden, pet feed, fencing, fishing, hunting, and more. Vilonia, AR.",
};

export default function ProductsPage() {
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
            Products & Departments
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-cream leading-[1.05] max-w-3xl">
            If you need it, we<br />probably have it.
          </h1>
          <p className="mt-5 text-warm-light/80 text-lg max-w-xl leading-relaxed">
            So much more than just a hardware store. 16+ departments, competitive prices, and folks who actually know what they&apos;re talking about.
          </p>
        </div>
      </section>

      {/* ─── FEATURED DEPARTMENTS (photo grid) ─── */}
      <section className="py-24 px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Featured
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal leading-tight mb-12">
            What we&apos;re known for.
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {featuredDepartments.map((dept) => (
              <div key={dept.name} className="group relative overflow-hidden aspect-[4/3] cursor-default">
                <Image
                  src={dept.image}
                  alt={dept.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4 md:p-5">
                  <h3 className="text-cream font-bold text-base md:text-lg">{dept.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ALL DEPARTMENTS (list) ─── */}
      <section className="bg-charcoal py-24 px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            All Departments
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-cream leading-tight mb-12">
            Everything under one roof.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {allDepartments.map((dept) => (
              <div key={dept.name} className="bg-white/5 border border-white/10 p-5">
                <h3 className="text-cream font-bold text-sm mb-1">{dept.name}</h3>
                <p className="text-warm-light/50 text-xs leading-relaxed">{dept.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SEASONAL NOTE ─── */}
      <section className="py-20 px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
              Seasonal & Specialty
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal leading-tight mb-6">
              Always something new in stock.
            </h2>
            <p className="text-warm-gray leading-relaxed mb-4">
              In the spring, we carry baby chicks, seed potatoes, onion sets, garlic, garden seed, and potting mix. During the holidays, we run special sales and community events like our World&apos;s Largest Christmas Stocking drawing.
            </p>
            <p className="text-warm-gray leading-relaxed">
              We regularly stock live bait, fishing tackle, hunting supplies, propane parts, sleds in winter, and monthly door buster deals. If you&apos;re not sure whether we carry it, just give us a call &mdash; chances are we do.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="overflow-hidden aspect-square">
              <Image src="/images/photo-2.webp" alt="Garden center" width={400} height={400} className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden aspect-square">
              <Image src="/images/photo-5.webp" alt="Straw hats" width={400} height={400} className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden aspect-square">
              <Image src="/images/photo-9.webp" alt="Seeds and supplies" width={400} height={400} className="w-full h-full object-cover" />
            </div>
            <div className="overflow-hidden aspect-square">
              <Image src="/images/photo-6.webp" alt="Electrical fittings" width={400} height={400} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-charcoal py-20 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Questions?
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-cream mb-4">
            Not sure if we carry it?
          </h2>
          <p className="text-warm-light/60 leading-relaxed mb-8">
            Give us a call and we&apos;ll let you know. If we don&apos;t have it, we can probably order it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={contact.phoneTel}
              className="bg-rust hover:bg-rust-dark text-cream font-semibold px-7 py-3 transition-colors inline-flex items-center gap-2"
            >
              <PhoneIcon className="w-5 h-5" />
              {contact.phone}
            </a>
            <Link
              href="/contact"
              className="border-2 border-white/20 hover:border-white/40 text-cream font-semibold px-7 py-3 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
