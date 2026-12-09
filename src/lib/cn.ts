import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Custom tailwind-merge instance aware of Latch's Tailwind v4 @theme utilities
 * so custom font-size tokens (e.g. `text-brand`, `text-menu`, `text-md`) never
 * collide with color utilities like `text-ink` or `text-white`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["menu", "md", "brand"] }],
      leading: [{ leading: ["ui", "body", "prose"] }],
      shadow: [{ shadow: ["cta"] }],
      "max-w": [{ "max-w": ["page"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
