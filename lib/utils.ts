import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge the design system's custom type sizes. Without this it reads
// `text-display-s` as a colour and drops it when a colour like `text-foreground` follows.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display-xl", "display-l", "display-m", "display-s", "score-xl", "score", "h1", "lead", "label", "body-sm"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
