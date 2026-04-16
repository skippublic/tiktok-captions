import React from "react";
import { Audio } from "remotion";

type Props = {
  src: string;
  volume?: number;
};

export const AudioTrack: React.FC<Props> = ({ src, volume = 1 }) => {
  return <Audio src={src} volume={volume} />;
};
