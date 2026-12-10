import GalleryStrip from "../GalleryStrip";

export default function GallerySection({ images, alt }: { images: string[]; alt: string }) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">See it up close</h2>
      <GalleryStrip images={images} alt={alt} />
    </div>
  );
}
