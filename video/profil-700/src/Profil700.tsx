import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Background } from "./Background";
import { Captions } from "./Captions";
import { CommentCard } from "./CommentCard";
import { FloatingWindow } from "./FloatingWindow";
import { StatHeader } from "./StatHeader";
import { COLORS, FONT } from "./theme";
import { cues, Take } from "./voice";

export type Profil700Props = {
  // Które ujęcie lektora steruje animacją i napisami.
  take: Take;
  // true = dołącz public/voice-<take>.mp3 do ścieżki dźwiękowej.
  withVoice: boolean;
  // true = dołącz public/music.mp3 jako podkład (ściszony pod lektora).
  withMusic: boolean;
};

export const Profil700: React.FC<Profil700Props> = ({
  take,
  withVoice,
  withMusic,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const c = cues(take);
  // Licznik kończy bieg, gdy lektor kończy mówić "siedemset".
  const land = c.seven + 0.55;
  // Okno odsuwa się i robi miejsce karcie komentarza tuż przed słowem "Napisz".
  const makeRoomAt = c.write - 0.75;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, fontFamily: FONT }}>
      <Background />
      <StatHeader countAt={c.count} landAt={land} askAt={makeRoomAt} />
      <FloatingWindow
        todayAt={c.today}
        countAt={c.count}
        landAt={land}
        honestAt={c.honest}
        askAt={makeRoomAt}
      />
      <CommentCard enterAt={c.write - 0.35} />
      <Captions take={take} />

      {withVoice ? (
        <Audio
          name="Lektor"
          src={staticFile(`voice-${take}.mp3`)}
          premountFor={fps}
        />
      ) : null}

      {withMusic ? (
        <Audio
          name="Muzyka"
          src={staticFile("music.mp3")}
          premountFor={fps}
          // Cicho pod lektorem, lekki wzrost przy "701" i wyciszenie na końcu.
          volume={(f) =>
            interpolate(
              f,
              [0, 0.6 * fps, c.count * fps, land * fps, (land + 1.2) * fps, durationInFrames - 1.1 * fps, durationInFrames - 1],
              [0, 0.16, 0.16, 0.3, 0.17, 0.17, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
        />
      ) : null}

      <Sequence name="SFX wejście okna" layout="none">
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.42} />
      </Sequence>
      <Sequence
        name="SFX obrót"
        layout="none"
        from={Math.round((c.today - 0.05) * fps)}
      >
        <Audio src={staticFile("sfx/whoosh-soft.wav")} volume={0.3} />
      </Sequence>
      <Sequence
        name="SFX licznik"
        layout="none"
        from={Math.round(c.count * fps)}
      >
        <Audio src={staticFile("sfx/ticks.wav")} volume={0.22} />
      </Sequence>
      <Sequence
        name="SFX 701"
        layout="none"
        from={Math.round(land * fps)}
      >
        <Audio src={staticFile("sfx/ding.wav")} volume={0.32} />
      </Sequence>
      <Sequence
        name="SFX komentarz"
        layout="none"
        from={Math.round((c.write - 0.35) * fps)}
      >
        <Audio src={staticFile("sfx/pop.wav")} volume={0.4} />
      </Sequence>
    </AbsoluteFill>
  );
};
