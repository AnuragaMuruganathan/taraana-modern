import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Taraana Academy of Kathak — Kathak, Hindustani Vocal and Yoga in Chennai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated share card, so social previews stay on-brand without an asset. */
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
          background: "#141312",
          padding: "70px 78px",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              color: "#F4F2ED",
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: -1,
              display: "flex",
            }}
          >
            TARAANA
          </div>
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: 13,
              background: "#BE4E27",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#F4F2ED",
              fontSize: 116,
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: -4,
              textTransform: "uppercase",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Where tradition</span>
            <span style={{ color: "#BE4E27" }}>finds movement.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#E0913A",
            fontSize: 21,
            letterSpacing: 4,
            textTransform: "uppercase",
            borderTop: "1px solid rgba(244,242,237,0.22)",
            paddingTop: 24,
          }}
        >
          <span>Kathak · Hindustani Vocal · Yoga</span>
          <span>Chennai · Est. 2015</span>
        </div>
      </div>
    ),
    size,
  );
}
