import { ogImage } from "@/lib/og";
import { getService } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = getService("ai-solutions").title;

export default function Image() {
  const s = getService("ai-solutions");
  return ogImage(s.h1, "AI chatbots · automation", s.accent);
}
