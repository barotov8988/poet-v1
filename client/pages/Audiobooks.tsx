import Layout from "@/components/Layout";
import { Music, Download, Play } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useNavigate } from "react-router-dom";

export default function Audiobooks() {
  const { data } = useAdmin();
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Layout>
      <section className="py-20 bg-gradient-to-b from-[#E1D5C3] to-[#D9CCBA] relative overflow-hidden">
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
              {t("audiobooksNarrations")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {t("audiobooksNarrationsDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.audiobooks.map((audio, i) => (
              <div
                key={audio.id}
                className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-all duration-300 flex flex-col animate-slide-up"
                style={{ animationDelay: `${(i % 6) * 50}ms` }}
              >
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-40 flex items-center justify-center mb-6 border border-primary/20">
                  <Music className="w-12 h-12 text-primary/30" />
                </div>
                <h2 className="text-xl font-serif font-bold text-foreground mb-2">
                  {audio.title}
                </h2>
                <p className="text-sm text-muted-foreground mb-1">
                  by {audio.author}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  Duration: {audio.duration} minutes
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {audio.description}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(`/audiobook/${audio.id}`)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    {t("listen")}
                  </button>
                  {audio.audioUrl ? (
                    <a
                      href={audio.audioUrl}
                      download
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      {t("download")}
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-500 rounded-lg cursor-not-allowed"
                    >
                      <Download className="w-4 h-4" />
                      {t("download")}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {data.audiobooks.length === 0 && (
            <div className="mt-16 p-12 bg-white rounded-xl border-2 border-dashed border-primary/30 text-center">
              <p className="text-lg text-muted-foreground mb-4">
                🎵 No audiobooks yet
              </p>
              <p className="text-muted-foreground">
                Use the admin panel to add audiobooks to your collection.
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
