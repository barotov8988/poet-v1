import { useAdmin } from "@/context/AdminContext";
import { useTranslation } from "@/context/I18nContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import FileUploadInput from "@/components/FileUploadInput";
import FilePreviewManager from "@/components/FilePreviewManager";
import {
  BookOpen,
  Music,
  Image,
  FileText,
  Quote,
  LogOut,
  X,
  Plus,
  Trash2,
  Edit,
  Clock,
  Sparkles,
} from "lucide-react";

export default function AdminDashboard() {
  const {
    isAuthenticated,
    adminLogout,
    data,
    addPoem,
    updatePoem,
    deletePoem,
    addBook,
    updateBook,
    deleteBook,
    addAudiobook,
    updateAudiobook,
    deleteAudiobook,
    addPhoto,
    updatePhoto,
    deletePhoto,
    addQuote,
    updateQuote,
    deleteQuote,
    addTimelineEvent,
    updateTimelineEvent,
    deleteTimelineEvent,
    updateBiography,
    updateHeroSection,
  } = useAdmin();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    | "hero"
    | "poems"
    | "books"
    | "audiobooks"
    | "gallery"
    | "timeline"
    | "quotes"
    | "biography"
  >("hero");
  const [editingForm, setEditingForm] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  if (!isAuthenticated) {
    navigate("/admin");
    return null;
  }

  const handleLogout = () => {
    adminLogout();
    navigate("/admin");
  };

  const handleEditPoem = (poem: any) => {
    setEditingForm({
      title: poem.title,
      text: poem.text,
      year: poem.year.toString(),
    });
    setEditingId(poem.id);
    setShowForm(true);
  };

  const handleEditBook = (book: any) => {
    setEditingForm({
      title: book.title,
      author: book.author,
      description: book.description,
      publishDate: book.publishDate,
      pdfUrl: book.pdfUrl || "",
      pdfFile: book.pdfFile || "",
      pdfFileName: book.pdfFileName || "",
      pdfFileSize: book.pdfFileSize || 0,
    });
    setEditingId(book.id);
    setShowForm(true);
  };

  const handleEditAudiobook = (audio: any) => {
    setEditingForm({
      title: audio.title,
      author: audio.author,
      description: audio.description,
      duration: audio.duration.toString(),
      audioUrl: audio.audioUrl || "",
      audioFile: audio.audioFile || "",
      audioFileName: audio.audioFileName || "",
      audioFileSize: audio.audioFileSize || 0,
    });
    setEditingId(audio.id);
    setShowForm(true);
  };

  const handleEditPhoto = (photo: any) => {
    setEditingForm({
      title: photo.title,
      category: photo.category,
      imageUrl: photo.imageUrl || "",
      imageFile: photo.imageFile || "",
      imageFileName: photo.imageFileName || "",
      imageFileSize: photo.imageFileSize || 0,
    });
    setEditingId(photo.id);
    setShowForm(true);
  };

  const handleEditQuote = (quote: any) => {
    setEditingForm({
      text: quote.text,
      attribution: quote.attribution || "",
    });
    setEditingId(quote.id);
    setShowForm(true);
  };

  const handleEditTimelineEvent = (event: any) => {
    setEditingForm({
      year: event.year.toString(),
      title: event.title,
      description: event.description,
    });
    setEditingId(event.id);
    setShowForm(true);
  };

  const handleAddPoem = () => {
    if (editingForm.title && editingForm.text) {
      if (editingId) {
        updatePoem(editingId, {
          id: editingId,
          title: editingForm.title,
          text: editingForm.text,
          year: parseInt(editingForm.year) || new Date().getFullYear(),
        });
        toast.success("Poem updated successfully");
      } else {
        addPoem({
          id: "",
          title: editingForm.title,
          text: editingForm.text,
          year: parseInt(editingForm.year) || new Date().getFullYear(),
        });
        toast.success("Poem added successfully");
      }
      setEditingForm({});
      setShowForm(false);
      setEditingId(null);
    }
  };

  const handleAddBook = () => {
    if (editingForm.title && editingForm.author) {
      const bookData = {
        id: editingId || "",
        title: editingForm.title,
        author: editingForm.author,
        description: editingForm.description || "",
        publishDate:
          editingForm.publishDate || new Date().getFullYear().toString(),
        pdfUrl: editingForm.pdfUrl || "",
        pdfFile: editingForm.pdfFile || undefined,
        pdfFileName: editingForm.pdfFileName || undefined,
        pdfFileSize: editingForm.pdfFileSize || undefined,
      };

      if (editingId) {
        updateBook(editingId, bookData);
        toast.success("Book updated successfully");
      } else {
        addBook(bookData);
        toast.success("Book added successfully");
      }
      setEditingForm({});
      setShowForm(false);
      setEditingId(null);
    }
  };

  const handleAddAudiobook = () => {
    if (editingForm.title && editingForm.author) {
      const audiobookData = {
        id: editingId || "",
        title: editingForm.title,
        author: editingForm.author,
        description: editingForm.description || "",
        duration: parseInt(editingForm.duration) || 45,
        audioUrl: editingForm.audioUrl || "",
        audioFile: editingForm.audioFile || undefined,
        audioFileName: editingForm.audioFileName || undefined,
        audioFileSize: editingForm.audioFileSize || undefined,
      };

      if (editingId) {
        updateAudiobook(editingId, audiobookData);
        toast.success("Audiobook updated successfully");
      } else {
        addAudiobook(audiobookData);
        toast.success("Audiobook added successfully");
      }
      setEditingForm({});
      setShowForm(false);
      setEditingId(null);
    }
  };

  const handleAddPhoto = () => {
    if (editingForm.title) {
      const photoData = {
        id: editingId || "",
        title: editingForm.title,
        category: editingForm.category || "all",
        imageUrl: editingForm.imageUrl || "",
        imageFile: editingForm.imageFile || undefined,
        imageFileName: editingForm.imageFileName || undefined,
        imageFileSize: editingForm.imageFileSize || undefined,
      };

      if (editingId) {
        updatePhoto(editingId, photoData);
        toast.success("Photo updated successfully");
      } else {
        addPhoto(photoData);
        toast.success("Photo added successfully");
      }
      setEditingForm({});
      setShowForm(false);
      setEditingId(null);
    }
  };

  const handleAddQuote = () => {
    if (editingForm.text) {
      if (editingId) {
        updateQuote(editingId, {
          id: editingId,
          text: editingForm.text,
          attribution: editingForm.attribution || "",
        });
        toast.success("Quote updated successfully");
      } else {
        addQuote({
          id: "",
          text: editingForm.text,
          attribution: editingForm.attribution || "",
        });
        toast.success("Quote added successfully");
      }
      setEditingForm({});
      setShowForm(false);
      setEditingId(null);
    }
  };

  const handleAddTimelineEvent = () => {
    if (editingForm.title && editingForm.year) {
      if (editingId) {
        updateTimelineEvent(editingId, {
          id: editingId,
          year: parseInt(editingForm.year),
          title: editingForm.title,
          description: editingForm.description || "",
        });
        toast.success("Timeline event updated successfully");
      } else {
        addTimelineEvent({
          id: "",
          year: parseInt(editingForm.year),
          title: editingForm.title,
          description: editingForm.description || "",
        });
        toast.success("Timeline event added successfully");
      }
      setEditingForm({});
      setShowForm(false);
      setEditingId(null);
    }
  };

  const handleUpdateBiography = () => {
    if (editingForm.biography) {
      updateBiography(editingForm.biography);
      toast.success("Biography updated successfully");
      setEditingForm({});
      setShowForm(false);
    }
  };

  const tabs = [
    {
      id: "hero",
      label: "Hero Section",
      icon: Sparkles,
      count: 1,
    },
    {
      id: "poems",
      label: t("poems"),
      icon: BookOpen,
      count: data.poems.length,
    },
    {
      id: "books",
      label: t("books"),
      icon: FileText,
      count: data.books.length,
    },
    {
      id: "audiobooks",
      label: t("audiobooks"),
      icon: Music,
      count: data.audiobooks.length,
    },
    {
      id: "gallery",
      label: t("gallery"),
      icon: Image,
      count: data.galleryPhotos.length,
    },
    {
      id: "timeline",
      label: t("timeline"),
      icon: Clock,
      count: data.timelineEvents.length,
    },
    {
      id: "quotes",
      label: t("notableQuotes"),
      icon: Quote,
      count: data.quotes.length,
    },
    {
      id: "biography",
      label: "Biography",
      icon: FileText,
      count: 1,
    },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <div className="w-64 bg-primary text-primary-foreground p-6 overflow-y-auto">
        <h1 className="text-2xl font-serif font-bold mb-8">{t("admin")}</h1>

        <nav className="space-y-2 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary-foreground text-primary"
                    : "hover:bg-primary/80"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="flex-grow text-left">{tab.label}</span>
                <span className="text-xs bg-primary-foreground/20 px-2 py-1 rounded">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/80 transition-colors border-t border-primary/30 pt-4 mt-8"
        >
          <LogOut className="w-5 h-5" />
          <span>{t("logout")}</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-serif font-bold text-foreground">
              {tabs.find((t) => t.id === activeTab)?.label}
            </h2>
            {!showForm && activeTab !== "biography" && activeTab !== "hero" && (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                <Plus className="w-5 h-5" />
                {t("add")}
              </button>
            )}
          </div>

          {/* Add Form */}
          {showForm && (
            <div className="bg-white rounded-xl border border-border p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-foreground">
                  {editingId ? "Edit" : "Add New"}{" "}
                  {tabs.find((t) => t.id === activeTab)?.label}
                </h3>
                <button
                  onClick={() => {
                    setShowForm(false);
                    setEditingForm({});
                    setEditingId(null);
                  }}
                  className="p-2 hover:bg-secondary rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {activeTab === "poems" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("poemTitle")}
                      </label>
                      <input
                        type="text"
                        value={editingForm.title || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            title: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("poemText")}
                      </label>
                      <textarea
                        value={editingForm.text || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            text: e.target.value,
                          })
                        }
                        rows={6}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("poemYear")}
                      </label>
                      <input
                        type="number"
                        value={editingForm.year || new Date().getFullYear()}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            year: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <button
                      onClick={handleAddPoem}
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      {t("save")}
                    </button>
                  </>
                )}

                {activeTab === "books" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("bookTitle")}
                      </label>
                      <input
                        type="text"
                        value={editingForm.title || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            title: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("author")}
                      </label>
                      <input
                        type="text"
                        value={editingForm.author || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            author: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("description")}
                      </label>
                      <textarea
                        value={editingForm.description || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            description: e.target.value,
                          })
                        }
                        rows={4}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("publishDate")}
                      </label>
                      <input
                        type="text"
                        value={editingForm.publishDate || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            publishDate: e.target.value,
                          })
                        }
                        placeholder="e.g., 2024"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        PDF URL (optional)
                      </label>
                      <input
                        type="url"
                        value={editingForm.pdfUrl || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            pdfUrl: e.target.value,
                          })
                        }
                        placeholder="https://example.com/book.pdf"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      {editingForm.pdfFile && editingForm.pdfFileName ? (
                        <FilePreviewManager
                          type="pdf"
                          fileName={editingForm.pdfFileName}
                          fileData={editingForm.pdfFile}
                          onRemove={() =>
                            setEditingForm({
                              ...editingForm,
                              pdfFile: undefined,
                              pdfFileName: undefined,
                              pdfFileSize: undefined,
                            })
                          }
                          showPreview={true}
                        />
                      ) : (
                        <FileUploadInput
                          label="Upload PDF File (optional)"
                          accept=".pdf"
                          onChange={(base64) => {
                            if (base64) {
                              const filename =
                                editingForm.pdfFileName ||
                                `book-${editingForm.title || "unknown"}.pdf`;
                              setEditingForm({
                                ...editingForm,
                                pdfFile: base64,
                                pdfFileName: filename,
                                pdfFileSize: base64.length,
                              });
                            }
                          }}
                          maxSizeMB={50}
                        />
                      )}
                    </div>
                    <button
                      onClick={handleAddBook}
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      {t("save")}
                    </button>
                  </>
                )}

                {activeTab === "audiobooks" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("bookTitle")}
                      </label>
                      <input
                        type="text"
                        value={editingForm.title || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            title: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("author")}
                      </label>
                      <input
                        type="text"
                        value={editingForm.author || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            author: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("description")}
                      </label>
                      <textarea
                        value={editingForm.description || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            description: e.target.value,
                          })
                        }
                        rows={4}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Duration (minutes)
                      </label>
                      <input
                        type="number"
                        value={editingForm.duration || "45"}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            duration: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Audio URL (optional)
                      </label>
                      <input
                        type="url"
                        value={editingForm.audioUrl || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            audioUrl: e.target.value,
                          })
                        }
                        placeholder="https://example.com/audio.mp3"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      {editingForm.audioFile && editingForm.audioFileName ? (
                        <FilePreviewManager
                          type="audio"
                          fileName={editingForm.audioFileName}
                          fileData={editingForm.audioFile}
                          onRemove={() =>
                            setEditingForm({
                              ...editingForm,
                              audioFile: undefined,
                              audioFileName: undefined,
                              audioFileSize: undefined,
                            })
                          }
                          showPreview={true}
                        />
                      ) : (
                        <FileUploadInput
                          label="Upload Audio File (optional)"
                          accept=".mp3,.wav,.m4a,.flac,.aac,.wma"
                          onChange={(base64) => {
                            if (base64) {
                              const filename =
                                editingForm.audioFileName ||
                                `audiobook-${editingForm.title || "unknown"}.mp3`;
                              setEditingForm({
                                ...editingForm,
                                audioFile: base64,
                                audioFileName: filename,
                                audioFileSize: base64.length,
                              });
                            }
                          }}
                          maxSizeMB={100}
                        />
                      )}
                    </div>
                    <button
                      onClick={handleAddAudiobook}
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      {t("save")}
                    </button>
                  </>
                )}

                {activeTab === "gallery" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t("addPhoto")}
                      </label>
                      <input
                        type="text"
                        value={editingForm.title || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            title: e.target.value,
                          })
                        }
                        placeholder="Photo title"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Category
                      </label>
                      <select
                        value={editingForm.category || "all"}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            category: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="all">All</option>
                        <option value="portraits">Portraits</option>
                        <option value="events">Events</option>
                        <option value="nature">Nature</option>
                        <option value="studio">Studio</option>
                        <option value="travel">Travel</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Image URL (optional)
                      </label>
                      <input
                        type="url"
                        value={editingForm.imageUrl || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            imageUrl: e.target.value,
                          })
                        }
                        placeholder="https://example.com/image.jpg"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      {editingForm.imageFile && editingForm.imageFileName ? (
                        <FilePreviewManager
                          type="image"
                          fileName={editingForm.imageFileName}
                          fileData={editingForm.imageFile}
                          onRemove={() =>
                            setEditingForm({
                              ...editingForm,
                              imageFile: undefined,
                              imageFileName: undefined,
                              imageFileSize: undefined,
                            })
                          }
                          showPreview={true}
                        />
                      ) : (
                        <FileUploadInput
                          label="Upload Image File (optional)"
                          accept=".jpg,.jpeg,.png,.gif,.webp,.svg"
                          onChange={(base64) => {
                            if (base64) {
                              const filename =
                                editingForm.imageFileName ||
                                `photo-${editingForm.title || "unknown"}.jpg`;
                              setEditingForm({
                                ...editingForm,
                                imageFile: base64,
                                imageFileName: filename,
                                imageFileSize: base64.length,
                              });
                            }
                          }}
                          maxSizeMB={20}
                        />
                      )}
                    </div>
                    <button
                      onClick={handleAddPhoto}
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      {t("save")}
                    </button>
                  </>
                )}

                {activeTab === "quotes" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Quote Text
                      </label>
                      <textarea
                        value={editingForm.text || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            text: e.target.value,
                          })
                        }
                        rows={4}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Attribution (optional)
                      </label>
                      <input
                        type="text"
                        value={editingForm.attribution || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            attribution: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <button
                      onClick={handleAddQuote}
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      {t("save")}
                    </button>
                  </>
                )}

                {activeTab === "timeline" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Year
                      </label>
                      <input
                        type="number"
                        value={editingForm.year || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            year: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Title
                      </label>
                      <input
                        type="text"
                        value={editingForm.title || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            title: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Description
                      </label>
                      <textarea
                        value={editingForm.description || ""}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            description: e.target.value,
                          })
                        }
                        rows={4}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <button
                      onClick={handleAddTimelineEvent}
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      {t("save")}
                    </button>
                  </>
                )}

                {activeTab === "biography" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Biography Text
                      </label>
                      <textarea
                        value={editingForm.biography || data.biography}
                        onChange={(e) =>
                          setEditingForm({
                            ...editingForm,
                            biography: e.target.value,
                          })
                        }
                        rows={10}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <button
                      onClick={handleUpdateBiography}
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      {t("save")}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Content List */}
          <div className="space-y-4">
            {activeTab === "poems" &&
              data.poems.map((poem) => (
                <div
                  key={poem.id}
                  className="bg-white rounded-xl border border-border p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-grow">
                      <h3 className="text-lg font-semibold text-foreground">
                        {poem.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {poem.year}
                      </p>
                      <p className="text-muted-foreground mt-3">
                        {poem.text.substring(0, 100)}...
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditPoem(poem)}
                        className="p-2 hover:bg-secondary rounded-lg"
                      >
                        <Edit className="w-5 h-5 text-primary" />
                      </button>
                      <button
                        onClick={() => {
                          deletePoem(poem.id);
                          toast.success("Poem deleted successfully");
                        }}
                        className="p-2 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

            {activeTab === "books" &&
              data.books.map((book) => (
                <div
                  key={book.id}
                  className="bg-white rounded-xl border border-border p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-grow">
                      <h3 className="text-lg font-semibold text-foreground">
                        {book.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        by {book.author}
                      </p>
                      <p className="text-muted-foreground mt-2">
                        {book.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Published: {book.publishDate}
                      </p>
                      {book.pdfUrl && (
                        <p className="text-xs text-primary mt-2 truncate">
                          📄 PDF:{" "}
                          <a
                            href={book.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-primary/80"
                          >
                            {book.pdfUrl}
                          </a>
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleEditBook(book)}
                        className="p-2 hover:bg-secondary rounded-lg"
                      >
                        <Edit className="w-5 h-5 text-primary" />
                      </button>
                      <button
                        onClick={() => {
                          deleteBook(book.id);
                          toast.success("Book deleted successfully");
                        }}
                        className="p-2 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>
                  {book.pdfFile && book.pdfFileName && (
                    <FilePreviewManager
                      type="pdf"
                      fileName={book.pdfFileName}
                      fileData={book.pdfFile}
                      showPreview={false}
                    />
                  )}
                </div>
              ))}

            {activeTab === "audiobooks" &&
              data.audiobooks.map((audio) => (
                <div
                  key={audio.id}
                  className="bg-white rounded-xl border border-border p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-grow">
                      <h3 className="text-lg font-semibold text-foreground">
                        {audio.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        by {audio.author}
                      </p>
                      <p className="text-muted-foreground mt-2">
                        {audio.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Duration: {audio.duration} minutes
                      </p>
                      {audio.audioUrl && (
                        <p className="text-xs text-primary mt-2 truncate">
                          🎵 Audio:{" "}
                          <a
                            href={audio.audioUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-primary/80"
                          >
                            {audio.audioUrl}
                          </a>
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleEditAudiobook(audio)}
                        className="p-2 hover:bg-secondary rounded-lg"
                      >
                        <Edit className="w-5 h-5 text-primary" />
                      </button>
                      <button
                        onClick={() => {
                          deleteAudiobook(audio.id);
                          toast.success("Audiobook deleted successfully");
                        }}
                        className="p-2 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>
                  {audio.audioFile && audio.audioFileName && (
                    <FilePreviewManager
                      type="audio"
                      fileName={audio.audioFileName}
                      fileData={audio.audioFile}
                      showPreview={true}
                    />
                  )}
                </div>
              ))}

            {activeTab === "gallery" &&
              data.galleryPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-white rounded-xl border border-border p-6"
                >
                  <div className="flex items-start gap-6 mb-4">
                    {photo.imageUrl && !photo.imageFile && (
                      <div className="flex-shrink-0">
                        <img
                          src={photo.imageUrl}
                          alt={photo.title}
                          className="w-32 h-32 object-cover rounded-lg border border-border"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display =
                              "none";
                          }}
                        />
                      </div>
                    )}
                    {photo.imageFile && (
                      <div className="flex-shrink-0">
                        <img
                          src={photo.imageFile}
                          alt={photo.title}
                          className="w-32 h-32 object-cover rounded-lg border border-border"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display =
                              "none";
                          }}
                        />
                      </div>
                    )}
                    <div className="flex-grow">
                      <h3 className="text-lg font-semibold text-foreground">
                        {photo.title}
                      </h3>
                      <p className="text-sm text-muted-foreground capitalize mb-2">
                        {photo.category}
                      </p>
                      {photo.imageUrl && (
                        <p className="text-xs text-primary truncate mb-4">
                          {photo.imageUrl}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleEditPhoto(photo)}
                        className="p-2 hover:bg-secondary rounded-lg"
                      >
                        <Edit className="w-5 h-5 text-primary" />
                      </button>
                      <button
                        onClick={() => {
                          deletePhoto(photo.id);
                          toast.success("Photo deleted successfully");
                        }}
                        className="p-2 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>
                  {photo.imageFile && photo.imageFileName && (
                    <FilePreviewManager
                      type="image"
                      fileName={photo.imageFileName}
                      fileData={photo.imageFile}
                      showPreview={false}
                    />
                  )}
                </div>
              ))}

            {activeTab === "quotes" &&
              data.quotes.map((quote) => (
                <div
                  key={quote.id}
                  className="bg-white rounded-xl border border-border p-6"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-muted-foreground italic">
                        "{quote.text}"
                      </p>
                      {quote.attribution && (
                        <p className="text-sm text-foreground font-semibold mt-2">
                          — {quote.attribution}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditQuote(quote)}
                        className="p-2 hover:bg-secondary rounded-lg"
                      >
                        <Edit className="w-5 h-5 text-primary" />
                      </button>
                      <button
                        onClick={() => {
                          deleteQuote(quote.id);
                          toast.success("Quote deleted successfully");
                        }}
                        className="p-2 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

            {activeTab === "timeline" &&
              data.timelineEvents
                .sort((a, b) => a.year - b.year)
                .map((event) => (
                  <div
                    key={event.id}
                    className="bg-white rounded-xl border border-border p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-primary">
                          {event.year}
                        </p>
                        <h3 className="text-lg font-semibold text-foreground mt-1">
                          {event.title}
                        </h3>
                        <p className="text-muted-foreground mt-2">
                          {event.description}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditTimelineEvent(event)}
                          className="p-2 hover:bg-secondary rounded-lg"
                        >
                          <Edit className="w-5 h-5 text-primary" />
                        </button>
                        <button
                          onClick={() => {
                            deleteTimelineEvent(event.id);
                            toast.success(
                              "Timeline event deleted successfully",
                            );
                          }}
                          className="p-2 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-5 h-5 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

            {activeTab === "biography" && (
              <div className="bg-white rounded-xl border border-border p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Current Biography
                    </h3>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                      {data.biography}
                    </p>
                  </div>
                  {!showForm && (
                    <button
                      onClick={() => {
                        setEditingForm({ biography: data.biography });
                        setShowForm(true);
                      }}
                      className="p-2 hover:bg-secondary rounded-lg ml-4"
                    >
                      <Edit className="w-5 h-5 text-primary" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
