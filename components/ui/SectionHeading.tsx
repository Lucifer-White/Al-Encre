type SectionHeadingProps = {
  title: string;
  subtitle?: string;
};

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="text-center">
      <h2 className="text-title text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p className="text-whisper mt-4">
          {subtitle}
        </p>
      )}
    </div>
  );
}