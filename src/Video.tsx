import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Article } from "./article";
import { Paper } from "./components/Paper";
import { TransitionSweep } from "./components/TransitionSweep";
import { Scene1Headline } from "./scenes/Scene1Headline";
import { Scene2Points } from "./scenes/Scene2Points";
import { Scene3Quote } from "./scenes/Scene3Quote";
import { Scene4Media } from "./scenes/Scene4Media";
import { Scene5Outro } from "./scenes/Scene5Outro";

export const Video: React.FC<Article> = (article) => (
  <Paper>
    <AbsoluteFill>
      {/* musik latar sepanjang video */}
      <Audio src={staticFile("audio/bed.wav")} volume={0.22} />

      {/* whoosh di setiap potongan scene */}
      {[180, 540, 840, 1080].map((cut) => (
        <Sequence key={cut} from={cut - 14} durationInFrames={28} layout="none">
          <Audio src={staticFile("audio/whoosh.wav")} volume={0.5} />
        </Sequence>
      ))}

      {/* stempel judul dan tanda kutip */}
      <Sequence from={4} durationInFrames={22} layout="none">
        <Audio src={staticFile("audio/stamp.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={540} durationInFrames={22} layout="none">
        <Audio src={staticFile("audio/stamp.wav")} volume={0.45} />
      </Sequence>

      {/* klik halus saat tiap poin kunci masuk */}
      {[194, 272, 350].map((at) => (
        <Sequence key={at} from={at} durationInFrames={10} layout="none">
          <Audio src={staticFile("audio/tick.wav")} volume={0.18} />
        </Sequence>
      ))}

      {/* riser menuju kartu penutup */}
      <Sequence from={1226} durationInFrames={60} layout="none">
        <Audio src={staticFile("audio/riser.wav")} volume={0.3} />
      </Sequence>

      {/* narasi per scene, ditempel di awal scene agar tetap sinkron */}
      <Sequence from={12} durationInFrames={140} layout="none">
        <Audio src={staticFile("audio/vo/s1.mp3")} volume={1} />
      </Sequence>
      <Sequence from={186} durationInFrames={260} layout="none">
        <Audio src={staticFile("audio/vo/s2.mp3")} volume={1} />
      </Sequence>
      <Sequence from={546} durationInFrames={250} layout="none">
        <Audio src={staticFile("audio/vo/s3.mp3")} volume={1} />
      </Sequence>
      <Sequence from={846} durationInFrames={150} layout="none">
        <Audio src={staticFile("audio/vo/s4.mp3")} volume={1} />
      </Sequence>
      <Sequence from={1092} durationInFrames={120} layout="none">
        <Audio src={staticFile("audio/vo/s5.mp3")} volume={1} />
      </Sequence>

      {article.audio ? <Audio src={staticFile(article.audio)} volume={0.9} /> : null}
      <Sequence durationInFrames={180}>
        <Scene1Headline article={article} />
      </Sequence>
      <Sequence from={180} durationInFrames={360}>
        <Scene2Points article={article} />
      </Sequence>
      <Sequence from={540} durationInFrames={300}>
        <Scene3Quote article={article} />
      </Sequence>
      <Sequence from={840} durationInFrames={240}>
        <Scene4Media article={article} />
      </Sequence>
      <Sequence from={1080} durationInFrames={270}>
        <Scene5Outro article={article} />
      </Sequence>

      {/* lembar kertas menutupi tiap potongan */}
      <TransitionSweep at={180} />
      <TransitionSweep at={540} />
      <TransitionSweep at={840} />
      <TransitionSweep at={1080} />
    </AbsoluteFill>
  </Paper>
);
