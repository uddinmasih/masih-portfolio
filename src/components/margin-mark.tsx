type MarginMarkProps = {
  size?: number;
  className?: string;
};

/**
 * The site's signature detail: a hand-drawn vermilion tick that marks what
 * has been reviewed. It appears in section kickers and on the hero sheet only.
 */
export function MarginMark({ size = 14, className }: MarginMarkProps) {
  return (
    <svg
      className={className ? `margin-mark ${className}` : "margin-mark"}
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M1.8 8.1 5.3 11.5 12.3 2.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
