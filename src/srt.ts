export type SrtCue = {
  startFrame: number;
  endFrame: number;
  text: string;
};

const toSec = (raw: string) => {
  const clean = raw.trim().replace(",", ".");
  const [hms, ms = "0"] = clean.split(".");
  const [h, m, s] = hms.split(":").map(Number);
  return (h || 0) * 3600 + (m || 0) * 60 + (s || 0) + Number(`0.${ms}`);
};

export const parseSrt = (srt: string, fps: number): SrtCue[] =>
  srt
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.trim().split("\n").map((l) => l.trim()).filter(Boolean);
      if (lines.length < 2) return null;
      const timeLine = lines[1].includes("-->") ? lines[1] : lines[0];
      const textLines = lines[1].includes("-->") ? lines.slice(2) : lines.slice(1);
      const m = timeLine.match(/(.+?)\s*-->\s*(.+)/);
      if (!m || textLines.length === 0) return null;
      const startFrame = Math.max(0, Math.round(toSec(m[1]) * fps));
      const endFrame = Math.max(startFrame + 1, Math.round(toSec(m[2]) * fps));
      return { startFrame, endFrame, text: textLines.join(" ") };
    })
    .filter((x): x is SrtCue => Boolean(x));
