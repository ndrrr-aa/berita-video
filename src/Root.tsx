import { Composition } from "remotion";
import { defaultProps, articleSchema, type Article } from "./article";
import { Video } from "./Video";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition<typeof articleSchema, Article>
      id="BeritaVideo"
      component={Video}
      schema={articleSchema}
      defaultProps={{ ...defaultProps, narration: null }}
      durationInFrames={1350}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
