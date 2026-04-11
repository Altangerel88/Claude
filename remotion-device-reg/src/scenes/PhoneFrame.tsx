import React from "react";

export const PHONE_W = 425;
export const PHONE_H = 912;
export const PHONE_INNER_TOP = 44;

// Exact tokens from Figma (node 71:2504 children)
// - Manrope font family
// - Main/Primary Blue/Primary: #0054A6
// - Text Primary:   #242424
// - Text Secondary: #75808A
// - Phone surface:  #F7F7F7
// - Success Primary: #28A745
// - Success Accent:  #F4FBF6
export const COLORS = {
  primary: "#0054A6",
  primaryDark: "#00407F",
  primaryLight: "#E8F3FD", // checkbox pill bg
  bg: "#F7F7F7",
  bgWhite: "#FFFFFF",
  text: "#242424",
  subtle: "#75808A",
  border: "#E1E1E1",
  inputBg: "#FFFFFF",
  success: "#28A745",
  successBg: "#F4FBF6",
  keyDisabled: "#E1E1E1",
};

export const PhoneFrame: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div
      style={{
        width: PHONE_W,
        height: PHONE_H,
        borderRadius: 40,
        background: COLORS.bg,
        boxShadow:
          "0 40px 90px rgba(20,30,60,0.18), 0 0 0 10px #111418, 0 0 0 12px #2a3142",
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
          width: 219,
          height: 30,
          background: "#111418",
          borderBottomLeftRadius: 22,
          borderBottomRightRadius: 22,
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
          padding: "0 21px",
          color: COLORS.text,
          zIndex: 15,
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: -0.24,
            width: 54,
            textAlign: "center",
          }}
        >
          9:41
        </span>
        <div style={{ width: 219 }} />
        <span
          style={{
            display: "flex",
            gap: 6,
            alignItems: "center",
            marginRight: 3,
          }}
        >
          {/* cellular */}
          <svg width="17" height="11" viewBox="0 0 17 11">
            <rect x="0" y="7" width="3" height="4" rx="0.5" fill={COLORS.text} />
            <rect x="4.5" y="5" width="3" height="6" rx="0.5" fill={COLORS.text} />
            <rect x="9" y="2.5" width="3" height="8.5" rx="0.5" fill={COLORS.text} />
            <rect x="13.5" y="0" width="3" height="11" rx="0.5" fill={COLORS.text} />
          </svg>
          {/* wifi */}
          <svg width="16" height="11" viewBox="0 0 16 11">
            <path
              d="M8 10.3a1 1 0 100-2 1 1 0 000 2zM2.8 5.6a7.2 7.2 0 0110.4 0M0.8 3.4a10.5 10.5 0 0114.4 0"
              stroke={COLORS.text}
              strokeWidth="1.3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          {/* battery */}
          <svg width="25" height="12" viewBox="0 0 25 12">
            <rect
              x="0.5"
              y="0.5"
              width="22"
              height="11"
              rx="2.7"
              stroke={COLORS.text}
              strokeWidth="1"
              fill="none"
              opacity="0.5"
            />
            <rect x="2.5" y="2.5" width="18" height="7" rx="1.3" fill={COLORS.text} />
            <rect x="23" y="4" width="1.4" height="4" rx="0.6" fill={COLORS.text} />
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
          width: 134,
          height: 5,
          borderRadius: 3,
          background: "#888",
          zIndex: 25,
        }}
      />
    </div>
  );
};

// Lavender hero container that the phone sits inside — matches the
// HID Approve reference image the user shared. The phone is scaled down
// to fit comfortably inside with breathing room on all sides.
export const PhoneStage: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div
      style={{
        padding: "80px 100px",
        borderRadius: 56,
        background:
          "linear-gradient(180deg, #EBEEFD 0%, #E3E8FB 55%, #DDE3F8 100%)",
        boxShadow:
          "0 70px 140px rgba(20,30,60,0.4), 0 0 0 1px rgba(255,255,255,0.5) inset",
        position: "relative",
      }}
    >
      {/* Soft highlight stripe */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 40,
          right: 40,
          height: 80,
          borderRadius: 40,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)",
          filter: "blur(10px)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
};
