import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, ORANGE_GRADIENT } from "./theme";

const Verified: React.FC = () => (
  <svg width={40} height={40} viewBox="0 0 24 24">
    <path
      fill="#1877F2"
      d="M12 1.5l2.6 1.9 3.2-.2 1 3.1 2.7 1.8-1 3.1 1 3.1-2.7 1.8-1 3.1-3.2-.2L12 22.5l-2.6-1.9-3.2.2-1-3.1-2.7-1.8 1-3.1-1-3.1 2.7-1.8 1-3.1 3.2.2z"
    />
    <path
      fill="none"
      stroke="#fff"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7.8 12.3l2.8 2.8 5.6-5.9"
    />
  </svg>
);

export const CommentCard: React.FC<{ enterAt: number }> = ({ enterAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - enterAt * fps;

  const enter = spring({
    frame: local,
    fps,
    config: { damping: 15, stiffness: 95, mass: 1 },
  });
  if (local < 0) return null;

  const rotX = interpolate(enter, [0, 1], [-38, 6]) + Math.cos(frame / 26) * 1.8;
  const rotY = 4 + Math.sin(frame / 33) * 4;
  const pulse = 0.5 + 0.5 * Math.sin(local / 5.5);
  const cursorOn = Math.floor(local / 14) % 2 === 0;

  return (
    <AbsoluteFill style={{ perspective: 1400, perspectiveOrigin: "50% 55%" }}>
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 868,
          width: 880,
          padding: 40,
          boxSizing: "border-box",
          borderRadius: 44,
          background: "linear-gradient(160deg, #222226 0%, #131316 70%)",
          border: "2px solid rgba(255,122,26,0.55)",
          boxShadow:
            "0 50px 110px rgba(0,0,0,0.7), 0 0 80px rgba(255,122,26,0.22), inset 0 1px 0 rgba(255,255,255,0.2)",
          opacity: Math.min(1, enter * 2.5),
          transform: `translate3d(0px, ${(1 - enter) * 420}px, ${(1 - enter) * -320}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <Img
            src={staticFile("avatar.png")}
            style={{
              width: 92,
              height: 92,
              borderRadius: "50%",
              objectFit: "cover",
              border: `3px solid ${COLORS.orange}`,
            }}
          />
          <div style={{ fontSize: 38, fontWeight: 800, color: COLORS.white }}>
            KwiatekMedia
          </div>
          <Verified />
        </div>

        <div
          style={{
            marginTop: 24,
            fontSize: 70,
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            color: COLORS.white,
          }}
        >
          Czym się{" "}
          <span
            style={{
              backgroundImage: ORANGE_GRADIENT,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            zajmujesz?
          </span>
        </div>

        <div
          style={{
            marginTop: 30,
            height: 96,
            borderRadius: 48,
            backgroundColor: "#26262b",
            border: `2px solid rgba(255,122,26,${0.35 + pulse * 0.5})`,
            boxShadow: `0 0 ${18 + pulse * 26}px rgba(255,122,26,${0.12 + pulse * 0.25})`,
            display: "flex",
            alignItems: "center",
            padding: "0 14px 0 34px",
          }}
        >
          <div
            style={{
              width: 4,
              height: 46,
              borderRadius: 2,
              backgroundColor: COLORS.orange,
              opacity: cursorOn ? 1 : 0,
              marginRight: 12,
            }}
          />
          <div style={{ flex: 1, fontSize: 38, fontWeight: 600, color: "#8c8c96" }}>
            Napisz komentarz…
          </div>
          <div
            style={{
              width: 70,
              height: 70,
              borderRadius: "50%",
              backgroundImage: ORANGE_GRADIENT,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width={34} height={34} viewBox="0 0 24 24">
              <path fill="#fff" d="M3.4 20.4l17.5-7.5c.8-.3.8-1.5 0-1.8L3.4 3.6c-.7-.3-1.4.4-1.2 1.1L4.3 11l9.2 1-9.2 1-2.1 6.3c-.2.7.5 1.4 1.2 1.1z" />
            </svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
