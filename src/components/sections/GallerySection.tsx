import { useState } from "react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop",
    alt: "أريكة فاخرة",
    category: "أرائك",
  },
  {
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&h=400&fit=crop",
    alt: "غرفة معيشة",
    category: "غرف معيشة",
  },
  {
    src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=400&fit=crop",
    alt: "ستائر أنيقة",
    category: "ستائر",
  },
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop",
    alt: "غرفة نوم",
    category: "غرف نوم",
  },
  {
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop",
    alt: "تفاصيل أريكة",
    category: "تفاصيل",
  },
  {
    src: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&h=400&fit=crop",
    alt: "ديكور منزلي",
    category: "ديكور",
  },
];

interface GallerySectionProps {
  showAll?: boolean;
}

export function GallerySection({ showAll = false }: GallerySectionProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const displayImages = showAll ? galleryImages : galleryImages.slice(0, 6);

  return (
    <section className="py-20 bg-cream">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-secondary text-primary rounded-full text-sm font-medium mb-4">
            معرض الأعمال
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            من أعمالنا السابقة
          </h2>
          <p className="text-muted-foreground">
            نفخر بتقديم أفضل الأعمال لعملائنا الكرام، تصفح معرض صورنا لترى جودة أعمالنا
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 bg-gold text-foreground text-sm rounded-full mb-2">
                  {image.category}
                </span>
                <h3 className="text-primary-foreground font-bold">{image.alt}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        {!showAll && (
          <div className="text-center mt-12">
            <Button variant="hero" size="lg" asChild>
              <Link to="/gallery">عرض جميع الأعمال</Link>
            </Button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 left-4 text-primary-foreground hover:text-gold transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage.replace("w=600&h=400", "w=1200&h=800")}
            alt="عرض مكبر"
            className="max-w-full max-h-[90vh] rounded-2xl shadow-lg"
          />
        </div>
      )}
    </section>
  );
}
