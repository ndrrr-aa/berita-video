import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Article } from "./article";
import { Paper } from "./components/Paper";
import { Scene1Headline } from "./scenes/Scene1Headline";
import { Scene2Points } from "./scenes/Scene2Points";
import { Scene3Quote } from "./scenes/Scene3Quote";
import { Scene4Media } from "./scenes/Scene4Media";
import { Scene5Outro } from "./scenes/Scene5Outro";

export const Video: React.FC<Article> = (article) => (
  <Paper>
    <AbsoluteFill>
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
    </AbsoluteFill>
  </Paper>
);
