import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./PhoneFrame";

// Scene 4: Face ID prompt — Figma node 71:3450
// Exact tokens:
//  - Face ID container: 136×136 white bg, 32r, icon 81×81 #0054A6
//  - Title:    "Та Face ID ашиглах уу?" — Manrope Bold 16/1.6, #242424
//  - Subtitle: "Face ID ашиглан илүү хурдан нэвтрээрэй" — Medium 14/1.6, #75808A
//  - Primary:  "Зөвшөөрөх" — #0054A6 bg, 50h, 16r, white 16 SemiBold
//  - Tertiary: "Татгалзах" — no bg, text #242424 16 SemiBold

export const SceneFaceId: React.FC = () => {
  const { fps } = useVideoConfig();
  // Frame is already rebased to scene-local by the parent <Sequence>.
  const local = useCurrentFrame();

  const iconScale = spring({
    frame: local,
    fps,
    config: { damping: 10, stiffness: 150, mass: 0.7 },
  });

  const titleOp = interpolate(local, [18, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(local, [18, 34], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subOp = interpolate(local, [28, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const btn1Op = interpolate(local, [38, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btn1Y = interpolate(local, [38, 54], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btn2Op = interpolate(local, [46, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btn2Y = interpolate(local, [46, 62], [12, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 20px",
      }}
    >
      {/* Face ID container (136, white bg, 32r) */}
      <div
        style={{
          marginTop: 246,
          width: 136,
          height: 136,
          borderRadius: 32,
          background: COLORS.bgWhite,
          boxShadow: "0 10px 30px rgba(36,36,36,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${iconScale})`,
        }}
      >
        <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
          {/* Rounded square corners */}
          <path
            d="M10 28V18a8 8 0 018-8h10"
            stroke={COLORS.primary}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M60 10h10a8 8 0 018 8v10"
            stroke={COLORS.primary}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M78 60v10a8 8 0 01-8 8H60"
            stroke={COLORS.primary}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M28 78H18a8 8 0 01-8-8V60"
            stroke={COLORS.primary}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Eyes */}
          <circle cx="32" cy="38" r="2.5" fill={COLORS.primary} />
          <circle cx="56" cy="38" r="2.5" fill={COLORS.primary} />
          {/* Nose */}
          <path
            d="M44 36v14"
            stroke={COLORS.primary}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Smile */}
          <path
            d="M32 56c4 5 8 6 12 6s8-1 12-6"
            stroke={COLORS.primary}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      <div
        style={{
          opacity: titleOp,
          transform: `translateY(${titleY}px)`,
          marginTop: 36,
          fontSize: 16,
          fontWeight: 700,
          lineHeight: 1.6,
          color: COLORS.text,
        }}
      >
        Та Face ID ашиглах уу?
      </div>

      <div
        style={{
          opacity: subOp,
          marginTop: 4,
          fontSize: 14,
          fontWeight: 500,
          lineHeight: 1.6,
          color: COLORS.subtle,
          textAlign: "center",
        }}
      >
        Face ID ашиглан илүү хурдан нэвтрээрэй
      </div>

      <div
        style={{
          marginTop: "auto",
          width: "100%",
          paddingBottom: 42,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            opacity: btn1Op,
            transform: `translateY(${btn1Y}px)`,
            height: 50,
            borderRadius: 16,
            background: COLORS.primary,
            color: "#fff",
            fontSize: 16,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Зөвшөөрөх
        </div>
        <div
          style={{
            opacity: btn2Op,
            transform: `translateY(${btn2Y}px)`,
            height: 50,
            borderRadius: 16,
            background: "transparent",
            color: COLORS.text,
            fontSize: 16,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Татгалзах
        </div>
      </div>
    </div>
  );
};
