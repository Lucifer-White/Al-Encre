type WhisperProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Whisper({
  children,
  className = "",
}: WhisperProps) {
  return (
    <p className={`text-whisper ${className}`}>
      {children}
    </p>
  );
}