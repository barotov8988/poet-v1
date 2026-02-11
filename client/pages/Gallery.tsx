import Layout from "@/components/Layout";
import { Image as ImageIcon } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useState } from "react";
import GalleryModal from "@/components/GalleryModal";
import { GalleryPhoto } from "@/context/AdminContext";

export default function Gallery() {
  const { data } = useAdmin();
  const { t } = useTranslation();
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const filteredPhotos = data.galleryPhotos;

  const handlePhotoClick = (photo: GalleryPhoto) => {
    setSelectedPhoto(photo);
  };

  const handleNavigate = (index: number) => {
    setSelectedPhoto(filteredPhotos[index]);
  };

  return (
    <Layout>
      <section className="py-20 bg-gradient-to-b from-[#D9CCBA] to-[#CFB9AA] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/7002678/pexels-photo-7002678.jpeg')",
            backgroundSize: "cover",
            backgroundAttachment: "fixed",
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-4">
              {t("photoGallery")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {t("photoGalleryDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredPhotos.map((photo, i) => (
              <div
                key={photo.id}
                className="group relative overflow-hidden rounded-xl border border-border hover:border-primary/50 cursor-pointer transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${(i % 3) * 100}ms` }}
                onClick={() => handlePhotoClick(photo)}
              >
                <div className="bg-gradient-to-br from-primary/15 to-accent/15 aspect-square flex items-center justify-center overflow-hidden">
                  {photo.imageUrl ? (
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  ) : (
                    <ImageIcon className="w-16 h-16 text-primary/30 group-hover:text-primary/50 transition-colors" />
                  )}
                </div>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="px-6 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors">
                    {t("view")}
                  </button>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-semibold">{photo.title}</p>
                  <p className="text-white/70 text-sm capitalize">
                    {photo.category}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredPhotos.length === 0 && (
            <div className="mt-16 p-12 bg-white rounded-xl border-2 border-dashed border-primary/30 text-center">
              <p className="text-lg text-muted-foreground mb-4">
                🖼️ No photos in this category
              </p>
              <p className="text-muted-foreground">
                Use the admin panel to add photos to your gallery.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Gallery Modal */}
      <GalleryModal
        photos={filteredPhotos}
        selectedPhoto={selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
        onNavigate={handleNavigate}
      />
    </Layout>
  );
}
