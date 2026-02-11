import Layout from "@/components/Layout";
import { Feather } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useNavigate } from "react-router-dom";

export default function Poems() {
  const { data } = useAdmin();
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Layout>
      <section className="py-20 bg-gradient-to-b from-[#F5F1E3] to-[#EBE4D3] relative overflow-hidden">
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
              {t("poetryCollection")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {t("poetryCollectionDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.poems.map((poem, i) => (
              <div
                key={poem.id}
                className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${(i % 6) * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-serif font-bold text-foreground">
                      {poem.title}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {poem.year}
                    </p>
                  </div>
                  <Feather className="w-6 h-6 text-primary/40" />
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {poem.text.substring(0, 150)}...
                </p>
                <button
                  onClick={() => navigate(`/poem/${poem.id}`)}
                  className="text-primary font-semibold hover:text-primary/80 transition-colors"
                >
                  {t("readFullPoem")} →
                </button>
              </div>
            ))}
          </div>

          {data.poems.length === 0 && (
            <div className="mt-16 p-12 bg-white rounded-xl border-2 border-dashed border-primary/30 text-center">
              <p className="text-lg text-muted-foreground mb-4">
                🎨 No poems yet
              </p>
              <p className="text-muted-foreground">
                Use the admin panel to add poems to your collection.
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
