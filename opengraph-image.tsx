import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fdfcf9",
          padding: "64px 72px",
          fontFamily: "Georgia, serif",
          color: "#14211b"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              background: "#14211b",
              color: "#fdfcf9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontFamily: "Georgia, serif"
            }}
          >
            S
          </div>
          <div style={{ fontSize: 30, fontWeight: 600 }}>SoloBiz Desk</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, maxWidth: 900 }}>
            Run the business behind the work.
          </div>
          <div style={{ fontSize: 28, marginTop: 28, color: "#4f6058", maxWidth: 900 }}>
            Free freelance calculators, invoice and quotation PDFs, and a calm client workspace.
          </div>
        </div>

        <div style={{ display: "flex", gap: 24, fontSize: 22, color: "#196241" }}>
          <span>8 free tools</span>
          <span>·</span>
          <span>No signup for calculators</span>
          <span>·</span>
          <span>Private by design</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
