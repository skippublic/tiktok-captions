import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CaptionWord } from "../types";

export function getCurrentCaption(
  captions: CaptionWord[],
  frame: number
): CaptionWord | null {
  return (
    captions.find((c) => frame >= c.startFrame && frame <= c.endFrame) ?? null
  );
}

type Props = {
  captions: CaptionWord[];
};

export const CaptionTrack: React.FC<Props> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const current = getCurrentCaption(captions, frame);

  if (!current) return null;

  const framesSinceStart = frame - current.startFrame;
  const opacity = interpolate(framesSinceStart, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = spring({
    frame: framesSinceStart,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 200,
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          backgroundColor: "rgba(0,0,0,0.6)",
          borderRadius: 12,
          padding: "16px 32px",
          maxWidth: "80%",
        }}
      >
        <span
          style={{
            color: "white",
            fontSize: 64,
            fontWeight: "bold",
            textAlign: "center",
            fontFamily: "sans-serif",
            display: "block",
          }}
        >
          {current.text}
        </span>
      </div>
    </AbsoluteFill>
  );
};
