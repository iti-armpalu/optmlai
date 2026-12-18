import { cn } from "@/lib/utils"

/** Optml "Squircle O" mark on its tile. `inverted` = white tile, ink O (for dark grounds). */
export function OptmlLogo({ size = 28, inverted = false, className }: { size?: number; inverted?: boolean; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Optml" className={cn("shrink-0", className)}>
      <rect width="64" height="64" rx="15" fill={inverted ? "#FFFFFF" : "#18181B"} />
      <path
        fillRule="evenodd"
        fill={inverted ? "#18181B" : "#FFFFFF"}
        d="M29 14H35A15 15 0 0 1 50 29V35A15 15 0 0 1 35 50H29A15 15 0 0 1 14 35V29A15 15 0 0 1 29 14ZM29.5 23.5H34.5A6 6 0 0 1 40.5 29.5V34.5A6 6 0 0 1 34.5 40.5H29.5A6 6 0 0 1 23.5 34.5V29.5A6 6 0 0 1 29.5 23.5Z"
      />
    </svg>
  )
}
