import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./PhoneFrame";

// Scene 2: OTP verify — Figma node 71:3147
// Exact tokens:
//  - Header: "Баталгаажуулах" — Manrope Bold 16/1.4, #242424
//  - Prompt: 20px Bold — "Таны +976-8088**** дугаарт илгээсэн ОТР кодыг оруулна уу"
//  - OTP box: 56×56, 16r, border 1.5 #0054A6, digit 22 Bold #242424
//  - Timer:   18 SemiBold #75808A "00:56"
//  - Verify button (disabled): #E1E1E1 bg, text #75808A
//  - Keyboard bg: #E6E9ED

const OTP_CODE = ["5", "6", "7", "8"];

export const SceneOtp: React.FC = () => {
  const { fps } = useVideoConfig();
  // Frame is already rebased to scene-local by the parent <Sequence>.
  const local = useCurrentFrame();

  const headerOp = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const promptOp = interpolate(local, [8, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const digitAppearFrames = [28, 36, 44, 52];

  const timerSeconds = Math.max(0, Math.round(56 - (local - 10) / fps));
  const timerStr = `00:${timerSeconds.toString().padStart(2, "0")}`;

  const verifyActive = interpolate(local, [60, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const verifyPress = interpolate(local, [86, 93, 100], [1, 0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Disabled → active bg blend
  const btnBg = verifyActive > 0.5 ? COLORS.primary : COLORS.keyDisabled;
  const btnTxt = verifyActive > 0.5 ? "#FFFFFF" : COLORS.subtle;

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
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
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
            fontSize: 16,
            fontWeight: 700,
            lineHeight: 1.4,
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
          padding: "41px 20px 0",
          fontSize: 20,
          fontWeight: 600,
          color: COLORS.text,
          textAlign: "center",
          lineHeight: 1.6,
          opacity: promptOp,
        }}
      >
        <span style={{ color: COLORS.text }}>Таны</span>
        <span style={{ color: COLORS.subtle }}> +976-8088**** </span>
        <span style={{ color: COLORS.text }}>
          дугаарт илгээсэн ОТР кодыг оруулна уу
        </span>
      </div>

      {/* OTP boxes */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          marginTop: 37,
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
          return (
            <div
              key={i}
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                border: `1.5px solid ${COLORS.primary}`,
                background: COLORS.bgWhite,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: -0.33,
                color: COLORS.text,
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
          marginTop: 37,
          fontSize: 18,
          fontWeight: 600,
          lineHeight: 1.6,
          color: COLORS.subtle,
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
          marginBottom: 8,
        }}
      >
        <div
          style={{
            height: 48,
            borderRadius: 16,
            background: btnBg,
            color: btnTxt,
            fontSize: 16,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${verifyPress})`,
            transition: "background 0.15s",
          }}
        >
          Баталгаажуулах
        </div>
      </div>

      {/* Mock iOS keyboard */}
      <div
        style={{
          background: "#D4D7DC",
          padding: "5px 6px 10px",
          opacity: headerOp,
        }}
      >
        {/* Suggestion bar */}
        <div
          style={{
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            color: "#1a1a1a",
          }}
        >
          <span style={{ fontSize: 12, opacity: 0.7 }}>From Messages</span>
          <span style={{ fontSize: 14, fontWeight: 500 }}>5678</span>
        </div>
        {/* Key grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 6,
            paddingTop: 6,
          }}
        >
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"].map(
            (k, i) => (
              <div
                key={i}
                style={{
                  height: 42,
                  borderRadius: 8,
                  background: k === "" ? "transparent" : "#FFFFFF",
                  boxShadow:
                    k === "" ? "none" : "0 1px 0 rgba(0,0,0,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  fontWeight: 400,
                  color: "#000",
                  fontFamily: "-apple-system, system-ui, sans-serif",
                }}
              >
                {k}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
