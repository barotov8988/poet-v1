import Layout from "@/components/Layout";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, BookOpen } from "lucide-react";

export default function BookDetail() {
  const { id } = useParams<{ id: string }>();
  const { data } = useAdmin();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const book = data.books.find((b) => b.id === id);

  if (!book) {
    return (
      <Layout>
        <section className="py-20 bg-background min-h-screen">
          <div className="container mx-auto px-4">
            <button
              onClick={() => navigate("/books")}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Books
            </button>
            <div className="text-center">
              <h1 className="text-3xl font-serif font-bold text-foreground mb-4">
                Book Not Found
              </h1>
              <p className="text-muted-foreground">
                The book you're looking for doesn't exist.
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
            onClick={() => navigate("/books")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Books
          </button>

          <article className="bg-white rounded-xl p-12 border border-border">
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-4">
                  {book.title}
                </h1>
                <p className="text-xl text-muted-foreground mb-2">
                  by {book.author}
                </p>
                <p className="text-sm text-muted-foreground">
                  Published: {book.publishDate}
                </p>
              </div>
              <BookOpen className="w-10 h-10 text-primary/40 flex-shrink-0" />
            </div>

            <div className="my-8 p-6 bg-secondary/50 rounded-lg">
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Description
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {book.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 my-8 p-6 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-muted-foreground">Author</p>
                <p className="text-lg font-semibold text-foreground">
                  {book.author}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Published</p>
                <p className="text-lg font-semibold text-foreground">
                  {book.publishDate}
                </p>
              </div>
            </div>

            {book.pdfUrl && (
              <div className="my-8 p-6 border-2 border-primary/30 rounded-lg bg-primary/5">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Download This Book
                </h3>
                <a
                  href={book.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Download className="w-5 h-5" />
                  Download PDF
                </a>
              </div>
            )}

            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Published in {book.publishDate}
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
                    onClick={() => navigate("/books")}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    More Books
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-12">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
              More Publications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.books
                .filter((b) => b.id !== id)
                .slice(0, 2)
                .map((relatedBook) => (
                  <button
                    key={relatedBook.id}
                    onClick={() => navigate(`/book/${relatedBook.id}`)}
                    className="bg-white rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300 text-left"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {relatedBook.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      by {relatedBook.author}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {relatedBook.description.substring(0, 80)}...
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
