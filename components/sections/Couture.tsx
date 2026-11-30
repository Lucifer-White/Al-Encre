import EditorialService from "../editorial/EditorialService";

export default function Couture() {
  return (
    <EditorialService
      id="couture"
      eyebrow="Chapter I"
      title="Couture"
      description="
      A bridal wardrobe composed with quiet precision —
      where silhouette, texture, and movement become
      part of the emotional language of the day itself.
      "
      image="/images/couture/couture-editorial.avif"
    />
  );
}