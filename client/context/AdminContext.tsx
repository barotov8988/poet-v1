import React, { createContext, useState, useCallback, useEffect } from "react";
import { fileStorage } from "@/lib/fileStorage";

export interface Poem {
  id: string;
  title: string;
  text: string;
  year: number;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  publishDate: string;
  pdfUrl?: string;
  pdfFile?: string; // Base64 encoded PDF file
  pdfFileName?: string; // Original filename for uploaded PDF
  pdfFileSize?: number; // File size in bytes
}

export interface Audiobook {
  id: string;
  title: string;
  author: string;
  description: string;
  duration: number;
  audioUrl?: string;
  audioFile?: string; // Base64 encoded audio file
  audioFileName?: string; // Original filename for uploaded audio
  audioFileSize?: number; // File size in bytes
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  imageUrl?: string;
  imageFile?: string; // Base64 encoded image file
  imageFileName?: string; // Original filename for uploaded image
  imageFileSize?: number; // File size in bytes
}

export interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  description: string;
}

export interface Quote {
  id: string;
  text: string;
  attribution?: string;
}

export interface HeroSection {
  featuredQuote: string;
  biographySummary: string;
  portraitFile?: string; // Base64 encoded image file
  portraitFileName?: string;
  portraitFileSize?: number;
}

export interface AdminData {
  poems: Poem[];
  books: Book[];
  audiobooks: Audiobook[];
  galleryPhotos: GalleryPhoto[];
  timelineEvents: TimelineEvent[];
  quotes: Quote[];
  biography: string;
  heroSection: HeroSection;
}

interface AdminContextType {
  isAuthenticated: boolean;
  adminLogin: (password: string) => boolean;
  adminLogout: () => void;
  data: AdminData;
  addPoem: (poem: Poem) => void;
  updatePoem: (id: string, poem: Poem) => void;
  deletePoem: (id: string) => void;
  addBook: (book: Book) => void;
  updateBook: (id: string, book: Book) => void;
  deleteBook: (id: string) => void;
  addAudiobook: (audiobook: Audiobook) => void;
  updateAudiobook: (id: string, audiobook: Audiobook) => void;
  deleteAudiobook: (id: string) => void;
  addPhoto: (photo: GalleryPhoto) => void;
  updatePhoto: (id: string, photo: GalleryPhoto) => void;
  deletePhoto: (id: string) => void;
  addTimelineEvent: (event: TimelineEvent) => void;
  updateTimelineEvent: (id: string, event: TimelineEvent) => void;
  deleteTimelineEvent: (id: string) => void;
  addQuote: (quote: Quote) => void;
  updateQuote: (id: string, quote: Quote) => void;
  deleteQuote: (id: string) => void;
  updateBiography: (bio: string) => void;
  updateHeroSection: (heroSection: HeroSection) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const ADMIN_PASSWORD = "admin123"; // Simple password for now

// Helper function to safely save to localStorage
function safeLocalStorageSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    if (error instanceof Error && error.name === "QuotaExceededError") {
      // Try to clear old auth data to make space
      localStorage.removeItem("adminAuth");
      try {
        localStorage.setItem(key, value);
      } catch (retryError) {
        console.error(
          "Failed to save to localStorage even after cleanup:",
          retryError,
        );
      }
    } else {
      throw error;
    }
  }
}

// Initial mock data
const INITIAL_DATA: AdminData = {
  poems: [
    {
      id: "1",
      title: "Untitled 1",
      text: "In the silence of moonlight, where shadows dance with dreams... A collection of emotions woven through timeless verses.",
      year: 2001,
    },
    {
      id: "2",
      title: "Untitled 2",
      text: "Words are the wings of the soul, carrying us to realms beyond the ordinary.",
      year: 2003,
    },
    {
      id: "3",
      title: "Untitled 3",
      text: "In the quiet moments of reflection, where words dance with emotion... A carefully crafted piece.",
      year: 2005,
    },
  ],
  books: [
    {
      id: "1",
      title: "Book Title 1",
      author: "The Poet",
      description:
        "A magnificent collection of poetry exploring the depths of human emotion.",
      publishDate: "2021",
      pdfUrl: "https://example.com/book1.pdf",
    },
    {
      id: "2",
      title: "Book Title 2",
      author: "The Poet",
      description: "A journey through love, loss, and discovery.",
      publishDate: "2022",
      pdfUrl: "https://example.com/book2.pdf",
    },
  ],
  audiobooks: [
    {
      id: "1",
      title: "Audiobook 1",
      author: "The Poet",
      description: "A stunning narration of carefully selected works.",
      duration: 45,
      audioUrl: "https://example.com/audio1.mp3",
    },
    {
      id: "2",
      title: "Audiobook 2",
      author: "The Poet",
      description: "Beautifully narrated poetry collection.",
      duration: 52,
      audioUrl: "https://example.com/audio2.mp3",
    },
  ],
  galleryPhotos: [
    {
      id: "1",
      title: "Sunset Portrait",
      category: "portraits",
      imageUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
    },
    {
      id: "2",
      title: "Nature Walk",
      category: "nature",
      imageUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop",
    },
    {
      id: "3",
      title: "Event Gathering",
      category: "events",
      imageUrl:
        "https://images.unsplash.com/photo-1519671482677-504be0271101?w=500&h=500&fit=crop",
    },
    {
      id: "4",
      title: "Studio Session",
      category: "studio",
      imageUrl:
        "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=500&h=500&fit=crop",
    },
    {
      id: "5",
      title: "Travel Memories",
      category: "travel",
      imageUrl:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=500&fit=crop",
    },
    {
      id: "6",
      title: "Portrait Study",
      category: "portraits",
      imageUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=500&fit=crop",
    },
    {
      id: "7",
      title: "Mountain View",
      category: "nature",
      imageUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop",
    },
    {
      id: "8",
      title: "Concert Night",
      category: "events",
      imageUrl:
        "https://images.unsplash.com/photo-1519671482677-504be0271101?w=500&h=500&fit=crop",
    },
    {
      id: "9",
      title: "Creative Space",
      category: "studio",
      imageUrl:
        "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=500&h=500&fit=crop",
    },
  ],
  timelineEvents: [
    {
      id: "1",
      year: 1980,
      title: "Born",
      description: "Entered the world in a small, inspiring town.",
    },
    {
      id: "2",
      year: 1998,
      title: "First Publication",
      description: "Published first poem in a literary magazine.",
    },
    {
      id: "3",
      year: 2005,
      title: "Debut Collection",
      description: "Released the first book of poetry.",
    },
    {
      id: "4",
      year: 2012,
      title: "Major Award",
      description: "Received prestigious poetry award.",
    },
    {
      id: "5",
      year: 2024,
      title: "Legacy Project",
      description: "Launched comprehensive digital archive.",
    },
  ],
  quotes: [
    { id: "1", text: "Poetry is the art of expressing the inexpressible." },
    { id: "2", text: "Words have the power to heal, inspire, and transform." },
    { id: "3", text: "In silence, we find the deepest truths." },
    { id: "4", text: "Every poem is a piece of the soul laid bare." },
    { id: "5", text: "The written word is immortal." },
    { id: "6", text: "Beauty exists in the spaces between the lines." },
  ],
  biography:
    "Born into a world of literary passion, the poet has spent decades crafting verses that resonate with readers across generations. With a career spanning multiple decades, this accomplished author has written hundreds of poems, published numerous collections, and touched the lives of readers worldwide. Their work explores the depths of human emotion, the beauty of nature, and the transformative power of words. Each piece is carefully crafted with precision and passion, offering readers a window into the poet's unique perspective on life, love, loss, and legacy.",
  heroSection: {
    featuredQuote:
      "Words are the wings of the soul, carrying us to realms beyond the ordinary.",
    biographySummary:
      "Discover profound poetry that transcends time. Explore a lifetime of verse, stories, and artistic expression crafted with passion and precision.",
  },
};

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [data, setData] = useState<AdminData>(INITIAL_DATA);

  // Load data from localStorage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        await fileStorage.init();

        const savedData = localStorage.getItem("poetryPortfolioData");
        if (savedData) {
          const parsed = JSON.parse(savedData);

          // Restore file references from file storage
          const restoredData: AdminData = { ...parsed };

          // Restore gallery photos
          for (const photo of restoredData.galleryPhotos) {
            if (photo.imageFile && !photo.imageFile.startsWith("data:")) {
              // It's a reference ID, try to load from storage
              const storedFile = await fileStorage.getFile(photo.imageFile);
              if (storedFile) {
                photo.imageFile = storedFile.data;
              }
            }
          }

          // Restore hero portrait
          if (
            restoredData.heroSection.portraitFile &&
            !restoredData.heroSection.portraitFile.startsWith("data:")
          ) {
            const storedFile = await fileStorage.getFile(
              restoredData.heroSection.portraitFile,
            );
            if (storedFile) {
              restoredData.heroSection.portraitFile = storedFile.data;
            }
          }

          // Restore books
          for (const book of restoredData.books) {
            if (book.pdfFile && !book.pdfFile.startsWith("data:")) {
              const storedFile = await fileStorage.getFile(book.pdfFile);
              if (storedFile) {
                book.pdfFile = storedFile.data;
              }
            }
          }

          // Restore audiobooks
          for (const audio of restoredData.audiobooks) {
            if (audio.audioFile && !audio.audioFile.startsWith("data:")) {
              const storedFile = await fileStorage.getFile(audio.audioFile);
              if (storedFile) {
                audio.audioFile = storedFile.data;
              }
            }
          }

          setData(restoredData);
        }
      } catch (error) {
        console.error("Failed to load data from storage:", error);
      }
    };

    loadData();

    const savedAuth = localStorage.getItem("adminAuth");
    if (savedAuth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  // Save data to localStorage whenever it changes (without large files)
  useEffect(() => {
    const saveData = async () => {
      try {
        // Create a copy for localStorage that excludes large file data
        const dataForStorage: AdminData = {
          ...data,
          galleryPhotos: data.galleryPhotos.map((p) => ({
            ...p,
            imageFile: p.imageFile ? `file_ref_${p.id}` : undefined,
          })),
          heroSection: {
            ...data.heroSection,
            portraitFile: data.heroSection.portraitFile
              ? `file_ref_hero_${data.heroSection.portraitFile.substring(0, 20)}`
              : undefined,
          },
          books: data.books.map((b) => ({
            ...b,
            pdfFile: b.pdfFile ? `file_ref_${b.id}` : undefined,
          })),
          audiobooks: data.audiobooks.map((a) => ({
            ...a,
            audioFile: a.audioFile ? `file_ref_${a.id}` : undefined,
          })),
        };

        // Save actual files to file storage
        for (const photo of data.galleryPhotos) {
          if (photo.imageFile?.startsWith("data:")) {
            await fileStorage.saveFile(
              `photo_${photo.id}`,
              "image",
              photo.imageFile,
              photo.imageFileName || `photo_${photo.id}.jpg`,
            );
          }
        }

        if (data.heroSection.portraitFile?.startsWith("data:")) {
          await fileStorage.saveFile(
            "hero_portrait",
            "image",
            data.heroSection.portraitFile,
            data.heroSection.portraitFileName || "portrait.jpg",
          );
        }

        for (const book of data.books) {
          if (book.pdfFile?.startsWith("data:")) {
            await fileStorage.saveFile(
              `book_${book.id}`,
              "pdf",
              book.pdfFile,
              book.pdfFileName || `${book.title}.pdf`,
            );
          }
        }

        for (const audio of data.audiobooks) {
          if (audio.audioFile?.startsWith("data:")) {
            await fileStorage.saveFile(
              `audio_${audio.id}`,
              "audio",
              audio.audioFile,
              audio.audioFileName || `${audio.title}.mp3`,
            );
          }
        }

        // Save only metadata to localStorage
        safeLocalStorageSet(
          "poetryPortfolioData",
          JSON.stringify(dataForStorage),
        );
      } catch (error) {
        console.error("Failed to save data:", error);
      }
    };

    saveData();
  }, [data]);

  const adminLogin = useCallback((password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      safeLocalStorageSet("adminAuth", "true");
      return true;
    }
    return false;
  }, []);

  const adminLogout = useCallback(() => {
    setIsAuthenticated(false);
    localStorage.removeItem("adminAuth");
  }, []);

  const addPoem = useCallback((poem: Poem) => {
    setData((prev) => ({
      ...prev,
      poems: [...prev.poems, { ...poem, id: Date.now().toString() }],
    }));
  }, []);

  const updatePoem = useCallback((id: string, poem: Poem) => {
    setData((prev) => ({
      ...prev,
      poems: prev.poems.map((p) => (p.id === id ? { ...poem, id } : p)),
    }));
  }, []);

  const deletePoem = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      poems: prev.poems.filter((p) => p.id !== id),
    }));
  }, []);

  const addBook = useCallback((book: Book) => {
    setData((prev) => ({
      ...prev,
      books: [...prev.books, { ...book, id: Date.now().toString() }],
    }));
  }, []);

  const updateBook = useCallback((id: string, book: Book) => {
    setData((prev) => ({
      ...prev,
      books: prev.books.map((b) => (b.id === id ? { ...book, id } : b)),
    }));
  }, []);

  const deleteBook = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      books: prev.books.filter((b) => b.id !== id),
    }));
  }, []);

  const addAudiobook = useCallback((audiobook: Audiobook) => {
    setData((prev) => ({
      ...prev,
      audiobooks: [
        ...prev.audiobooks,
        { ...audiobook, id: Date.now().toString() },
      ],
    }));
  }, []);

  const updateAudiobook = useCallback((id: string, audiobook: Audiobook) => {
    setData((prev) => ({
      ...prev,
      audiobooks: prev.audiobooks.map((a) =>
        a.id === id ? { ...audiobook, id } : a,
      ),
    }));
  }, []);

  const deleteAudiobook = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      audiobooks: prev.audiobooks.filter((a) => a.id !== id),
    }));
  }, []);

  const addPhoto = useCallback((photo: GalleryPhoto) => {
    setData((prev) => ({
      ...prev,
      galleryPhotos: [
        ...prev.galleryPhotos,
        { ...photo, id: Date.now().toString() },
      ],
    }));
  }, []);

  const updatePhoto = useCallback((id: string, photo: GalleryPhoto) => {
    setData((prev) => ({
      ...prev,
      galleryPhotos: prev.galleryPhotos.map((p) =>
        p.id === id ? { ...photo, id } : p,
      ),
    }));
  }, []);

  const deletePhoto = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      galleryPhotos: prev.galleryPhotos.filter((p) => p.id !== id),
    }));
  }, []);

  const addTimelineEvent = useCallback((event: TimelineEvent) => {
    setData((prev) => ({
      ...prev,
      timelineEvents: [
        ...prev.timelineEvents,
        { ...event, id: Date.now().toString() },
      ],
    }));
  }, []);

  const updateTimelineEvent = useCallback(
    (id: string, event: TimelineEvent) => {
      setData((prev) => ({
        ...prev,
        timelineEvents: prev.timelineEvents.map((e) =>
          e.id === id ? { ...event, id } : e,
        ),
      }));
    },
    [],
  );

  const deleteTimelineEvent = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      timelineEvents: prev.timelineEvents.filter((e) => e.id !== id),
    }));
  }, []);

  const addQuote = useCallback((quote: Quote) => {
    setData((prev) => ({
      ...prev,
      quotes: [...prev.quotes, { ...quote, id: Date.now().toString() }],
    }));
  }, []);

  const updateQuote = useCallback((id: string, quote: Quote) => {
    setData((prev) => ({
      ...prev,
      quotes: prev.quotes.map((q) => (q.id === id ? { ...quote, id } : q)),
    }));
  }, []);

  const deleteQuote = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      quotes: prev.quotes.filter((q) => q.id !== id),
    }));
  }, []);

  const updateBiography = useCallback((bio: string) => {
    setData((prev) => ({
      ...prev,
      biography: bio,
    }));
  }, []);

  const updateHeroSection = useCallback((heroSection: HeroSection) => {
    setData((prev) => ({
      ...prev,
      heroSection,
    }));
  }, []);

  const value: AdminContextType = {
    isAuthenticated,
    adminLogin,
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
    addTimelineEvent,
    updateTimelineEvent,
    deleteTimelineEvent,
    addQuote,
    updateQuote,
    deleteQuote,
    updateBiography,
    updateHeroSection,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = React.useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return context;
}
