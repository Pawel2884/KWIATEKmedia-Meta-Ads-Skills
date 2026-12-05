import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, ORANGE_GRADIENT } from "./theme";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Wymiary okna (px w kompozycji 1080x1920).
const W = 720;
const PAD = 12;
const BAR = 58;
const IMG_W = W - PAD * 2;
const IMG_H = Math.round((IMG_W * 1290) / 1220);
const H = BAR + IMG_H + PAD;
const CENTER_Y = 930;
const RADIUS = 46;

// Plakietka zakrywa napis "701 obserwujący" na zrzucie i wyskakuje z okna.
// Rysowana w dużym rozmiarze i pomniejszana, żeby po powiększeniu tekst był ostry.
const K = IMG_W / 1220; // skala zrzutu (oryginał ma 1220 px szerokości)
const PILL_W = 540;
const PILL_H = 144;
const PILL_REST = (356 * K) / PILL_W;
const PILL_ORIGIN_X = PILL_W * 0.25;
const PILL_X = 188 * K; // punkt zaczepienia w układzie okna
const PILL_Y = 1047 * K;

const CHIPS = new Array(13).fill(0).map((_, i) => ({
  delay: 0.25 + i * 0.44,
  dx: (random(`cx-${i}`) - 0.42) * 470,
  rise: 230 + random(`cr-${i}`) * 170,
  z: 60 + random(`cz-${i}`) * 200,
  tilt: (random(`ct-${i}`) - 0.5) * 16,
}));

export const FloatingWindow: React.FC<{
  todayAt: number;
  countAt: number;
  landAt: number;
  honestAt: number;
  askAt: number;
}> = ({ todayAt, countAt, landAt, honestAt, askAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = (seconds: number) => seconds * fps;
  const ease = Easing.inOut(Easing.cubic);

  const intro = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 95, mass: 1 },
  });
  const away = interpolate(frame, [s(askAt), s(askAt + 1)], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const punch = interpolate(
    frame,
    [s(landAt) - 3, s(landAt) + 3, s(landAt) + 20],
    [0, 1, 0],
    { ...clamp, easing: Easing.out(Easing.quad) },
  );

  const rotY =
    interpolate(
      frame,
      [s(todayAt), s(todayAt + 0.9), s(countAt), s(countAt + 0.6), s(honestAt), s(askAt), s(askAt + 1)],
      [-16, 15, 15, 3, 5, -9, -7],
      { ...clamp, easing: ease },
    ) +
    interpolate(intro, [0, 1], [-38, 0]) +
    Math.sin(frame / 31) * 3.5;
  const rotX =
    interpolate(
      frame,
      [s(todayAt), s(todayAt + 0.9), s(askAt), s(askAt + 1)],
      [8, 5, 6, 13],
      { ...clamp, easing: ease },
    ) +
    interpolate(intro, [0, 1], [18, 0]) +
    Math.cos(frame / 27) * 2.5;
  const rotZ = interpolate(intro, [0, 1], [-6, 0]) + Math.sin(frame / 45) * 1.2;
  const y =
    away * -390 +
    interpolate(intro, [0, 1], [150, 0]) +
    Math.sin(frame / 24) * 12;
  const z = interpolate(intro, [0, 1], [-380, 0]) + punch * 70;
  const scale = interpolate(away, [0, 1], [1, 0.68]);

  // Plakietka z licznikiem
  const pop = spring({
    frame: frame - s(countAt),
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.9 },
  });
  const popAmount = pop * interpolate(away, [0, 1], [1, 0.42]);
  const pillScale = PILL_REST + (1 - PILL_REST) * popAmount;
  const pillZ = popAmount * 150;
  const pillWarm = interpolate(pop, [0, 0.5], [0, 1], clamp);
  const value = Math.round(
    interpolate(frame, [s(countAt), s(landAt)], [200, 701], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }),
  );
  const counting = frame >= s(countAt);

  const ring = interpolate(frame, [s(landAt), s(landAt + 0.9)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  const glare = (startSeconds: number) =>
    interpolate(frame, [s(startSeconds), s(startSeconds + 0.75)], [-60, 150], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });

  const imgLeft = PAD;
  const imgTop = BAR;

  return (
    <AbsoluteFill style={{ perspective: 1500, perspectiveOrigin: "50% 45%" }}>
      <div
        style={{
          position: "absolute",
          left: (1080 - W) / 2,
          top: CENTER_Y - H / 2,
          width: W,
          height: H,
          transformStyle: "preserve-3d",
          transform: `translate3d(0px, ${y}px, ${z}px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`,
        }}
      >
        {/* Cień rzucany na "podłogę" za oknem */}
        <div
          style={{
            position: "absolute",
            left: 30,
            right: 30,
            top: 80,
            bottom: -70,
            borderRadius: 80,
            backgroundColor: "rgba(0,0,0,0.75)",
            filter: "blur(60px)",
            transform: "translateZ(-190px) translateY(70px)",
          }}
        />
        {/* Pomarańczowa poświata */}
        <div
          style={{
            position: "absolute",
            inset: -50,
            borderRadius: 120,
            background:
              "radial-gradient(ellipse at 50% 55%, rgba(255,122,26,0.55) 0%, rgba(255,122,26,0) 68%)",
            filter: "blur(50px)",
            opacity: 0.55 + punch * 0.45,
            transform: "translateZ(-90px)",
          }}
        />
        {/* Grubość okna: kilka warstw za frontem */}
        {new Array(10).fill(0).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: RADIUS,
              backgroundColor: `rgb(${86 - i * 6}, ${46 - i * 3}, ${20 - i})`,
              transform: `translateZ(${-(i + 1) * 2.4}px)`,
            }}
          />
        ))}

        {/* Front okna */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: RADIUS,
            background: "linear-gradient(160deg, #2e2e33 0%, #151517 55%, #0e0e10 100%)",
            border: "1.5px solid rgba(255,255,255,0.18)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: BAR,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 28,
                display: "flex",
                gap: 10,
              }}
            >
              <div style={{ width: 15, height: 15, borderRadius: 8, backgroundColor: COLORS.orange }} />
              <div style={{ width: 15, height: 15, borderRadius: 8, backgroundColor: "#5c5c64" }} />
              <div style={{ width: 15, height: 15, borderRadius: 8, backgroundColor: "#5c5c64" }} />
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#b9b9c2", letterSpacing: 0.5 }}>
              KwiatekMedia
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: imgLeft - 1.5,
              top: imgTop - 1.5,
              width: IMG_W,
              height: IMG_H,
              borderRadius: RADIUS - PAD,
              overflow: "hidden",
              backgroundColor: "#fff",
            }}
          >
            <Img
              src={staticFile("profile.png")}
              style={{ width: IMG_W, height: IMG_H, display: "block" }}
            />
            {[0.35, landAt - 0.1].map((start, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: "-20%",
                  height: "140%",
                  width: "34%",
                  left: `${glare(start)}%`,
                  transform: "skewX(-18deg)",
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.34) 50%, rgba(255,255,255,0) 100%)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Fala po dobiciu do 701 */}
        <div
          style={{
            position: "absolute",
            left: imgLeft + PILL_X + 70 - 300,
            top: imgTop + PILL_Y - 300,
            width: 600,
            height: 600,
            borderRadius: "50%",
            border: `5px solid ${COLORS.orange}`,
            opacity: ring > 0 ? (1 - ring) * 0.9 : 0,
            transform: `translateZ(6px) scale(${0.15 + ring * 1.1})`,
          }}
        />

        {/* "+1" odlatujące po dobiciu licznika */}
        {CHIPS.map((chip, i) => {
          const startAt = landAt + chip.delay;
          if (startAt > askAt - 0.6) return null;
          const life = interpolate(frame, [s(startAt), s(startAt + 1.7)], [0, 1], clamp);
          if (life <= 0 || life >= 1) return null;
          const rise = Easing.out(Easing.cubic)(life);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: imgLeft + PILL_X + 60 - 52,
                top: imgTop + PILL_Y - 120,
                width: 104,
                height: 60,
                borderRadius: 30,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 800,
                color: COLORS.white,
                backgroundColor: "rgba(18,18,21,0.94)",
                border: `2px solid ${COLORS.orange}`,
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                opacity: interpolate(life, [0, 0.12, 0.7, 1], [0, 1, 1, 0]),
                transform: `translate3d(${chip.dx * rise}px, ${-chip.rise * rise}px, ${chip.z}px) rotateZ(${chip.tilt}deg) scale(${0.6 + 0.4 * Math.min(1, life * 5)})`,
              }}
            >
              +1
            </div>
          );
        })}

        {/* Plakietka z licznikiem */}
        <div
          style={{
            position: "absolute",
            left: imgLeft + PILL_X - PILL_ORIGIN_X,
            top: imgTop + PILL_Y - PILL_H / 2,
            width: PILL_W,
            height: PILL_H,
            transformOrigin: `${PILL_ORIGIN_X}px ${PILL_H / 2}px`,
            transform: `translateZ(${pillZ}px) scale(${pillScale})`,
            borderRadius: PILL_H / 2,
            backgroundColor: "#fff",
            border: `5px solid ${COLORS.orange}`,
            boxShadow: `0 ${20 * popAmount}px ${60 * popAmount}px rgba(0,0,0,${0.55 * popAmount})`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: ORANGE_GRADIENT,
              opacity: pillWarm,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              whiteSpace: "nowrap",
              fontSize: 50,
              color: pillWarm > 0.5 ? "#fff" : "#111",
            }}
          >
            <span style={{ fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>
              {counting ? value : "<200"}
            </span>
            <span style={{ fontWeight: 600 }}>obserwujący</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
