import { ImageResponse } from "next/og";

export const alt = "Sable — Ship AI agents you can trust";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Og() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#06070a",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* top row: mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              border: "1px solid #ffffff30",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
              <path
                d="M6 20 L11 20 L14 10 L18 23 L21 16 L26 16"
                stroke="#c2f24a"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ color: "#ecede8", fontSize: 34, fontWeight: 700 }}>
            Sable
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              color: "#ecede8",
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            Ship AI agents you can trust.
          </div>
          <div style={{ color: "#9ca1aa", fontSize: 30 }}>
            Evals, tracing, and guardrails for production AI.
          </div>
        </div>

        {/* bottom: signal bar + url */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{ width: 64, height: 4, background: "#c2f24a", borderRadius: 4 }}
          />
          <div style={{ color: "#565b66", fontSize: 24, fontFamily: "monospace" }}>
            sable.dev
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
