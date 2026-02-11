import Layout from "@/components/Layout";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Feather } from "lucide-react";

export default function PoemDetail() {
  const { id } = useParams<{ id: string }>();
  const { data } = useAdmin();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const poem = data.poems.find((p) => p.id === id);

  if (!poem) {
    return (
      <Layout>
        <section className="py-20 bg-background min-h-screen">
          <div className="container mx-auto px-4">
            <button
              onClick={() => navigate("/poems")}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Poems
            </button>
            <div className="text-center">
              <h1 className="text-3xl font-serif font-bold text-foreground mb-4">
                Poem Not Found
              </h1>
              <p className="text-muted-foreground">
                The poem you're looking for doesn't exist.
              </p>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-20 bg-background min-h-screen">
        <div className="container mx-auto px-4 max-w-3xl">
          <button
            onClick={() => navigate("/poems")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Poems
          </button>

          <article className="bg-white rounded-xl p-12 border border-border">
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-4">
                  {poem.title}
                </h1>
                <p className="text-lg text-muted-foreground">{poem.year}</p>
              </div>
              <Feather className="w-10 h-10 text-primary/40 flex-shrink-0" />
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-wrap text-lg leading-relaxed text-foreground mb-8">
                {poem.text}
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Published in {poem.year}
                  </p>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => window.print()}
                    className="px-6 py-2 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
                  >
                    Print
                  </button>
                  <button
                    onClick={() => navigate("/poems")}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    More Poems
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-12">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
              Related Poems
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.poems
                .filter((p) => p.id !== id)
                .slice(0, 2)
                .map((relatedPoem) => (
                  <button
                    key={relatedPoem.id}
                    onClick={() => navigate(`/poem/${relatedPoem.id}`)}
                    className="bg-white rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300 text-left"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {relatedPoem.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {relatedPoem.year}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {relatedPoem.text.substring(0, 100)}...
                    </p>
                  </button>
                ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
