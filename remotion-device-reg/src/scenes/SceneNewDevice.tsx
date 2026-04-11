import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./PhoneFrame";

// Scene 1: New Device — Figma node 71:3272
// Exact tokens:
//  - Title:    Шинэ төхөөрөмж — Manrope Bold 20/1.6, #242424
//  - Subtitle: Manrope Medium 16/1.6, #75808A
//  - Checkbox pill: bg #E8F3FD, 50h, 16r, label Manrope SemiBold 16, #75808A
//  - Form input: bg #FFFFFF, 60h, 18r, label 12 Medium #75808A, value 16 SemiBold #242424
//  - Shield icon inside 107 circle

export const SceneNewDevice: React.FC = () => {
  const { fps } = useVideoConfig();
  // Frame is already rebased to scene-local by the parent <Sequence>.
  const local = useCurrentFrame();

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

  // Checkbox gets checked at frame 85
  const checked = local >= 85;
  const checkScale = spring({
    frame: Math.max(0, local - 85),
    fps,
    config: { damping: 9, stiffness: 200 },
  });

  return (
    <div
      style={{
        padding: "77px 20px 24px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Shield icon in 107 circle */}
      <div
        style={{
          width: 107,
          height: 107,
          borderRadius: 54,
          background: COLORS.primaryLight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${shieldScale})`,
        }}
      >
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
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
          fontSize: 20,
          fontWeight: 700,
          lineHeight: 1.6,
          color: COLORS.text,
        }}
      >
        Шинэ төхөөрөмж
      </div>

      <div
        style={{
          opacity: descOp,
          marginTop: 4,
          fontSize: 16,
          fontWeight: 500,
          lineHeight: 1.6,
          color: COLORS.subtle,
          textAlign: "center",
          width: 371,
        }}
      >
        Та уг төхөөрөмжөөс анх удаа нэвтэрч байгаа тул мэдээллээ баталгаажуулан
        нэвтэрнэ үү.
      </div>

      {/* Bottom stack: checkbox pill + 3 inputs */}
      <div
        style={{
          marginTop: "auto",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          padding: "0 0 42px",
        }}
      >
        {/* Checkbox pill */}
        <div
          style={{
            background: COLORS.primaryLight,
            height: 50,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            opacity: interpolate(local, [45, 60], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              border: `2px solid ${checked ? COLORS.primary : "#B6C2D0"}`,
              background: checked ? COLORS.primary : "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
          <span
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: COLORS.subtle,
            }}
          >
            Төхөөрөмж хадгалах
          </span>
        </div>

        {/* Form rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <FormRow
            icon={<EnvelopeIcon />}
            label="Мессеж"
            value="808* ***2"
            appearFrame={50}
            local={local}
          />
          <FormRow
            icon={<AtIcon />}
            label="И-мэйл"
            value="ar******@g***.com"
            appearFrame={58}
            local={local}
          />
          <FormRow
            icon={<LockIcon />}
            label="2FA баталгаажуулалт"
            value="HID Authenticator"
            appearFrame={66}
            local={local}
          />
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
        height: 60,
        padding: "10px 16px",
        borderRadius: 18,
        background: COLORS.inputBg,
        opacity: op,
        transform: `translateY(${y}px)`,
        boxShadow: "0 1px 2px rgba(36,36,36,0.03)",
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          minWidth: 0,
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 500,
            lineHeight: 1.4,
            color: COLORS.subtle,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontSize: 16,
            fontWeight: 600,
            lineHeight: "20px",
            color: COLORS.text,
          }}
        >
          {value}
        </span>
      </div>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        style={{ transform: "rotate(-90deg)" }}
      >
        <path
          d="M12 15l-5-5 1.4-1.4L12 12.2 15.6 8.6 17 10z"
          fill="#242424"
        />
      </svg>
    </div>
  );
};

const EnvelopeIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
      stroke="#242424"
      strokeWidth="1.7"
    />
    <path
      d="M4 7l8 6 8-6"
      stroke="#242424"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AtIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="4" stroke="#242424" strokeWidth="1.7" />
    <path
      d="M16 8v5a2.5 2.5 0 005 0v-1a9 9 0 10-3.5 7.1"
      stroke="#242424"
      strokeWidth="1.7"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

const LockIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect
      x="4.5"
      y="10.5"
      width="15"
      height="10"
      rx="1.8"
      stroke="#242424"
      strokeWidth="1.7"
    />
    <path
      d="M7.5 10.5V7.5a4.5 4.5 0 019 0v3"
      stroke="#242424"
      strokeWidth="1.7"
      fill="none"
    />
    <circle cx="12" cy="15.3" r="1.2" fill="#242424" />
  </svg>
);
