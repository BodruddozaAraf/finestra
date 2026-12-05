import { ImageResponse } from "next/og";
import { GELLATIO_OG_BASE64 } from "@/lib/og-font";

export const alt = "Finestra";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The link preview for the home page (and any page without its own photo): the
 * brand yellow with the name in Gellatio, centred. Product pages carry their
 * own photograph instead. The font file holds only the letters of "Finestra",
 * since satori cannot read the site's woff2.
 */
export default function OpengraphImage() {
  const gellatio = Uint8Array.from(atob(GELLATIO_OG_BASE64), (c) =>
    c.charCodeAt(0),
  ).buffer;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f8be14",
          color: "#111111",
          fontFamily: "Gellatio",
          fontSize: 190,
          paddingTop: 70,
        }}
      >
        Finestra
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Gellatio", data: gellatio, style: "normal", weight: 400 }],
    },
  );
}
