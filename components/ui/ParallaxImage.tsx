type ParallaxImageProps = {
  src: string;
  alt: string;
  movement: number;
  rotate: string;
  xOffset: string;
  children?: React.ReactNode;
};

import AnimatedImage from "./AnimatedImage";

export default function ParallaxImage({
  src,
  alt,
  movement,
  rotate,
  xOffset,
}: ParallaxImageProps) {
  return (
    <div
      style={{
        transform: `
          translateY(${movement}px)
          translateX(${xOffset})
          rotate(${rotate})
        `,
      }}
    >
      <AnimatedImage
        src={src}
        alt={alt}
      />
    </div>
  );
}