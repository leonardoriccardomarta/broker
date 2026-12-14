type BrandMarkProps = {
  light?: boolean;
  className?: string;
};

export function BrandMark({ light = false, className = "h-7 w-7" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="6"
        fill={light ? "#ffffff" : "#0b1f3a"}
      />
      {/* Triangle roof dot */}
      <path
        d="M16 5.5L21.5 12H10.5L16 5.5Z"
        fill={light ? "#0052a3" : "#60a5fa"}
      />
      {/* Tall architectural I pillar */}
      <rect
        x="12.5"
        y="14"
        width="7"
        height="12.5"
        rx="1.2"
        fill={light ? "#0b1f3a" : "#ffffff"}
      />
    </svg>
  );
}

type BrandWordmarkProps = {
  light?: boolean;
  className?: string;
};

export function BrandWordmark({
  light = false,
  className = "",
}: BrandWordmarkProps) {
  const textColor = light ? "text-white" : "text-midnight";
  const roofColor = light ? "#60a5fa" : "#0052a3";
  const pillarFill = light ? "#ffffff" : "#0b1f3a";

  return (
    <span
      className={`inline-flex items-end font-display text-[1.15rem] font-extrabold leading-none tracking-[0.04em] whitespace-nowrap select-none ${textColor} ${className}`}
      aria-label="MutuInzago"
    >
      <span aria-hidden="true">MUTU</span>
      <svg
        viewBox="0 0 18 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="mx-[1.5px] mb-[1px] h-[1.68rem] w-[0.95rem] shrink-0"
      >
        {/* Geometric triangle roof forming the dot of the I */}
        <path
          d="M9 1.5L16 9.5H2L9 1.5Z"
          fill={roofColor}
        />
        {/* Tall rectangular architectural pillar forming the stem of the I */}
        <rect
          x="4.5"
          y="12"
          width="9"
          height="19"
          rx="1.2"
          fill={pillarFill}
        />
      </svg>
      <span aria-hidden="true">NZAGO</span>
    </span>
  );
}
