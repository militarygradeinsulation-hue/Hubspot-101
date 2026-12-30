import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function stripHtml(html: string): string {
  if (typeof window === 'undefined') {
    // Return a modified version for server-side rendering or empty string
    // This is a basic placeholder, can be improved if server-side representation is critical
    return html.replace(/<[^>]*>?/gm, ' '); // Replace tags with space to preserve some structure
  }
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  } catch (e) {
    console.error("Error parsing HTML for stripping:", e);
    // Fallback for environments where DOMParser might not be fully available or fails
    // This is a very basic regex and might not handle all cases perfectly
    const basicStripRegex = /<[^>]*>?/gm;
    return html.replace(basicStripRegex, ' ');
  }
}
