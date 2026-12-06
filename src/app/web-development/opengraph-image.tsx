import { ogImage } from "@/lib/og";
import { getService } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = getService("web-development").title;

export default function Image() {
  const s = getService("web-development");
  return ogImage(s.h1, "Chandigarh · Mohali · Panchkula", s.accent);
}
