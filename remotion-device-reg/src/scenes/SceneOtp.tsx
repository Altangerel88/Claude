import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./PhoneFrame";

// Scene 2: OTP verify — matches Figma nodes 71:3147 / 71:3210
// Header → prompt text → OTP digits appear one by one → timer → verify button activates

const OTP_CODE = ["5", "6", "7", "8"];

export const SceneOtp: React.FC<{ sceneStart: number }> = ({ sceneStart }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - sceneStart;

  const headerOp = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const promptOp = interpolate(local, [8, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Each digit appears at frame 28, 36, 44, 52
  const digitAppearFrames = [28, 36, 44, 52];

  const timerSeconds = Math.max(
    0,
    Math.round(56 - (local - 10) / fps)
  );
  const timerStr = `00:${timerSeconds.toString().padStart(2, "0")}`;

  const verifyActive = interpolate(local, [60, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const verifyPress = interpolate(local, [86, 93, 100], [1, 0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Nav header */}
      <div
        style={{
          height: 64,
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          opacity: headerOp,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 6l-6 6 6 6"
              stroke={COLORS.text}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div
          style={{
            flex: 1,
            textAlign: "center",
            fontSize: 17,
            fontWeight: 600,
            color: COLORS.text,
            marginRight: 40,
          }}
        >
          Баталгаажуулах
        </div>
      </div>

      {/* Prompt */}
      <div
        style={{
          padding: "24px 30px 0",
          fontSize: 15,
          color: COLORS.text,
          textAlign: "center",
          lineHeight: 1.5,
          opacity: promptOp,
        }}
      >
        Таны <span style={{ fontWeight: 600 }}>+976-8088****</span> дугаарт
        <br />
        илгээсэн ОТР кодыг оруулна уу
      </div>

      {/* OTP boxes */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 12,
          marginTop: 36,
        }}
      >
        {OTP_CODE.map((digit, i) => {
          const appear = digitAppearFrames[i];
          const digitScale = spring({
            frame: Math.max(0, local - appear),
            fps,
            config: { damping: 10, stiffness: 220 },
          });
          const showDigit = local >= appear;
          const borderActive = showDigit;
          return (
            <div
              key={i}
              style={{
                width: 52,
                height: 60,
                borderRadius: 10,
                border: `2px solid ${
                  borderActive ? COLORS.primary : COLORS.border
                }`,
                background: borderActive ? COLORS.primaryLight : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.primary,
                transition: "all 0.2s",
              }}
            >
              {showDigit && (
                <span style={{ transform: `scale(${digitScale})` }}>
                  {digit}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Timer */}
      <div
        style={{
          textAlign: "center",
          marginTop: 28,
          fontSize: 20,
          fontWeight: 600,
          color: COLORS.primary,
          opacity: promptOp,
        }}
      >
        {timerStr}
      </div>

      {/* Verify button */}
      <div
        style={{
          padding: "0 20px",
          marginTop: "auto",
          marginBottom: 24,
        }}
      >
        <div
          style={{
            height: 52,
            borderRadius: 12,
            background: `rgb(${interpolate(
              verifyActive,
              [0, 1],
              [230, 31]
            )}, ${interpolate(verifyActive, [0, 1], [234, 73])}, ${interpolate(
              verifyActive,
              [0, 1],
              [242, 161]
            )})`,
            color: verifyActive > 0.5 ? "#fff" : COLORS.subtle,
            fontSize: 16,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${verifyPress})`,
          }}
        >
          Баталгаажуулах
        </div>
      </div>

      {/* Mock keyboard */}
      <div
        style={{
          background: "#D1D5DB",
          padding: "10px 6px 12px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 6,
          opacity: headerOp,
        }}
      >
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map(
          (k, i) => (
            <div
              key={i}
              style={{
                height: 40,
                borderRadius: 6,
                background: k === "" ? "transparent" : "#fff",
                boxShadow: k === "" ? "none" : "0 1px 0 rgba(0,0,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 500,
                color: COLORS.text,
              }}
            >
              {k}
            </div>
          )
        )}
      </div>
    </div>
  );
};
