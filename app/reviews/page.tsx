import type { Metadata } from "next";
import Image from "next/image";
import { StarIcon, QuoteIcon } from "../components/icons";
import { allReviews } from "../data";

export const metadata: Metadata = {
  title: "Customer Reviews | Lawrence Family Hardware",
  description:
    "See what our customers are saying. 4.8 stars with 86+ reviews on Google. Vilonia's favorite hardware store since 2006.",
};

export default function ReviewsPage() {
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
            Word of Mouth
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-cream leading-[1.05]">
            Don&apos;t take our<br />word for it.
          </h1>
          <p className="mt-5 text-warm-light/80 text-lg leading-relaxed">
            86+ five-star reviews on Google. Here&apos;s what our neighbors are saying.
          </p>
        </div>
      </section>

      {/* ─── RATING SUMMARY ─── */}
      <section className="bg-charcoal py-10 px-5">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-6">
          <div className="text-6xl font-extrabold text-cream">4.8</div>
          <div>
            <div className="flex gap-1 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="w-5 h-5 text-star" />
              ))}
            </div>
            <p className="text-warm-light/60 text-sm">86+ reviews on Google</p>
          </div>
        </div>
      </section>

      {/* ─── REVIEWS GRID ─── */}
      <section className="py-24 px-5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {allReviews.map((r, idx) => (
              <div
                key={r.name}
                className={`relative p-8 ${
                  idx === 0
                    ? "bg-charcoal text-cream md:col-span-2"
                    : "bg-white border border-warm-light"
                }`}
              >
                <QuoteIcon
                  className={`w-10 h-10 mb-4 ${
                    idx === 0 ? "text-rust" : "text-warm-light"
                  }`}
                />
                <p
                  className={`leading-relaxed mb-6 ${
                    idx === 0
                      ? "text-warm-light/90 text-lg md:text-xl max-w-2xl"
                      : "text-warm-gray"
                  }`}
                >
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} className="w-3.5 h-3.5 text-star" />
                      ))}
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        idx === 0 ? "text-cream" : "text-charcoal"
                      }`}
                    >
                      {r.name}
                    </span>
                  </div>
                  <span
                    className={`text-xs ${
                      idx === 0 ? "text-warm-light/40" : "text-warm-gray/60"
                    }`}
                  >
                    {r.timeAgo}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-charcoal py-20 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            Share Your Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-cream mb-4">
            Had a great experience?
          </h2>
          <p className="text-warm-light/60 leading-relaxed mb-8">
            We&apos;d love to hear about it. Leave us a review on Google and let your neighbors know.
          </p>
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJB0Ba4auN0ocR5hRsNOIyIEM"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-rust hover:bg-rust-dark text-cream font-semibold px-7 py-3 transition-colors inline-block"
          >
            Leave a Review on Google
          </a>
        </div>
      </section>
    </>
  );
}
