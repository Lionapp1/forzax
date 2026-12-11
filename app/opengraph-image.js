export const dynamic = "force-static";

import { ImageResponse } from "next/og";

export const alt = "ForzaX – Galatasaray haberleri";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
          background: "linear-gradient(135deg, #7d0d14 0%, #c3141f 52%, #8c0f16 100%)",
          position: "relative"
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-140px",
            width: "520px",
            height: "520px",
            borderRadius: "999px",
            background: "rgba(255,255,255,0.08)"
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "120px",
            bottom: "-220px",
            width: "420px",
            height: "420px",
            borderRadius: "999px",
            background: "rgba(246,183,60,0.16)"
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.28)",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "3px"
            }}
          >
            GÜNCEL HABER AKIŞI
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div style={{ display: "flex", fontSize: "132px", lineHeight: 1, fontWeight: 900, letterSpacing: "-5px" }}>
            Forza<span style={{ color: "#f6b73c" }}>X</span>
          </div>
          <div style={{ display: "flex", fontSize: "40px", lineHeight: 1.25, color: "rgba(255,255,255,0.92)", maxWidth: "920px" }}>
            Galatasaray A Takımı ve U19 Futbol Haberleri
          </div>
        </div>
        <div style={{ display: "flex", fontSize: "22px", fontWeight: 700, letterSpacing: "4px", color: "rgba(255,255,255,0.72)" }}>
          A TAKIMI · U19 · REKLAMSIZ OKUMA
        </div>
      </div>
    ),
    size
  );
}
