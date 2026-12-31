import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Luvion Group — Electric Motorcycles & Mobility in Lilongwe, Malawi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #151312 0%, #4B5AB2 65%, #3D4B9B 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "#FFFFFF",
                color: "#4B5AB2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
              }}
            >
              L
            </div>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.14em",
              }}
            >
              LUVION
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              color: "#A2A8D6",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Lilongwe &bull; Malawi
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            Move Up Now.
          </div>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#D7DCFA",
            }}
          >
            Ride Electric.
          </div>
          <div
            style={{
              marginTop: "12px",
              fontSize: "26px",
              color: "#EAEDF8",
              maxWidth: "820px",
            }}
          >
            100% electric motorcycles, Kabaza management, and Vroom city rides in
            Lilongwe.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(162, 168, 214, 0.35)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A2A8D6",
          }}
        >
          <span>Taili 72V Electric &bull; MK4,500,000</span>
          <span>Vroom Rides &bull; MK1,000/km</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
