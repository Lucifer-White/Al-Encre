type SectionProps = {
  id: string;
  className?: string;
  children: React.ReactNode;
};

export default function Section({
  id,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 py-24 md:py-32 ${className}`}
    >
      {children}
    </section>
  );
}

