interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  eyebrow?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  eyebrow,
  dark = false,
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`mb-2.5 text-sm font-medium ${
            dark ? "text-sky-300" : "text-primary"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl lg:text-4xl leading-[1.16] ${
          dark ? "text-white" : "text-midnight"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-slate-300" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
