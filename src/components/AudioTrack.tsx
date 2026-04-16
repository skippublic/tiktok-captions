import React from "react";
import { Html5Audio } from "remotion";

type Props = {
  src: string;
  volume?: number;
};

export const AudioTrack: React.FC<Props> = ({ src, volume = 1 }) => {
  return <Html5Audio src={src} volume={volume} />;
};
