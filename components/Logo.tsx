import { useId } from "react";

/**
 * The ATW tile, from the brand pack. Never recolour, rotate or stretch it,
 * and keep green on the left. The channel stroke thickens at small sizes so
 * it stays visible (5 at 32px, 6 at 16px). On forest green, pass onGreen to
 * add the fine off-white edge.
 */
export function LogoTile({
  size = 40,
  onGreen = false,
  className,
}: {
  size?: number;
  onGreen?: boolean;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const stroke = size <= 16 ? 6 : size <= 32 ? 5 : 4;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      role="img"
      aria-label="Across the Water logo"
      className={className}
    >
      <defs>
        <clipPath id={`atw-${id}`}>
          <rect width="56" height="56" rx="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#atw-${id})`}>
        <g transform="rotate(-30 28 28)">
          <rect x="-30" y="-30" width="116" height="116" fill="#3F7CAC" />
          <path d="M-30 -20 H28 q-7 7.5 0 15 t0 15 t0 15 t0 15 t0 15 t0 15 V80 H-30 Z" fill="#1E5A47" />
          <path
            d="M28 -20 q-7 7.5 0 15 t0 15 t0 15 t0 15 t0 15 t0 15"
            fill="none"
            stroke="#F6F4EF"
            strokeWidth={stroke}
          />
        </g>
      </g>
      {onGreen && (
        <rect
          x="0.75"
          y="0.75"
          width="54.5"
          height="54.5"
          rx="13.25"
          fill="none"
          stroke="#F6F4EF"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
      )}
    </svg>
  );
}

/** Tile plus wordmark. The names line is optional and dropped when small. */
export function Lockup({ onGreen = false, names = false }: { onGreen?: boolean; names?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoTile size={40} onGreen={onGreen} />
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-heading text-[1.15rem] sm:text-[1.3rem] font-extrabold tracking-[-0.02em] ${onGreen ? "text-paper" : "text-ink"}`}
        >
          Across the Water
        </span>
        {names && (
          <span
            className={`mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] ${onGreen ? "text-forest-pale" : "text-slate"}`}
          >
            Patrick Lynch + JP Murphy
          </span>
        )}
      </span>
    </span>
  );
}
