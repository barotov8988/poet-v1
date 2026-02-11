import Layout from "@/components/Layout";
import { Download, BookOpen } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useNavigate } from "react-router-dom";

export default function Books() {
  const { data } = useAdmin();
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Layout>
      <section className="py-20 bg-gradient-to-b from-[#EBE4D3] to-[#E1D5C3] relative overflow-hidden">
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
              {t("publishedBooks")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              {t("publishedBooksDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {data.books.map((book, i) => (
              <div
                key={book.id}
                className="bg-white rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${(i % 4) * 100}ms` }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
                  <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-80 md:h-full flex items-center justify-center border border-primary/20">
                    <BookOpen className="w-20 h-20 text-primary/30" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <h2 className="text-3xl font-serif font-bold text-foreground mb-2">
                        {book.title}
                      </h2>
                      <p className="text-sm text-muted-foreground mb-1">
                        by {book.author}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Published in {book.publishDate}
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {book.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-3">
                      {book.pdfUrl ? (
                        <a
                          href={book.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          {t("downloadPDF")}
                        </a>
                      ) : (
                        <button
                          disabled
                          className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed"
                        >
                          <Download className="w-4 h-4" />
                          {t("downloadPDF")}
                        </button>
                      )}
                      <button
                        onClick={() => navigate(`/book/${book.id}`)}
                        className="flex items-center justify-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
                      >
                        <BookOpen className="w-4 h-4" />
                        {t("readOnline")}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {data.books.length === 0 && (
            <div className="mt-16 p-12 bg-white rounded-xl border-2 border-dashed border-primary/30 text-center">
              <p className="text-lg text-muted-foreground mb-4">
                📚 No books yet
              </p>
              <p className="text-muted-foreground">
                Use the admin panel to add books to your collection.
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
