import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./PhoneFrame";

// Scene 1: New Device — matches Figma nodes 71:3272 / 71:3340
// Shield icon → title → description → form fields → checkbox & button activate

export const SceneNewDevice: React.FC<{ sceneStart: number }> = ({
  sceneStart,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - sceneStart;

  const shieldScale = spring({
    frame: local,
    fps,
    config: { damping: 11, stiffness: 140, mass: 0.6 },
  });
  const shieldCheckDraw = interpolate(local, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOp = interpolate(local, [18, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(local, [18, 34], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const descOp = interpolate(local, [28, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Checkbox activates at frame 85, button turns blue at 95
  const checked = local >= 85;
  const checkScale = spring({
    frame: Math.max(0, local - 85),
    fps,
    config: { damping: 9, stiffness: 200 },
  });
  const buttonActive = interpolate(local, [95, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const buttonPress = interpolate(local, [118, 125, 132], [1, 0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        padding: "40px 24px 24px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Shield icon */}
      <div
        style={{
          width: 104,
          height: 104,
          borderRadius: 52,
          background: COLORS.primaryLight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${shieldScale})`,
          marginTop: 30,
        }}
      >
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3z"
            fill={COLORS.primary}
          />
          <path
            d="M8 12l3 3 5-5"
            stroke="#fff"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="12"
            strokeDashoffset={12 - 12 * shieldCheckDraw}
          />
        </svg>
      </div>

      <div
        style={{
          opacity: titleOp,
          transform: `translateY(${titleY}px)`,
          marginTop: 32,
          fontSize: 24,
          fontWeight: 700,
          color: COLORS.text,
        }}
      >
        Шинэ төхөөрөмж
      </div>

      <div
        style={{
          opacity: descOp,
          marginTop: 14,
          fontSize: 14,
          color: COLORS.subtle,
          textAlign: "center",
          lineHeight: 1.5,
          padding: "0 8px",
        }}
      >
        Та уг төхөөрөмжөөс анх удаа нэвтэрч
        <br />
        байгаа тул мэдээллээ баталгаажуулан
        <br />
        нэвтэрнэ үү.
      </div>

      {/* Bottom section: checkbox + form + button */}
      <div
        style={{
          marginTop: "auto",
          width: "100%",
          paddingBottom: 24,
        }}
      >
        {/* Checkbox row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            marginBottom: 16,
            opacity: interpolate(local, [45, 60], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 5,
              border: `2px solid ${checked ? COLORS.primary : COLORS.border}`,
              background: checked ? COLORS.primary : "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
            }}
          >
            {checked && (
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                style={{ transform: `scale(${checkScale})` }}
              >
                <path
                  d="M3 7.5l2.5 2.5L11 4.5"
                  stroke="#fff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <span style={{ fontSize: 14, color: COLORS.text }}>
            Төхөөрөмж хадгалах
          </span>
        </div>

        {/* Form fields */}
        <FormRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 4h16v12H5.5L4 18V4z"
                stroke={COLORS.primary}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M6 8l6 4 6-4"
                stroke={COLORS.primary}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          }
          label="Утас"
          value="808* ***2"
          appearFrame={50}
          local={local}
        />
        <FormRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke={COLORS.primary}
                strokeWidth="2"
              />
              <path
                d="M12 8v5l3 2"
                stroke={COLORS.primary}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          }
          label="И-мэйл"
          value="ar******@g***.com"
          appearFrame={58}
          local={local}
        />
        <FormRow
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect
                x="5"
                y="11"
                width="14"
                height="9"
                rx="1.5"
                stroke={COLORS.primary}
                strokeWidth="2"
              />
              <path
                d="M8 11V7a4 4 0 018 0v4"
                stroke={COLORS.primary}
                strokeWidth="2"
              />
            </svg>
          }
          label="Authenticator"
          value="HID Authenticator"
          appearFrame={66}
          local={local}
        />

        {/* Primary button */}
        <div
          style={{
            marginTop: 14,
            height: 50,
            borderRadius: 12,
            background: `rgb(${interpolate(
              buttonActive,
              [0, 1],
              [230, 31]
            )}, ${interpolate(buttonActive, [0, 1], [234, 73])}, ${interpolate(
              buttonActive,
              [0, 1],
              [242, 161]
            )})`,
            color: interpolate(buttonActive, [0, 1], [0, 1]) > 0.5
              ? "#fff"
              : COLORS.subtle,
            fontSize: 16,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${buttonPress})`,
            opacity: interpolate(local, [50, 65], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Баталгаажуулах
        </div>
      </div>
    </div>
  );
};

const FormRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  appearFrame: number;
  local: number;
}> = ({ icon, label, value, appearFrame, local }) => {
  const op = interpolate(local, [appearFrame, appearFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(local, [appearFrame, appearFrame + 14], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 14px",
        borderRadius: 12,
        background: COLORS.inputBg,
        border: `1px solid ${COLORS.border}`,
        marginBottom: 8,
        opacity: op,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 8,
          background: COLORS.primaryLight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 11, color: COLORS.subtle }}>{label}</span>
        <span style={{ fontSize: 13, color: COLORS.text, fontWeight: 500 }}>
          {value}
        </span>
      </div>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M9 6l6 6-6 6"
          stroke={COLORS.subtle}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
