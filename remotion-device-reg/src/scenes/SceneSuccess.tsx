import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./PhoneFrame";

// Scene 3: Success — matches Figma node 71:3409 (Retail success)
// Green checkmark scales in → title → subtitle → continue button

export const SceneSuccess: React.FC<{ sceneStart: number }> = ({
  sceneStart,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - sceneStart;

  const circleScale = spring({
    frame: local,
    fps,
    config: { damping: 9, stiffness: 140, mass: 0.7 },
  });
  const checkDraw = interpolate(local, [14, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOp = interpolate(local, [24, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(local, [24, 38], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subOp = interpolate(local, [32, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const btnOp = interpolate(local, [44, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btnPress = interpolate(local, [70, 77, 84], [1, 0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsing ring
  const ringScale = interpolate(
    local % 40,
    [0, 40],
    [1, 1.4]
  );
  const ringOp = interpolate(local % 40, [0, 40], [0.5, 0]);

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
      <div
        style={{
          marginTop: 180,
          position: "relative",
          width: 140,
          height: 140,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Pulse */}
        <div
          style={{
            position: "absolute",
            width: 130,
            height: 130,
            borderRadius: 65,
            background: COLORS.success,
            opacity: ringOp,
            transform: `scale(${ringScale})`,
          }}
        />
        {/* Circle */}
        <div
          style={{
            width: 130,
            height: 130,
            borderRadius: 65,
            background: COLORS.success,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${circleScale})`,
            boxShadow: "0 20px 40px rgba(34,197,94,0.35)",
          }}
        >
          <svg width="68" height="68" viewBox="0 0 68 68" fill="none">
            <path
              d="M18 35l12 12 22-24"
              stroke="#fff"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="70"
              strokeDashoffset={70 - 70 * checkDraw}
            />
          </svg>
        </div>
      </div>

      <div
        style={{
          opacity: titleOp,
          transform: `translateY(${titleY}px)`,
          marginTop: 40,
          fontSize: 26,
          fontWeight: 700,
          color: COLORS.text,
        }}
      >
        Амжилттай
      </div>

      <div
        style={{
          opacity: subOp,
          marginTop: 14,
          fontSize: 14,
          color: COLORS.subtle,
          textAlign: "center",
          lineHeight: 1.5,
          padding: "0 12px",
        }}
      >
        Таны төхөөрөмж амжилттай бүртгэгдлээ.
        <br />
        Үргэлжлүүлэн нэвтрэнэ үү.
      </div>

      <div
        style={{
          marginTop: "auto",
          width: "100%",
          paddingBottom: 40,
          opacity: btnOp,
        }}
      >
        <div
          style={{
            height: 52,
            borderRadius: 12,
            background: COLORS.primary,
            color: "#fff",
            fontSize: 16,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${btnPress})`,
          }}
        >
          Үргэлжлүүлэх
        </div>
      </div>
    </div>
  );
};
