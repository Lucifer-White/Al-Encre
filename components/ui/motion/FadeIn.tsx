"use client";

type FadeInProps = {
  children: React.ReactNode;
  show: boolean;
  className?: string;
  delay?: number;
};

export default function FadeIn({
  children,
  show,
  className = "",
  delay = 0,
}: FadeInProps) {
  return (
    <div
      className={`
        transition-all duration-[1400ms] ease-out
        ${show
          ? "opacity-100 translate-y-0 blur-0"
          : "opacity-0 translate-y-6 blur-sm"}
        ${className}
      `}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}