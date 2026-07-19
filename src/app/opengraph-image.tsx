import { ImageResponse } from "next/og";

export const alt = "Neo-brutal portfolio Raka Nandhi Rizaldi";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f7f7f4",
          color: "#050505",
          border: "12px solid #050505",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.08,
            backgroundImage:
              "linear-gradient(45deg, #050505 25%, transparent 25%), linear-gradient(-45deg, #050505 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #050505 75%), linear-gradient(-45deg, transparent 75%, #050505 75%)",
            backgroundSize: "56px 56px",
            backgroundPosition: "0 0, 0 28px, 28px -28px, -28px 0px",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
            padding: "78px",
            width: "72%",
          }}
        >
          <div
            style={{
              display: "flex",
              border: "6px solid #050505",
              boxShadow: "10px 10px 0 #050505",
              background: "#e7fa00",
              padding: "12px 22px",
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 1,
            }}
          >
            KEDIRI / INDONESIA
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 104,
              fontWeight: 900,
              lineHeight: 0.88,
              letterSpacing: -4,
            }}
          >
            <span>RAKA NANDHI</span>
            <span>RIZALDI</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 800,
              color: "#333",
            }}
          >
            Software Engineer · UI/UX · Photo · Video
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: 70,
            top: 80,
            width: 250,
            height: 250,
            border: "10px solid #050505",
            background: "#00d4ff",
            boxShadow: "16px 16px 0 #ff2d78",
            transform: "rotate(7deg)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 110,
            bottom: 80,
            border: "6px solid #050505",
            background: "#ff2d78",
            color: "white",
            padding: "20px 26px",
            fontSize: 34,
            fontWeight: 900,
            boxShadow: "10px 10px 0 #050505",
          }}
        >
          NEO-BRUTAL PORTFOLIO
        </div>
      </div>
    ),
    size
  );
}
