import { X, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { GalleryPhoto } from "@/context/AdminContext";

interface GalleryModalProps {
  photos: GalleryPhoto[];
  selectedPhoto: GalleryPhoto | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function GalleryModal({
  photos,
  selectedPhoto,
  onClose,
  onNavigate,
}: GalleryModalProps) {
  if (!selectedPhoto) return null;

  const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id);

  const handlePrevious = () => {
    const newIndex = currentIndex === 0 ? photos.length - 1 : currentIndex - 1;
    onNavigate(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex === photos.length - 1 ? 0 : currentIndex + 1;
    onNavigate(newIndex);
  };

  const handleDownload = () => {
    if (selectedPhoto.imageUrl) {
      const link = document.createElement("a");
      link.href = selectedPhoto.imageUrl;
      link.download = selectedPhoto.title || "photo";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="relative max-w-4xl w-full bg-black rounded-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Image Container */}
        <div className="relative bg-gradient-to-br from-gray-900 to-black aspect-video flex items-center justify-center">
          {selectedPhoto.imageUrl ? (
            <img
              src={selectedPhoto.imageUrl}
              alt={selectedPhoto.title}
              className="max-w-full max-h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          ) : (
            <div className="text-white text-center">
              <p className="text-lg opacity-50">Image not available</p>
              <p className="text-sm opacity-40 mt-2">
                Add an image URL in the admin panel
              </p>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={handlePrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Photo Information */}
        <div className="bg-black/60 backdrop-blur p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-grow">
              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                {selectedPhoto.title}
              </h3>
              <p className="text-white/70 capitalize mb-2">
                Category: {selectedPhoto.category}
              </p>
              <p className="text-white/50 text-sm">
                {currentIndex + 1} of {photos.length}
              </p>
            </div>
            {selectedPhoto.imageUrl && (
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-white"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
