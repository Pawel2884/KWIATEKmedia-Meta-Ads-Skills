import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./theme";
import { captionPages, Take } from "./voice";

const display = (text: string) => text.replace(/\.{3}$/, "…").replace(/[.,]$/, "");

export const Captions: React.FC<{ take: Take }> = ({ take }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pages = captionPages(take);
  const page = pages.find((p) => t >= p.start - 0.06 && t < p.end);
  if (!page) return null;

  const appear = interpolate(
    frame,
    [(page.start - 0.06) * fps, (page.start + 0.1) * fps],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 1352,
        height: 200,
        display: "flex",
        flexWrap: "wrap",
        alignContent: "center",
        justifyContent: "center",
        columnGap: 34,
        rowGap: 0,
        opacity: appear,
        scale: 0.92 + 0.08 * appear,
      }}
    >
      {page.words.map((word, i) => {
        const active = t >= word.start - 0.03 && t < word.end + 0.05;
        const spoken = t >= word.end + 0.05;
        return (
          <span
            key={i}
            style={{
              fontSize: 78,
              fontWeight: 900,
              lineHeight: 1.18,
              letterSpacing: -1,
              color: active ? COLORS.orange : COLORS.white,
              opacity: active || spoken ? 1 : 0.6,
              WebkitTextStroke: "8px rgba(0,0,0,0.9)",
              paintOrder: "stroke fill",
              textShadow: "0 6px 24px rgba(0,0,0,0.85)",
              scale: active ? 1.05 : 1,
            }}
          >
            {display(word.text)}
          </span>
        );
      })}
    </div>
  );
};
