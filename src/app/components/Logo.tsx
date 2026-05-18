type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: number;
  wordmarkClassName?: string;
};

export function Logo({
  className,
  showWordmark = false,
  size = 28,
  wordmarkClassName,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <LogoMark size={size} />
      {showWordmark && (
        <span
          className={`font-display tracking-tight leading-none ${wordmarkClassName ?? "text-2xl"}`}
        >
          Safe Circle
        </span>
      )}
    </span>
  );
}

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="27" />
      {/* Vertical petal */}
      <path d="M32 9 C 37 19, 37 45, 32 55 C 27 45, 27 19, 32 9 Z" />
      {/* Horizontal petal */}
      <path d="M9 32 C 19 27, 45 27, 55 32 C 45 37, 19 37, 9 32 Z" />
      <circle cx="32" cy="32" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}
