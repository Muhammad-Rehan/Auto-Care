import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "mx-auto text-center" : "";
  const toneTitle = tone === "dark" ? "text-white" : "text-ink";
  const toneEyebrow = tone === "dark" ? "text-white/55" : "text-muted";
  const toneDesc = tone === "dark" ? "text-white/65" : "text-muted";

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {eyebrow ? (
        <p className={`eyebrow flex items-center gap-3 ${toneEyebrow} ${
          align === "center" ? "justify-center" : ""
        }`}>
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-4 font-display text-[1.85rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.15rem] lg:text-[2.5rem] ${toneTitle}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.05rem] ${toneDesc}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
