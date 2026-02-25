import Image from "next/image";
import Link from "next/link";
import { PhoneIcon, StarIcon } from "./components/icons";
import { hours, featuredDepartments, allReviews, trustItems, contact } from "./data";

const reviews = allReviews.slice(0, 3);

export default function Home() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="hero-clip relative min-h-[95vh] flex items-end pb-24 md:pb-32 mt-16">
        <Image src="/images/photo-1.webp" alt="Lawrence Family Hardware storefront" fill className="object-cover object-center" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 w-full">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3 fade-up">
            Slingin&apos; feed since 2006
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-cream leading-[1.05] max-w-3xl fade-up fade-up-delay-1">
            The hardware store<br />your neighbors<br />
            <span className="text-rust">swear by.</span>
          </h1>
          <p className="mt-5 text-warm-light/80 text-lg md:text-xl max-w-xl leading-relaxed fade-up fade-up-delay-2">
            Lower prices than the big boxes. Friendlier, too. Stop by and see for yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 fade-up fade-up-delay-3">
            <Link href="/contact" className="bg-rust hover:bg-rust-dark text-cream font-semibold px-7 py-3 transition-colors text-base">
              Get Directions
            </Link>
            <a href={contact.phoneTel} className="border-2 border-cream/30 hover:border-cream/60 text-cream font-semibold px-7 py-3 transition-colors text-base inline-flex items-center gap-2">
              <PhoneIcon className="w-5 h-5" />
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* ─── TRUST STRIP (scrolling marquee) ─── */}
      <div className="bg-charcoal overflow-hidden py-3 -mt-1">
        <div className="marquee-track">
          {[...trustItems, ...trustItems].map((item, i) => (
            <span key={i} className="text-warm-light/60 text-xs tracking-[0.15em] uppercase whitespace-nowrap mx-8">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ─── ABOUT ─── */}
      <section id="about" className="scroll-mt-16 py-24 px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="overflow-hidden shadow-2xl">
              <Image src="/images/photo-4.webp" alt="Lawrence Family Hardware logo" width={600} height={600} className="w-full h-auto" />
            </div>
            <div className="absolute -bottom-6 -right-4 md:-right-8 bg-rust text-cream p-5 shadow-xl">
              <div className="text-3xl font-extrabold leading-none">19+</div>
              <div className="text-xs tracking-[0.15em] uppercase mt-1">Years Strong</div>
            </div>
          </div>

          <div>
            <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">About Us</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal leading-tight mb-6">
              Not a franchise.<br />Not a chain.<br />Just family.
            </h2>
            <p className="text-warm-gray leading-relaxed mb-6">
              Lawrence Family Hardware has been right here on Main Street in Vilonia since 2006. We opened our doors with a simple idea: treat every person who walks in like a neighbor, because they are. That hasn&apos;t changed.
            </p>
            <p className="text-warm-gray leading-relaxed mb-8">
              We stock everything from electrical and plumbing supplies to livestock feed, garden plants, paint, and lumber. Our customers keep telling us the same thing &mdash; they&apos;re surprised by how much we carry and how much they save compared to the big box stores down the highway.
            </p>
            <div className="flex gap-10">
              <div>
                <div className="text-4xl font-extrabold text-charcoal">4.8</div>
                <div className="flex gap-0.5 mt-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} className="w-4 h-4 text-star" />
                  ))}
                </div>
                <div className="text-xs text-warm-gray mt-1">Google Rating</div>
              </div>
              <div>
                <div className="text-4xl font-extrabold text-charcoal">86+</div>
                <div className="text-xs text-warm-gray mt-1">5-Star Reviews</div>
              </div>
            </div>
            <Link href="/about" className="inline-block mt-8 text-rust hover:text-rust-dark font-semibold text-sm transition-colors">
              Read Our Story &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ─── DEPARTMENTS ─── */}
      <section id="departments" className="scroll-mt-16 bg-charcoal py-24 px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">Departments</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-cream leading-tight">
              If you need it, we<br className="hidden md:block" /> probably have it.
            </h2>
            <p className="text-warm-light/60 max-w-md text-sm leading-relaxed">
              Hardware, electrical, plumbing, lumber, garden, paint, pet feed, farm supplies, towing gear &mdash; all under one roof.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {featuredDepartments.map((dept) => (
              <div key={dept.name} className="group relative overflow-hidden aspect-[4/3] cursor-default">
                <Image src={dept.image} alt={dept.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4 md:p-5">
                  <h3 className="text-cream font-bold text-base md:text-lg">{dept.name}</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/products" className="text-rust hover:text-cream font-semibold text-sm transition-colors">
              View All 16 Departments &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section id="reviews" className="scroll-mt-16 py-24 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">Word of Mouth</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-charcoal">
              Don&apos;t take our word for it.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, idx) => (
              <div key={r.name} className={`relative p-7 ${idx === 0 ? "bg-charcoal text-cream" : "bg-white border border-warm-light"}`}>
                <svg className={`w-10 h-10 mb-4 ${idx === 0 ? "text-rust" : "text-warm-light"}`} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.7 11 13.166 11 15c0 1.933-1.567 3.5-3.5 3.5-1.073 0-2.099-.49-2.917-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.7 21 13.166 21 15c0 1.933-1.567 3.5-3.5 3.5-1.073 0-2.099-.49-2.917-1.179z" />
                </svg>
                <p className={`leading-relaxed mb-6 ${idx === 0 ? "text-warm-light/90" : "text-warm-gray"}`}>
                  {r.text}
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5 text-star" />
                    ))}
                  </div>
                  <span className={`text-sm font-semibold ${idx === 0 ? "text-cream" : "text-charcoal"}`}>{r.name}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/reviews" className="text-rust hover:text-rust-dark font-semibold text-sm transition-colors">
              Read All Reviews &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ─── VISIT / HOURS + MAP ─── */}
      <section id="visit" className="scroll-mt-16 bg-charcoal py-24 px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">Come See Us</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-cream mb-12">
            We&apos;re on Main Street.
          </h2>

          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="bg-white/5 border border-white/10 p-6">
                <h3 className="text-cream font-bold text-lg mb-4">Hours</h3>
                <div className="space-y-2">
                  {hours.map((h) => (
                    <div key={h.day} className={`flex justify-between text-sm ${h.time === "Closed" ? "text-warm-light/40" : "text-warm-light/80"}`}>
                      <span className="font-medium">{h.day}</span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-6">
                <h3 className="text-cream font-bold text-lg mb-2">Address</h3>
                <p className="text-warm-light/80 text-sm">{contact.address}</p>
                <p className="text-warm-light/80 text-sm mb-4">{contact.city}</p>
                <a href={contact.mapsCid} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-rust hover:text-cream text-sm font-semibold transition-colors">
                  Get Directions &rarr;
                </a>
              </div>

              <a href={contact.phoneTel} className="flex items-center justify-center gap-3 bg-rust hover:bg-rust-dark text-cream font-semibold py-4 transition-colors w-full">
                <PhoneIcon className="w-5 h-5" />
                {contact.phone}
              </a>
            </div>

            <div className="md:col-span-3 overflow-hidden min-h-[400px]">
              <iframe
                title="Lawrence Family Hardware location"
                src={contact.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
