import { ImageResponse } from "next/og";

/** Shared 1200x630 social card: off-white base, giant ink title, lime/orange accents. */
export function ogImage(title: string, kicker: string, accent: "lime" | "orange" | "ink" = "lime") {
  const bg = accent === "orange" ? "#ff4d00" : accent === "ink" ? "#0e0e0c" : "#c8ff2e";
  const fg = accent === "ink" ? "#c8ff2e" : "#0e0e0c";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f3f0e8", padding: 40 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", background: bg, color: fg, borderRadius: 36, padding: 64 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 700 }}>
            <span>NorthFlow</span>
            <span>{kicker}</span>
          </div>
          <div style={{ fontSize: title.length > 40 ? 76 : 96, fontWeight: 800, letterSpacing: -4, lineHeight: 0.95 }}>{title}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
