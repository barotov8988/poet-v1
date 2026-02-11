import Layout from "@/components/Layout";
import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Play, Music, Clock } from "lucide-react";
import { useState } from "react";

export default function AudiobookDetail() {
  const { id } = useParams<{ id: string }>();
  const { data } = useAdmin();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);

  const audiobook = data.audiobooks.find((a) => a.id === id);

  if (!audiobook) {
    return (
      <Layout>
        <section className="py-20 bg-background min-h-screen">
          <div className="container mx-auto px-4">
            <button
              onClick={() => navigate("/audiobooks")}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Audiobooks
            </button>
            <div className="text-center">
              <h1 className="text-3xl font-serif font-bold text-foreground mb-4">
                Audiobook Not Found
              </h1>
              <p className="text-muted-foreground">
                The audiobook you're looking for doesn't exist.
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
            onClick={() => navigate("/audiobooks")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Audiobooks
          </button>

          <article className="bg-white rounded-xl p-12 border border-border">
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-4">
                  {audiobook.title}
                </h1>
                <p className="text-xl text-muted-foreground mb-2">
                  by {audiobook.author}
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  Duration: {audiobook.duration} minutes
                </div>
              </div>
              <Music className="w-10 h-10 text-primary/40 flex-shrink-0" />
            </div>

            <div className="my-8 p-6 bg-secondary/50 rounded-lg">
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Description
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {audiobook.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 my-8 p-6 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-muted-foreground">Author</p>
                <p className="text-lg font-semibold text-foreground">
                  {audiobook.author}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-lg font-semibold text-foreground">
                  {audiobook.duration} minutes
                </p>
              </div>
            </div>

            {audiobook.audioUrl && (
              <div className="my-8 p-6 border-2 border-primary/30 rounded-lg bg-primary/5">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Listen to Audiobook
                </h3>
                <div className="mb-4">
                  <audio
                    controls
                    className="w-full"
                    src={audiobook.audioUrl}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  >
                    Your browser does not support the audio element.
                  </audio>
                </div>
                <a
                  href={audiobook.audioUrl}
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Play className="w-5 h-5" />
                  Download Audio
                </a>
              </div>
            )}

            {!audiobook.audioUrl && (
              <div className="my-8 p-6 border-2 border-yellow-300 rounded-lg bg-yellow-50">
                <p className="text-yellow-800">
                  Audio file for this audiobook is not yet available.
                </p>
              </div>
            )}

            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Audiobook Length: {audiobook.duration} minutes
                  </p>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => navigate("/audiobooks")}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    More Audiobooks
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-12">
            <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
              More Audiobooks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.audiobooks
                .filter((a) => a.id !== id)
                .slice(0, 2)
                .map((relatedAudio) => (
                  <button
                    key={relatedAudio.id}
                    onClick={() => navigate(`/audiobook/${relatedAudio.id}`)}
                    className="bg-white rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300 text-left"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {relatedAudio.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      by {relatedAudio.author}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                      <Clock className="w-3 h-3" />
                      {relatedAudio.duration} minutes
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {relatedAudio.description.substring(0, 80)}...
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
