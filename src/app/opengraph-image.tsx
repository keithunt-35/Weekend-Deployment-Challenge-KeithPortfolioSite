import { ImageResponse } from "next/og";

// Social preview card (LinkedIn, X, WhatsApp, Slack). Generated at build time.
export const alt = "Keith Tugume — Software Engineer in Kampala, Uganda";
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
          padding: "72px 80px",
          background: "#12110f",
          color: "#f4f0e6",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "rgba(244,240,230,0.5)",
            fontFamily: "monospace",
          }}
        >
          Kampala · Makerere · Nakai Technologies
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05 }}>Building the tech</div>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, color: "#c45c26" }}>
            Africa deserves.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "2px solid rgba(244,240,230,0.15)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 700 }}>Keith Tugume</div>
            <div style={{ fontSize: 26, color: "rgba(244,240,230,0.6)", marginTop: 8 }}>
              Android · Flutter · Bitcoin · AI
            </div>
          </div>
          <div style={{ fontSize: 24, color: "rgba(244,240,230,0.5)", fontFamily: "monospace" }}>
            github.com/keithunt-35
          </div>
        </div>
      </div>
    ),
    size,
  );
}
