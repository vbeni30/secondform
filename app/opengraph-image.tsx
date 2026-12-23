import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { BRAND_NAME } from "@/lib/brand";

export const alt = `${BRAND_NAME} — thoughtful website redesigns for your next chapter`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const assets = join(process.cwd(), "public", "assets");
  const [dmSansRegular, dmSansBold, instrumentSerif, courtyard] =
    await Promise.all([
      readFile(join(assets, "dm-sans-regular.ttf")),
      readFile(join(assets, "dm-sans-bold.ttf")),
      readFile(join(assets, "instrument-serif-italic.ttf")),
      readFile(join(assets, "courtyard.jpg")),
    ]);

  const courtyardSrc = `data:image/jpeg;base64,${courtyard.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f4f2eb",
          color: "#242923",
          fontFamily: "DM Sans",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(#d5d6cb 1px, transparent 1px), linear-gradient(90deg, #d5d6cb 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            opacity: 0.35,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -80,
            top: -120,
            width: 420,
            height: 420,
            borderRadius: "50%",
            border: "1px solid #d5d6cb",
            opacity: 0.6,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "56px 64px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                position: "relative",
                width: 36,
                height: 34,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 24,
                  height: 24,
                  border: "3px solid #c34224",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 10,
                  top: 10,
                  width: 24,
                  height: 24,
                  background: "#c34224",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 34,
                fontWeight: 600,
                letterSpacing: "-0.04em",
              }}
            >
              <span>{BRAND_NAME}</span>
              <span style={{ color: "#c34224" }}>.</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: "#6b7066",
              }}
            >
              STRATEGY · DESIGN · DEVELOPMENT
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                margin: 0,
                fontSize: 64,
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.05em",
                maxWidth: 620,
              }}
            >
              <span>Websites built</span>
              <span>
                to{" "}
                <span style={{ fontFamily: "Instrument Serif" }}>earn</span>{" "}
                trust.
              </span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: 22,
                lineHeight: 1.55,
                color: "#6b7066",
                maxWidth: 540,
              }}
            >
              A better next chapter for your website — thoughtful redesigns for
              businesses ready to grow.
            </p>
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 12,
              letterSpacing: "0.12em",
              fontWeight: 600,
              color: "#394a3a",
            }}
          >
            ILLUSTRATIVE REDESIGN · WORKING STUDIO NAME
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 440,
            padding: "48px 48px 48px 0",
            position: "relative",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              background: "#fffdf7",
              border: "1px solid #d5d6cb",
              boxShadow: "0 28px 80px rgba(36, 41, 35, 0.12)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderBottom: "1px solid #d5d6cb",
                fontSize: 11,
                color: "#6b7066",
              }}
            >
              <div style={{ display: "flex", gap: 6 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#d5d6cb",
                  }}
                />
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#d5d6cb",
                  }}
                />
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#d5d6cb",
                  }}
                />
              </div>
              <span>lindenandco.example</span>
              <span style={{ color: "#c34224" }}>↗</span>
            </div>
            <div
              style={{
                display: "flex",
                position: "relative",
                height: 280,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={courtyardSrc}
                alt=""
                width={800}
                height={280}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  position: "absolute",
                  left: 20,
                  bottom: 20,
                  padding: "14px 16px",
                  background: "rgba(244, 242, 235, 0.92)",
                  border: "1px solid #d5d6cb",
                  maxWidth: 220,
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: 9,
                    letterSpacing: "0.12em",
                    fontWeight: 600,
                    color: "#6b7066",
                  }}
                >
                  INTERIORS, WITH INTENTION.
                </p>
                <div
                  style={{
                    display: "flex",
                    marginTop: 6,
                    fontSize: 20,
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                  }}
                >
                  <span>Space for </span>
                  <span style={{ fontFamily: "Instrument Serif" }}>
                    living well.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "DM Sans",
          data: dmSansRegular,
          weight: 400,
          style: "normal",
        },
        {
          name: "DM Sans",
          data: dmSansBold,
          weight: 600,
          style: "normal",
        },
        {
          name: "Instrument Serif",
          data: instrumentSerif,
          weight: 400,
          style: "italic",
        },
      ],
    },
  );
}
