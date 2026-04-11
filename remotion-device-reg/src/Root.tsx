import React from "react";
import { Composition } from "remotion";
import {
  DeviceRegistration,
  DURATION_IN_FRAMES,
  FPS,
  HEIGHT,
  WIDTH,
} from "./DeviceRegistration";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="DeviceRegistration"
        component={DeviceRegistration}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
