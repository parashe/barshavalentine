import SafeImage from "../SafeImage";

type GalleryPageProps = {
  singleImages: string[];
  togetherImages: string[];
  onNext?: () => void;
};

export default function GalleryPage({ singleImages, togetherImages, onNext }: GalleryPageProps) {
  const allImages = [...singleImages, ...togetherImages];

  return (
    <section id="gallery" className="relative py-20 md:py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="section-label text-center mb-4">Our Moments</p>
        <div className="section-divider-heart mb-12" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {allImages.map((filename) => (
            <div
              key={filename}
              className="aspect-square rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow ornate-frame border border-[var(--valentine-blush)]"
            >
              <SafeImage
                filename={filename}
                alt="Our moment"
                className="w-full h-full object-cover"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
