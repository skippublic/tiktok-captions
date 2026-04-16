import React from "react";
import { Composition } from "remotion";
import { TikTokVideo } from "./compositions/TikTokVideo";
import { TikTokVideoProps } from "./types";

const defaultProps: TikTokVideoProps = {
  audioSrc: "sample.mp3",
  captions: [
    { text: "Hello world", startFrame: 0, endFrame: 59 },
    { text: "This is Remotion", startFrame: 60, endFrame: 119 },
    { text: "TikTok ready", startFrame: 120, endFrame: 179 },
  ],
  durationInFrames: 180,
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="TikTokVideo"
      component={TikTokVideo}
      durationInFrames={defaultProps.durationInFrames}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={defaultProps}
    />
  );
};
