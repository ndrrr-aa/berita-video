import { interpolate } from "remotion";
import { fonts } from "../theme";

type Props = {
  text: string;
  frame: number;
  start?: number;
  stagger?: number;
  duration?: number;
  style?: React.CSSProperties;
};

export const WordReveal: React.FC<Props> = ({
  text,
  frame,
  start = 0,
  stagger = 3,
  duration = 22,
  style,
}) => {
  const words = text.split(" ");

  return (
    <span style={{ ...style, fontFamily: fonts.display }}>
      {words.map((word, index) => {
        const progress = interpolate(
          frame,
          [start + index * stagger, start + index * stagger + duration],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );

        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: "inline-block",
              clipPath: `inset(0 0 ${(1 - progress) * 100}% 0)`,
              transform: `translateY(${(1 - progress) * 0.6}em)`,
              marginRight: index === words.length - 1 ? 0 : "0.24em",
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
};
