import React from "react";

export const PHONE_W = 400;
export const PHONE_H = 860;
export const PHONE_INNER_TOP = 44;

export const COLORS = {
  primary: "#1F49A1",
  primaryDark: "#163876",
  primaryLight: "#EAF0FB",
  bg: "#FFFFFF",
  text: "#0F1B2D",
  subtle: "#6B7280",
  border: "#E5E7EB",
  inputBg: "#F8F9FB",
  success: "#22C55E",
  successBg: "#DCFCE7",
  keyBg: "#D1D5DB",
  keyBgLight: "#F3F4F6",
  shadow: "rgba(0,0,0,0.08)",
};

export const PhoneFrame: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div
      style={{
        width: PHONE_W,
        height: PHONE_H,
        borderRadius: 52,
        background: COLORS.bg,
        boxShadow:
          "0 60px 120px rgba(0,0,0,0.55), 0 0 0 12px #1a1f2e, 0 0 0 14px #2a3142",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Notch */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 180,
          height: 28,
          background: "#1a1f2e",
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          zIndex: 20,
        }}
      />

      {/* Status bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: PHONE_INNER_TOP,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 28px",
          fontSize: 14,
          fontWeight: 600,
          color: COLORS.text,
          zIndex: 15,
        }}
      >
        <span>9:41</span>
        <div style={{ width: 180 }} />
        <span
          style={{
            display: "flex",
            gap: 6,
            alignItems: "center",
          }}
        >
          {/* signal */}
          <svg width="16" height="10" viewBox="0 0 16 10">
            <rect x="0" y="6" width="3" height="4" fill={COLORS.text} />
            <rect x="4" y="4" width="3" height="6" fill={COLORS.text} />
            <rect x="8" y="2" width="3" height="8" fill={COLORS.text} />
            <rect x="12" y="0" width="3" height="10" fill={COLORS.text} />
          </svg>
          {/* wifi */}
          <svg width="14" height="10" viewBox="0 0 14 10">
            <path
              d="M7 9.5a1 1 0 100-2 1 1 0 000 2zM2.3 5.3a7 7 0 019.4 0M0.5 3.3a10 10 0 0113 0"
              stroke={COLORS.text}
              strokeWidth="1.4"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          {/* battery */}
          <svg width="26" height="11" viewBox="0 0 26 11">
            <rect
              x="0.5"
              y="0.5"
              width="22"
              height="10"
              rx="2"
              stroke={COLORS.text}
              strokeWidth="1"
              fill="none"
            />
            <rect x="2" y="2" width="18" height="7" rx="1" fill={COLORS.text} />
            <rect x="23" y="3.5" width="2" height="4" fill={COLORS.text} />
          </svg>
        </span>
      </div>

      {/* Inner content */}
      <div
        style={{
          position: "absolute",
          top: PHONE_INNER_TOP,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: "hidden",
        }}
      >
        {children}
      </div>

      {/* Home indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 120,
          height: 4,
          borderRadius: 2,
          background: "#0F1B2D",
          zIndex: 25,
        }}
      />
    </div>
  );
};
