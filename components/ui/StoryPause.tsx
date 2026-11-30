import Section from "../layout/Section";

type StoryPauseProps = {
  id: string;
  children: React.ReactNode;
};

export default function StoryPause({
  id,
  children,
}: StoryPauseProps) {
  return (
    <Section
      id={id}
      className="bg-bg transition-colors duration-500"
    >
      <div className="max-w-3xl mx-auto px-6 py-32 text-center">
        <p className="text-whisper">
          {children}
        </p>
      </div>
    </Section>
  );
}