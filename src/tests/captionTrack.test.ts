import { describe, it, expect } from "vitest";
import { getCurrentCaption } from "../components/CaptionTrack";
import { CaptionWord } from "../types";

const captions: CaptionWord[] = [
  { text: "Hello world", startFrame: 0, endFrame: 29 },
  { text: "This is Remotion", startFrame: 30, endFrame: 59 },
  { text: "TikTok ready", startFrame: 60, endFrame: 89 },
];

describe("getCurrentCaption", () => {
  it("returns the caption active at a given frame", () => {
    expect(getCurrentCaption(captions, 0)?.text).toBe("Hello world");
    expect(getCurrentCaption(captions, 15)?.text).toBe("Hello world");
    expect(getCurrentCaption(captions, 29)?.text).toBe("Hello world");
  });

  it("returns the next caption when a new one starts", () => {
    expect(getCurrentCaption(captions, 30)?.text).toBe("This is Remotion");
    expect(getCurrentCaption(captions, 60)?.text).toBe("TikTok ready");
  });

  it("returns null when no caption is active", () => {
    expect(getCurrentCaption(captions, 90)).toBeNull();
    expect(getCurrentCaption(captions, 999)).toBeNull();
    expect(getCurrentCaption([], 10)).toBeNull();
  });
});
