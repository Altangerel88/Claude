import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./PhoneFrame";

// Scene 3: Success — Figma node 71:3409
// Exact tokens:
//  - Success icon: 128×128 circle bg #F4FBF6, inner check 86×86 #28A745
//  - Title:    "Амжилттай" — Manrope Bold 16/1.6, #242424
//  - Subtitle: "Таны төхөөрөмж амжилттай баталгаажлаа" — Medium 16/1.6, #75808A
//  - Button:   "Үргэлжлүүлэх" — #0054A6 bg, 50h, 16r, white 16 SemiBold

export const SceneSuccess: React.FC = () => {
  const { fps } = useVideoConfig();
  // Frame is already rebased to scene-local by the parent <Sequence>.
  const local = useCurrentFrame();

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

  // Subtle pulse behind the circle
  const ringScale = interpolate(local % 40, [0, 40], [1, 1.35]);
  const ringOp = interpolate(local % 40, [0, 40], [0.4, 0]);

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 20px",
        background: COLORS.bgWhite,
      }}
    >
      <div
        style={{
          marginTop: 245,
          position: "relative",
          width: 128,
          height: 128,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Pulse behind */}
        <div
          style={{
            position: "absolute",
            width: 128,
            height: 128,
            borderRadius: 64,
            background: COLORS.success,
            opacity: ringOp,
            transform: `scale(${ringScale})`,
          }}
        />
        {/* Accent bg circle (128, #F4FBF6) */}
        <div
          style={{
            width: 128,
            height: 128,
            borderRadius: 60,
            background: COLORS.successBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${circleScale})`,
          }}
        >
          {/* Inner solid green circle with check */}
          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: 43,
              background: COLORS.success,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 24px rgba(40,167,69,0.35)",
            }}
          >
            <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
              <path
                d="M12 24l8 8 15-16"
                stroke="#fff"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="48"
                strokeDashoffset={48 - 48 * checkDraw}
              />
            </svg>
          </div>
        </div>
      </div>

      <div
        style={{
          opacity: titleOp,
          transform: `translateY(${titleY}px)`,
          marginTop: 24,
          fontSize: 20,
          fontWeight: 700,
          lineHeight: 1.6,
          color: COLORS.text,
        }}
      >
        Амжилттай
      </div>

      <div
        style={{
          opacity: subOp,
          marginTop: 0,
          fontSize: 16,
          fontWeight: 500,
          lineHeight: 1.6,
          color: COLORS.subtle,
          textAlign: "center",
          width: 297,
        }}
      >
        Таны төхөөрөмж амжилттай баталгаажлаа
      </div>

      <div
        style={{
          marginTop: "auto",
          width: "100%",
          paddingBottom: 42,
          opacity: btnOp,
        }}
      >
        <div
          style={{
            height: 50,
            borderRadius: 16,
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
