import { ImageResponse } from "next/og";

export const alt = "Finestra | Men's accessories, Bangladesh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The link preview for the home page (and any page without its own photo): the
 * brand yellow with the name and the line. Product pages carry their own
 * photograph instead. A designed card with the real wordmark can replace this
 * file when the logo artwork is ready.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#f8be14",
          color: "#111",
        }}
      >
        <div style={{ fontSize: 168, fontWeight: 800, letterSpacing: -4 }}>
          Finestra
        </div>
        <div style={{ fontSize: 44, marginTop: 8 }}>
          Men&apos;s accessories, Bangladesh
        </div>
        <div style={{ fontSize: 30, marginTop: 28, opacity: 0.75 }}>
          Rings, bracelets, pendants, and anime pieces
        </div>
      </div>
    ),
    size,
  );
}
