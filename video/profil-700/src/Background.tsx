import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./theme";

const PARTICLES = new Array(38).fill(0).map((_, i) => ({
  x: random(`px-${i}`),
  y: random(`py-${i}`),
  size: 4 + random(`ps-${i}`) * 12,
  speed: 14 + random(`pv-${i}`) * 46,
  phase: random(`pp-${i}`) * Math.PI * 2,
  alpha: 0.18 + random(`pa-${i}`) * 0.5,
}));

const STREAKS = [
  { top: 180, left: -260, width: 900, alpha: 0.5, drift: 26 },
  { top: 560, left: 420, width: 1100, alpha: 0.28, drift: -34 },
  { top: 1280, left: -340, width: 1000, alpha: 0.4, drift: 30 },
  { top: 1690, left: 300, width: 1200, alpha: 0.3, drift: -22 },
];

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 1300,
          height: 1300,
          left: -520 + Math.sin(t * 0.5) * 70,
          top: -260 + Math.cos(t * 0.4) * 60,
          background:
            "radial-gradient(circle, rgba(255,122,26,0.34) 0%, rgba(255,122,26,0.1) 38%, rgba(255,122,26,0) 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 1500,
          left: 240 + Math.cos(t * 0.45) * 80,
          top: 880 + Math.sin(t * 0.35) * 70,
          background:
            "radial-gradient(circle, rgba(226,83,10,0.3) 0%, rgba(226,83,10,0.09) 40%, rgba(226,83,10,0) 68%)",
        }}
      />

      {STREAKS.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: s.top,
            left: s.left + Math.sin(t * 0.3 + i) * s.drift,
            width: s.width,
            height: 5,
            rotate: "-32deg",
            borderRadius: 4,
            opacity: s.alpha,
            filter: "blur(1.5px)",
            background:
              "linear-gradient(90deg, rgba(255,122,26,0) 0%, rgba(255,150,60,1) 50%, rgba(255,122,26,0) 100%)",
            boxShadow: "0 0 34px 6px rgba(255,122,26,0.55)",
          }}
        />
      ))}

      {PARTICLES.map((p, i) => {
        const travel = height + 120;
        const y = ((((p.y * travel - t * p.speed) % travel) + travel) % travel) - 60;
        const x = p.x * width + Math.sin(t * 0.6 + p.phase) * 26;
        const twinkle = 0.65 + 0.35 * Math.sin(t * 1.4 + p.phase);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: COLORS.orangeSoft,
              opacity: p.alpha * twinkle,
              filter: `blur(${p.size > 11 ? 3 : 0.6}px)`,
              boxShadow: "0 0 14px 3px rgba(255,140,50,0.55)",
            }}
          />
        );
      })}

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(7,7,8,0) 38%, rgba(7,7,8,0.82) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
