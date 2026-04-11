import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PhoneFrame } from "./scenes/PhoneFrame";
import { SceneNewDevice } from "./scenes/SceneNewDevice";
import { SceneOtp } from "./scenes/SceneOtp";
import { SceneSuccess } from "./scenes/SceneSuccess";
import { SceneFaceId } from "./scenes/SceneFaceId";

export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;

// Scene layout (frames, at 30 fps)
// Scene 1 - New Device:     0   - 135   (4.5 s)
// Scene 2 - OTP Verify:     135  - 240   (3.5 s)
// Scene 3 - Success:        240  - 330   (3.0 s)
// Scene 4 - Face ID:        330  - 420   (3.0 s)
// Total: 420 frames  = 14.0 s
export const DURATION_IN_FRAMES = 420;

const SCENE_1_START = 0;
const SCENE_1_LEN = 135;
const SCENE_2_START = 135;
const SCENE_2_LEN = 105;
const SCENE_3_START = 240;
const SCENE_3_LEN = 90;
const SCENE_4_START = 330;
const SCENE_4_LEN = 90;

const TRANSITION_FRAMES = 12;

const SceneWrapper: React.FC<{
  start: number;
  length: number;
  children: React.ReactNode;
}> = ({ start, length, children }) => {
  const frame = useCurrentFrame();
  const local = frame - start;

  // Fade + slide in
  const inOpacity = interpolate(local, [0, TRANSITION_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inX = interpolate(local, [0, TRANSITION_FRAMES], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out
  const outOpacity = interpolate(
    local,
    [length - TRANSITION_FRAMES, length],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const outX = interpolate(
    local,
    [length - TRANSITION_FRAMES, length],
    [0, -40],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const opacity = Math.min(inOpacity, outOpacity);
  const x = inX + outX;

  if (local < 0 || local > length) return null;

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateX(${x}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const DeviceRegistration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle background drift
  const bgShift = interpolate(frame, [0, DURATION_IN_FRAMES], [0, 30]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${50 + bgShift / 3}% 30%, #1b2a4e 0%, #0b1220 60%, #070b14 100%)`,
        fontFamily:
          '"Inter", "Helvetica Neue", "Noto Sans", "Noto Sans Mongolian", system-ui, sans-serif',
      }}
    >
      {/* Decorative glow */}
      <div
        style={{
          position: "absolute",
          top: -150,
          left: -100,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56,110,230,0.35) 0%, rgba(56,110,230,0) 70%)",
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -100,
          right: -80,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34,197,94,0.25) 0%, rgba(34,197,94,0) 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Phone stage */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <PhoneFrame>
          <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_LEN}>
            <SceneWrapper start={SCENE_1_START} length={SCENE_1_LEN}>
              <SceneNewDevice sceneStart={SCENE_1_START} />
            </SceneWrapper>
          </Sequence>

          <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_LEN}>
            <SceneWrapper start={SCENE_2_START} length={SCENE_2_LEN}>
              <SceneOtp sceneStart={SCENE_2_START} />
            </SceneWrapper>
          </Sequence>

          <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_LEN}>
            <SceneWrapper start={SCENE_3_START} length={SCENE_3_LEN}>
              <SceneSuccess sceneStart={SCENE_3_START} />
            </SceneWrapper>
          </Sequence>

          <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_LEN}>
            <SceneWrapper start={SCENE_4_START} length={SCENE_4_LEN}>
              <SceneFaceId sceneStart={SCENE_4_START} />
            </SceneWrapper>
          </Sequence>
        </PhoneFrame>

        {/* Step label overlay */}
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 0,
            right: 0,
            textAlign: "center",
            color: "#7f94b8",
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: 2,
            textTransform: "uppercase",
            opacity: spring({
              frame: frame - 10,
              fps,
              config: { damping: 20 },
            }),
          }}
        >
          Step 2 · Device Registration
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
