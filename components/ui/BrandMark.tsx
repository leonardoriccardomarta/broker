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
      <path
        d="M8.5 16.2L16 9.5L23.5 16.2"
        stroke={light ? "#0b1f3a" : "#ffffff"}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="16"
        cy="17.2"
        r="2.4"
        fill={light ? "#0052a3" : "#60a5fa"}
      />
      <path
        d="M16 19.6V23.2M16 21.8H18.4"
        stroke={light ? "#0052a3" : "#60a5fa"}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
