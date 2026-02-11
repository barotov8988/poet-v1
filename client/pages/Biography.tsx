import Layout from "@/components/Layout";
import { Quote, Download } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useState } from "react";

export default function Biography() {
  const { data } = useAdmin();
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <Layout>
      {/* Hero Section with Portrait */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/20 py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight mb-6">
                {t("biographyLegacy")}
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                {t("biographyLegacyDesc")}
              </p>
              {data.books.length > 0 && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#books"
                    className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 inline-block"
                  >
                    View Publications
                  </a>
                  <a
                    href="#gallery"
                    className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all duration-300 inline-block"
                  >
                    View Gallery
                  </a>
                </div>
              )}
            </div>

            {data.heroSection.portraitFile && (
              <div className="animate-fade-in hidden md:block">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl"></div>
                  <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-xl">
                    <img
                      src={data.heroSection.portraitFile}
                      alt="Poet Portrait"
                      className="w-full h-full object-cover aspect-square"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Biography Section */}
          <div className="mb-20">
            <div className="bg-white rounded-xl p-8 md:p-12 border border-border animate-fade-in shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="prose prose-lg max-w-none text-foreground">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-8">
                  Life & Legacy
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-wrap">
                  {data.biography}
                </p>
              </div>
            </div>
          </div>

          {/* Photo Gallery Section */}
          {data.galleryPhotos.length > 0 && (
            <div className="mb-20" id="gallery">
              <h2 className="text-4xl font-serif font-bold text-foreground mb-12">
                {t("gallery")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {data.galleryPhotos.map((photo, i) => (
                  <div
                    key={photo.id}
                    className="group relative rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer animate-slide-up"
                    style={{ animationDelay: `${(i % 3) * 100}ms` }}
                    onClick={() =>
                      setSelectedImage(
                        photo.imageUrl || photo.imageFile || null,
                      )
                    }
                  >
                    <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/20 aspect-square">
                      {(photo.imageUrl || photo.imageFile) && (
                        <img
                          src={photo.imageUrl || photo.imageFile}
                          alt={photo.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display =
                              "none";
                          }}
                        />
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end justify-start p-6">
                        <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h3 className="font-semibold text-lg">
                            {photo.title}
                          </h3>
                          {photo.category && (
                            <p className="text-sm text-white/80 capitalize">
                              {photo.category}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Fullscreen Image Viewer */}
              {selectedImage && (
                <div
                  className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in"
                  onClick={() => setSelectedImage(null)}
                >
                  <div
                    className="relative max-w-4xl w-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={selectedImage}
                      alt="Full size"
                      className="w-full h-auto rounded-xl"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                    <button
                      onClick={() => setSelectedImage(null)}
                      className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors text-white text-2xl"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Timeline Section */}
          {data.timelineEvents.length > 0 && (
            <div className="mb-20">
              <h2 className="text-4xl font-serif font-bold text-foreground mb-12">
                {t("timeline")}
              </h2>
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-primary/20 hidden md:block"></div>

                <div className="space-y-8 md:space-y-12">
                  {data.timelineEvents
                    .sort((a, b) => a.year - b.year)
                    .map((event, i) => (
                      <div
                        key={event.id}
                        className="relative flex flex-col md:flex-row gap-8 md:gap-12 md:pl-16 animate-slide-up"
                        style={{ animationDelay: `${(i % 4) * 100}ms` }}
                      >
                        {/* Timeline Dot */}
                        <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block -translate-x-1.5"></div>

                        {/* Content Card */}
                        <div className="flex-1 bg-white rounded-xl p-6 md:p-8 border border-border shadow-sm hover:shadow-md transition-all duration-300">
                          <p className="text-lg font-semibold text-primary font-serif">
                            {event.year}
                          </p>
                          <h3 className="text-2xl font-serif font-bold text-foreground mt-2">
                            {event.title}
                          </h3>
                          <p className="text-muted-foreground mt-3 leading-relaxed">
                            {event.description}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* Notable Quotes Section */}
          {data.quotes.length > 0 && (
            <div className="mb-20">
              <h2 className="text-4xl font-serif font-bold text-foreground mb-12">
                {t("notableQuotes")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.quotes.map((quote, i) => (
                  <div
                    key={quote.id}
                    className="bg-gradient-to-br from-white to-background/50 rounded-xl p-8 border border-border/50 hover:border-primary/30 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between animate-slide-up"
                    style={{ animationDelay: `${(i % 2) * 100}ms` }}
                  >
                    <div>
                      <Quote className="w-8 h-8 text-primary/20 mb-4" />
                      <p className="text-xl font-serif text-foreground italic leading-relaxed">
                        "{quote.text}"
                      </p>
                    </div>
                    {quote.attribution && (
                      <p className="text-sm text-primary font-semibold mt-6 pt-4 border-t border-border/30">
                        — {quote.attribution}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admin Info Section */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl border border-primary/20 p-8 md:p-12 text-center">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
              Manage This Page
            </h3>
            <p className="text-lg text-muted-foreground mb-2">
              All biography content, photos, timeline events, and quotes are
              fully manageable from the admin panel.
            </p>
            <p className="text-muted-foreground">
              Upload portraits, edit biography text, update photos in the
              gallery, and customize timeline events without any code changes.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
