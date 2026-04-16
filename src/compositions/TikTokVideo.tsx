import React from "react";
import { AbsoluteFill } from "remotion";
import { AudioTrack } from "../components/AudioTrack";
import { CaptionTrack } from "../components/CaptionTrack";
import { TikTokVideoProps } from "../types";

export const TikTokVideo: React.FC<TikTokVideoProps> = ({
  audioSrc,
  captions,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AudioTrack src={audioSrc} />
      <CaptionTrack captions={captions} />
    </AbsoluteFill>
  );
};
