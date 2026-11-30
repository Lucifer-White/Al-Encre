import EditorialService from "../editorial/EditorialService";

export default function Memory() {
  return (
    <EditorialService
      id="memory"
      eyebrow="Chapter III"
      title="Memory"
      description="
      Photography and film approached cinematically —
      preserving not only how the wedding appeared,
      but how it quietly felt.
      "
      image="/images/memory/memory-editorial.avif"
    />
  );
}