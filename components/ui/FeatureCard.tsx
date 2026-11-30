type FeatureCardProps = {
  title: string;
  description: string;
};

export default function FeatureCard({
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-title text-xl">
        {title}
      </h3>

      <div className="w-10 h-px bg-accent/40" />

      <p className="text-body text-sm leading-relaxed max-w-xs">
        {description}
      </p>
    </div>
  );
}