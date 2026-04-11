import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PhoneFrame, PhoneStage } from "./scenes/PhoneFrame";
import { SceneNewDevice } from "./scenes/SceneNewDevice";
import { SceneOtp } from "./scenes/SceneOtp";
import { SceneSuccess } from "./scenes/SceneSuccess";
import { SceneFaceId } from "./scenes/SceneFaceId";
import { MANROPE } from "./font";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// Scene layout (frames, at 30 fps)
// Scene 1 - New Device:     0   - 135   (4.5 s)
// Scene 2 - OTP Verify:     135 - 240   (3.5 s)
// Scene 3 - Success:        240 - 330   (3.0 s)
// Scene 4 - Face ID:        330 - 420   (3.0 s)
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
  length: number;
  children: React.ReactNode;
}> = ({ length, children }) => {
  // Inside a <Sequence from={X}>, useCurrentFrame() is already rebased to 0
  // at the start of the sequence, so we use it directly as the local frame.
  const local = useCurrentFrame();

  const inOpacity = interpolate(local, [0, TRANSITION_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inX = interpolate(local, [0, TRANSITION_FRAMES], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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

  // Stage entrance
  const stageScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.9 },
  });
  const stageY = interpolate(stageScale, [0, 1], [40, 0]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${50 + bgShift / 3}% 30%, #1a2444 0%, #0b1326 60%, #060a17 100%)`,
        fontFamily: MANROPE,
        color: "#242424",
      }}
    >
      {/* Decorative glows */}
      <div
        style={{
          position: "absolute",
          top: -160,
          left: -120,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,84,166,0.45) 0%, rgba(0,84,166,0) 70%)",
          filter: "blur(30px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -120,
          right: -100,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(40,167,69,0.22) 0%, rgba(40,167,69,0) 70%)",
          filter: "blur(30px)",
        }}
      />

      {/* Stage with lavender container hosting the phone */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${stageY}px) scale(${0.9 + 0.1 * stageScale})`,
          opacity: stageScale,
        }}
      >
        <PhoneStage>
          <PhoneFrame>
            <Sequence from={SCENE_1_START} durationInFrames={SCENE_1_LEN}>
              <SceneWrapper length={SCENE_1_LEN}>
                <SceneNewDevice />
              </SceneWrapper>
            </Sequence>

            <Sequence from={SCENE_2_START} durationInFrames={SCENE_2_LEN}>
              <SceneWrapper length={SCENE_2_LEN}>
                <SceneOtp />
              </SceneWrapper>
            </Sequence>

            <Sequence from={SCENE_3_START} durationInFrames={SCENE_3_LEN}>
              <SceneWrapper length={SCENE_3_LEN}>
                <SceneSuccess />
              </SceneWrapper>
            </Sequence>

            <Sequence from={SCENE_4_START} durationInFrames={SCENE_4_LEN}>
              <SceneWrapper length={SCENE_4_LEN}>
                <SceneFaceId />
              </SceneWrapper>
            </Sequence>
          </PhoneFrame>
        </PhoneStage>
      </AbsoluteFill>

      {/* Step label */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "#9fb2d4",
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: 3.4,
          textTransform: "uppercase",
          fontFamily: MANROPE,
          opacity: spring({
            frame: frame - 8,
            fps,
            config: { damping: 20 },
          }),
        }}
      >
        Step 2 · Device Registration
      </div>
    </AbsoluteFill>
  );
};
