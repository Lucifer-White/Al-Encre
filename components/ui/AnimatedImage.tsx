import Image from "next/image";

type AnimatedImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export default function AnimatedImage({
  src,
  alt,
  className = "",
  priority = false,
}: AnimatedImageProps) {
  return (
    <div
      className={`
        overflow-hidden rounded-2xl
        border border-white/10
        shadow-xl
        ${className}
      `}
    >
      <Image
        src={src}
        alt={alt}
        width={1400}
        height={1800}
        priority={priority}
        className="
          w-full h-auto object-cover
          transition-transform duration-700
          hover:scale-105
        "
      />
    </div>
  );
}