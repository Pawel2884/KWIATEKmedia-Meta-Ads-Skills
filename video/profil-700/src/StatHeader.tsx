import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, ORANGE_GRADIENT } from "./theme";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

const labelStyle: React.CSSProperties = {
  fontSize: 40,
  fontWeight: 800,
  letterSpacing: 10,
  color: COLORS.orange,
};

const subStyle: React.CSSProperties = {
  fontSize: 44,
  fontWeight: 600,
  color: COLORS.gray,
};

export const StatHeader: React.FC<{
  countAt: number;
  landAt: number;
  askAt: number;
}> = ({ countAt, landAt, askAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const value = Math.round(
    interpolate(frame, [countAt * fps, landAt * fps], [200, 701], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }),
  );

  const landPop = spring({
    frame: frame - landAt * fps,
    fps,
    config: { damping: 9, stiffness: 170, mass: 0.7 },
  });
  const badgeIn = spring({
    frame: frame - (landAt + 0.3) * fps,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 212,
          left: 0,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(
            frame,
            [(countAt - 0.3) * fps, (countAt - 0.05) * fps],
            [1, 0],
            clamp,
          ),
          translate: interpolate(
            frame,
            [(countAt - 0.3) * fps, (countAt - 0.05) * fps],
            ["0px 0px", "0px -50px"],
            { ...clamp, easing: Easing.in(Easing.cubic) },
          ),
        }}
      >
        <div style={labelStyle}>TYDZIEŃ TEMU</div>
        <div
          style={{
            fontSize: 124,
            fontWeight: 900,
            lineHeight: 1.12,
            color: COLORS.white,
            letterSpacing: -2,
          }}
        >
          niecałe 200
        </div>
        <div style={subStyle}>obserwujących</div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 196,
          left: 0,
          width: "100%",
          textAlign: "center",
          opacity:
            interpolate(
              frame,
              [(countAt - 0.05) * fps, (countAt + 0.15) * fps],
              [0, 1],
              clamp,
            ) *
            interpolate(
              frame,
              [askAt * fps, (askAt + 0.45) * fps],
              [1, 0],
              clamp,
            ),
          translate: interpolate(
            frame,
            [(countAt - 0.05) * fps, (countAt + 0.3) * fps, askAt * fps, (askAt + 0.45) * fps],
            ["0px 50px", "0px 0px", "0px 0px", "0px -60px"],
            { ...clamp, easing: Easing.out(Easing.cubic) },
          ),
        }}
      >
        <div style={labelStyle}>DZIŚ</div>
        <div
          style={{
            display: "inline-block",
            fontSize: 196,
            fontWeight: 900,
            lineHeight: 1.02,
            letterSpacing: -4,
            fontVariantNumeric: "tabular-nums",
            backgroundImage: ORANGE_GRADIENT,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            scale: 1 + 0.1 * Math.sin(Math.min(landPop, 1) * Math.PI),
            filter: "drop-shadow(0 10px 40px rgba(255,122,26,0.45))",
          }}
        >
          {value}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: 2,
          }}
        >
          <div style={subStyle}>obserwujących</div>
          <div
            style={{
              // Szerokość rośnie razem z plakietką, żeby napis obok płynnie się przesunął.
              width: Math.min(1, badgeIn) * 300,
              marginLeft: Math.min(1, badgeIn) * 22,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                flexShrink: 0,
                fontSize: 36,
                fontWeight: 800,
                color: COLORS.white,
                padding: "8px 24px",
                borderRadius: 999,
                backgroundImage: ORANGE_GRADIENT,
                scale: badgeIn,
                opacity: Math.max(0, Math.min(1, badgeIn * 2)),
                boxShadow: "0 8px 30px rgba(255,122,26,0.45)",
                whiteSpace: "nowrap",
              }}
            >
              +500 w 7 dni
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
