import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./PhoneFrame";

// Scene 4: Face ID prompt — matches Figma node 71:3450
// Face ID icon scales in, title + subtitle, two action buttons

export const SceneFaceId: React.FC<{ sceneStart: number }> = ({
  sceneStart,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - sceneStart;

  const iconScale = spring({
    frame: local,
    fps,
    config: { damping: 10, stiffness: 150, mass: 0.7 },
  });
  const iconRotate = interpolate(local, [0, 30], [-8, 0], {
    extrapolateRight: "clamp",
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
        padding: "0 24px",
      }}
    >
      {/* Face ID icon */}
      <div
        style={{
          marginTop: 200,
          width: 140,
          height: 140,
          transform: `scale(${iconScale}) rotate(${iconRotate}deg)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="128" height="128" viewBox="0 0 128 128" fill="none">
          {/* Rounded square frame corners */}
          <path
            d="M14 40V24a10 10 0 0110-10h16"
            stroke={COLORS.primary}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M88 14h16a10 10 0 0110 10v16"
            stroke={COLORS.primary}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M114 88v16a10 10 0 01-10 10H88"
            stroke={COLORS.primary}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M40 114H24a10 10 0 01-10-10V88"
            stroke={COLORS.primary}
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Eyes */}
          <circle cx="46" cy="56" r="3" fill={COLORS.primary} />
          <circle cx="82" cy="56" r="3" fill={COLORS.primary} />
          {/* Nose */}
          <path
            d="M64 54v18"
            stroke={COLORS.primary}
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Smile */}
          <path
            d="M48 82c5 6 11 8 16 8s11-2 16-8"
            stroke={COLORS.primary}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      <div
        style={{
          opacity: titleOp,
          transform: `translateY(${titleY}px)`,
          marginTop: 34,
          fontSize: 24,
          fontWeight: 700,
          color: COLORS.text,
        }}
      >
        Та Face ID ашиглах уу?
      </div>

      <div
        style={{
          opacity: subOp,
          marginTop: 12,
          fontSize: 14,
          color: COLORS.subtle,
          textAlign: "center",
          lineHeight: 1.5,
        }}
      >
        Face ID ашиглан илүү хурдан нэвтрээрэй
      </div>

      <div
        style={{
          marginTop: "auto",
          width: "100%",
          paddingBottom: 24,
        }}
      >
        <div
          style={{
            opacity: btn1Op,
            transform: `translateY(${btn1Y}px)`,
            height: 50,
            borderRadius: 12,
            background: COLORS.primary,
            color: "#fff",
            fontSize: 16,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 10,
          }}
        >
          Зөвшөөрөх
        </div>
        <div
          style={{
            opacity: btn2Op,
            transform: `translateY(${btn2Y}px)`,
            height: 50,
            borderRadius: 12,
            background: "#fff",
            color: COLORS.primary,
            border: `1.5px solid ${COLORS.primary}`,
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
