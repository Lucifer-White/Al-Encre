type EditorialLayoutProps = {
  image: React.ReactNode;
  content: React.ReactNode;
};

export default function EditorialLayout({
  image,
  content,
}: EditorialLayoutProps) {
  return (
    <div
      className="
        max-w-6xl mx-auto px-6
        grid md:grid-cols-2
        gap-16 md:gap-20
        items-center
      "
    >
      {image}
      {content}
    </div>
  );
}