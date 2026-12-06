import { ogImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "NorthFlow — websites, apps & AI tools, built end to end";

export default function Image() {
  return ogImage("Websites, apps & AI tools, built end to end.", "Web · App · AI studio", "lime");
}
