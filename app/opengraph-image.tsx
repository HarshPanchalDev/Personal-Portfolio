import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Harsh Panchal, Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/profile/portrait.jpg"));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#0b0d12",
          color: "#f5f7fa",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(0,229,255,0.16), transparent 55%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 56px 56px, 56px 56px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 24, color: "#00e5ff", letterSpacing: 4, textTransform: "uppercase" }}>
            Portfolio
          </div>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -3, marginTop: 18, lineHeight: 1 }}>
            Harsh Panchal
          </div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 22, color: "#9ba4b4" }}>Full Stack Developer · MERN</div>
          <div style={{ display: "flex", fontSize: 26, marginTop: 40, color: "#7d8697" }}>React · Node.js · Express · MongoDB</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", paddingRight: 72 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portraitSrc}
            alt=""
            width={380}
            height={460}
            style={{ objectFit: "cover", objectPosition: "50% 20%", borderRadius: 36, border: "2px solid rgba(255,255,255,0.14)" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
