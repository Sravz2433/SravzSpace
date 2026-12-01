import { ImageResponse } from "next/og";

export const alt = "SravzSpace — Sravya Sri Mallampalli, Computational Biology & Machine Learning";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#111317", color: "#F4EEE5", position: "relative" }}>
        <div style={{ position: "absolute", top: -160, right: -120, width: 560, height: 560, borderRadius: 999, background: "#D94E34", opacity: 0.35, filter: "blur(80px)" }} />
        <div style={{ fontSize: 24, letterSpacing: 6, color: "#F2A93B", textTransform: "uppercase" }}>SravzSpace · Research portfolio</div>
        <div style={{ fontSize: 110, lineHeight: 0.95, marginTop: 28, fontWeight: 600, display: "flex", flexDirection: "column" }}>
          <span>SRAVYA SRI</span>
          <span style={{ color: "#D94E34" }}>MALLAMPALLI</span>
        </div>
        <div style={{ fontSize: 30, marginTop: 36, color: "#A1A1AA" }}>Computational Biology · Machine Learning · Bioinformatics</div>
      </div>
    ),
    size,
  );
}
