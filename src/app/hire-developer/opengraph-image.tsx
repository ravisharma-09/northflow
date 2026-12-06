import { ogImage } from "@/lib/og";
import { getService } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = getService("hire-developer").title;

export default function Image() {
  const s = getService("hire-developer");
  return ogImage(s.h1, "Retainer · takeover · audits", s.accent);
}
