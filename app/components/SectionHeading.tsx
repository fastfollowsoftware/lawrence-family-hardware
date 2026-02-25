import { ReactNode } from "react";

export default function SectionHeading({
  label,
  heading,
  centered,
  light,
}: {
  label: string;
  heading: ReactNode;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className="text-rust font-semibold text-sm tracking-[0.2em] uppercase mb-3">
        {label}
      </p>
      <h2
        className={`text-3xl md:text-4xl font-extrabold leading-tight ${
          light ? "text-cream" : "text-charcoal"
        }`}
      >
        {heading}
      </h2>
    </div>
  );
}
