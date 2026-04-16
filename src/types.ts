export type CaptionWord = {
  text: string;
  startFrame: number;
  endFrame: number;
};

export type TikTokVideoProps = {
  audioSrc: string;
  captions: CaptionWord[];
  durationInFrames: number;
};
