import { CalculateMetadataFunction, Composition } from "remotion";
import { Profil700, Profil700Props } from "./Profil700";
import { TAIL_SECONDS, voiceDuration } from "./voice";

const FPS = 30;

const calculateMetadata: CalculateMetadataFunction<Profil700Props> = ({
  props,
}) => {
  return {
    durationInFrames: Math.ceil(
      (voiceDuration(props.take) + TAIL_SECONDS) * FPS,
    ),
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Profil700"
      component={Profil700}
      durationInFrames={735}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{ take: "b", withVoice: false, withMusic: false }}
      calculateMetadata={calculateMetadata}
    />
  );
};
