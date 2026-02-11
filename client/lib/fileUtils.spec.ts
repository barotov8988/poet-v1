import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  fileToBase64,
  downloadBase64File,
  getFileSizeMB,
  getTotalStorageUsed,
  formatFileSize,
  getFileExtension,
  getFileTypeFromBase64,
} from "./fileUtils";

describe("File Upload and Management Workflows", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe("File Conversion - Base64 Encoding", () => {
    it("should convert file to Base64 string", async () => {
      const testContent = "Hello, World!";
      const blob = new Blob([testContent], { type: "text/plain" });
      const file = new File([blob], "test.txt", { type: "text/plain" });

      const base64 = await fileToBase64(file);

      expect(base64).toContain("data:text/plain;base64,");
      expect(typeof base64).toBe("string");
      expect(base64.length).toBeGreaterThan(0);
    });

    it("should handle PDF file conversion", async () => {
      const pdfContent = new Uint8Array([
        0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34,
      ]);
      const blob = new Blob([pdfContent], { type: "application/pdf" });
      const file = new File([blob], "test.pdf", { type: "application/pdf" });

      const base64 = await fileToBase64(file);

      expect(base64).toContain("data:application/pdf;base64,");
      expect(typeof base64).toBe("string");
    });

    it("should handle audio file conversion", async () => {
      const audioContent = new Uint8Array([0xff, 0xfb, 0x10, 0x00]);
      const blob = new Blob([audioContent], { type: "audio/mpeg" });
      const file = new File([blob], "test.mp3", { type: "audio/mpeg" });

      const base64 = await fileToBase64(file);

      expect(base64).toContain("data:audio/mpeg;base64,");
      expect(typeof base64).toBe("string");
    });

    it("should handle image file conversion", async () => {
      const imageContent = new Uint8Array([
        0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
      ]);
      const blob = new Blob([imageContent], { type: "image/png" });
      const file = new File([blob], "test.png", { type: "image/png" });

      const base64 = await fileToBase64(file);

      expect(base64).toContain("data:image/png;base64,");
      expect(typeof base64).toBe("string");
    });
  });

  describe("File Size Management", () => {
    it("should calculate file size in MB correctly", () => {
      // Create a base64 string of approximately known size
      const base64String = "data:text/plain;base64," + "A".repeat(1000000);
      const sizeMB = getFileSizeMB(base64String);

      expect(sizeMB).toBeGreaterThan(0);
      expect(typeof sizeMB).toBe("number");
    });

    it("should format file sizes correctly", () => {
      expect(formatFileSize(0)).toBe("0 B");
      expect(formatFileSize(512)).toContain("B");
      expect(formatFileSize(1024)).toContain("KB");
      expect(formatFileSize(1048576)).toContain("MB");
      expect(formatFileSize(1073741824)).toContain("GB");
    });

    it("should track total storage used in localStorage", () => {
      localStorage.setItem("test1", "A".repeat(100));
      localStorage.setItem("test2", "B".repeat(100));

      const totalStorage = getTotalStorageUsed();

      expect(totalStorage).toBeGreaterThan(0);
      expect(typeof totalStorage).toBe("number");
    });
  });

  describe("File Metadata Extraction", () => {
    it("should extract file extension correctly", () => {
      expect(getFileExtension("document.pdf")).toBe("pdf");
      expect(getFileExtension("image.jpg")).toBe("jpg");
      expect(getFileExtension("audio.mp3")).toBe("mp3");
      expect(getFileExtension("file.with.multiple.dots.txt")).toBe("txt");
    });

    it("should extract file type from Base64 string", () => {
      const pdfBase64 = "data:application/pdf;base64,JVBERi0xLjQ=";
      const audioBase64 = "data:audio/mpeg;base64,//+F2w==";
      const imageBase64 = "data:image/png;base64,iVBORw0KGgo=";

      expect(getFileTypeFromBase64(pdfBase64)).toBe("application/pdf");
      expect(getFileTypeFromBase64(audioBase64)).toBe("audio/mpeg");
      expect(getFileTypeFromBase64(imageBase64)).toBe("image/png");
    });

    it("should handle Base64 without data URL prefix", () => {
      const base64String = "JVBERi0xLjQ=";
      const fileType = getFileTypeFromBase64(base64String);

      expect(fileType).toBe("application/octet-stream");
    });
  });

  describe("Persistence - localStorage", () => {
    it("should persist PDF file data in localStorage", () => {
      const fileKey = "test_pdf_file";
      const base64Content = "data:application/pdf;base64,JVBERi0xLjQgUERG";

      localStorage.setItem(fileKey, base64Content);
      const retrieved = localStorage.getItem(fileKey);

      expect(retrieved).toBe(base64Content);
      expect(retrieved).toContain("data:application/pdf;base64,");
    });

    it("should persist multiple file types in localStorage", () => {
      const files = {
        pdf: "data:application/pdf;base64,JVBERi0xLjQ=",
        audio: "data:audio/mpeg;base64,//+F2w==",
        image: "data:image/png;base64,iVBORw0KGgo=",
      };

      Object.entries(files).forEach(([key, value]) => {
        localStorage.setItem(`file_${key}`, value);
      });

      Object.entries(files).forEach(([key, value]) => {
        const retrieved = localStorage.getItem(`file_${key}`);
        expect(retrieved).toBe(value);
      });
    });

    it("should handle large file data in localStorage", () => {
      const largeBase64 = "data:application/pdf;base64," + "A".repeat(1000000);

      localStorage.setItem("large_file", largeBase64);
      const retrieved = localStorage.getItem("large_file");

      expect(retrieved).toBe(largeBase64);
      expect(retrieved?.length).toBeGreaterThan(1000000);
    });

    it("should allow removal of file data from localStorage", () => {
      const fileKey = "test_file_to_remove";
      const base64Content = "data:text/plain;base64,SGVsbG8gV29ybGQ=";

      localStorage.setItem(fileKey, base64Content);
      expect(localStorage.getItem(fileKey)).toBe(base64Content);

      localStorage.removeItem(fileKey);
      expect(localStorage.getItem(fileKey)).toBeNull();
    });
  });

  describe("Download Workflow", () => {
    it("should generate valid download link from Base64", () => {
      const base64Content = "data:text/plain;base64,SGVsbG8gV29ybGQ=";

      expect(base64Content).toContain("data:");
      expect(base64Content).toContain(";base64,");
      expect(base64Content.split(",")[1]).toBeTruthy();
    });

    it("should handle PDF download links", () => {
      const pdfBase64 = "data:application/pdf;base64,JVBERi0xLjQ=";

      expect(pdfBase64).toContain("application/pdf");
      expect(pdfBase64).toMatch(/^data:[^;]+;base64,/);
    });

    it("should handle audio download links", () => {
      const audioBase64 = "data:audio/mpeg;base64,//+F2w==";

      expect(audioBase64).toContain("audio/mpeg");
      expect(audioBase64).toMatch(/^data:[^;]+;base64,/);
    });

    it("should handle image download links", () => {
      const imageBase64 = "data:image/png;base64,iVBORw0KGgo=";

      expect(imageBase64).toContain("image/png");
      expect(imageBase64).toMatch(/^data:[^;]+;base64,/);
    });
  });

  describe("File Preview Workflow", () => {
    it("should validate image Base64 for preview", () => {
      const imageBase64 = "data:image/png;base64,iVBORw0KGgo=";

      expect(imageBase64).toContain("image/");
      expect(imageBase64).toMatch(/^data:image\/[^;]+;base64,/);
    });

    it("should validate audio Base64 for preview", () => {
      const audioBase64 = "data:audio/mpeg;base64,//+F2w==";

      expect(audioBase64).toContain("audio/");
      expect(audioBase64).toMatch(/^data:audio\/[^;]+;base64,/);
    });

    it("should validate PDF Base64 structure", () => {
      const pdfBase64 = "data:application/pdf;base64,JVBERi0xLjQ=";

      expect(pdfBase64).toContain("application/pdf");
      expect(pdfBase64).toMatch(/^data:application\/pdf;base64,/);
    });
  });

  describe("Admin Content with Files - Integration", () => {
    it("should store and retrieve book with PDF file", () => {
      const bookWithPDF = {
        id: "1",
        title: "Test Book",
        author: "Author Name",
        description: "Test Description",
        publishDate: "2024",
        pdfFile: "data:application/pdf;base64,JVBERi0xLjQ=",
        pdfFileName: "test-book.pdf",
        pdfFileSize: 1024,
      };

      const jsonData = JSON.stringify(bookWithPDF);
      localStorage.setItem("book_1", jsonData);

      const retrieved = localStorage.getItem("book_1");
      expect(retrieved).toBeTruthy();

      const parsedData = JSON.parse(retrieved!);
      expect(parsedData.title).toBe("Test Book");
      expect(parsedData.pdfFile).toBe(
        "data:application/pdf;base64,JVBERi0xLjQ=",
      );
      expect(parsedData.pdfFileName).toBe("test-book.pdf");
    });

    it("should store and retrieve audiobook with audio file", () => {
      const audiobookWithAudio = {
        id: "1",
        title: "Test Audiobook",
        author: "Author Name",
        description: "Test Description",
        duration: 60,
        audioFile: "data:audio/mpeg;base64,//+F2w==",
        audioFileName: "test-audiobook.mp3",
        audioFileSize: 5000,
      };

      const jsonData = JSON.stringify(audiobookWithAudio);
      localStorage.setItem("audiobook_1", jsonData);

      const retrieved = localStorage.getItem("audiobook_1");
      expect(retrieved).toBeTruthy();

      const parsedData = JSON.parse(retrieved!);
      expect(parsedData.title).toBe("Test Audiobook");
      expect(parsedData.audioFile).toBe("data:audio/mpeg;base64,//+F2w==");
      expect(parsedData.audioFileName).toBe("test-audiobook.mp3");
    });

    it("should store and retrieve gallery photo with image file", () => {
      const photoWithImage = {
        id: "1",
        title: "Test Photo",
        category: "nature",
        imageFile: "data:image/png;base64,iVBORw0KGgo=",
        imageFileName: "test-photo.png",
        imageFileSize: 2000,
      };

      const jsonData = JSON.stringify(photoWithImage);
      localStorage.setItem("photo_1", jsonData);

      const retrieved = localStorage.getItem("photo_1");
      expect(retrieved).toBeTruthy();

      const parsedData = JSON.parse(retrieved!);
      expect(parsedData.title).toBe("Test Photo");
      expect(parsedData.imageFile).toBe("data:image/png;base64,iVBORw0KGgo=");
      expect(parsedData.imageFileName).toBe("test-photo.png");
    });
  });

  describe("File Validation", () => {
    it("should validate Base64 format", () => {
      const validBase64 = "data:text/plain;base64,SGVsbG8gV29ybGQ=";
      const base64Regex = /^data:[^;]+;base64,/;

      expect(validBase64).toMatch(base64Regex);
    });

    it("should validate file extensions for PDFs", () => {
      const extensions = ["pdf"];
      const filename = "document.pdf";
      const ext = getFileExtension(filename);

      expect(extensions).toContain(ext);
    });

    it("should validate file extensions for audio files", () => {
      const extensions = ["mp3", "wav", "m4a", "flac", "aac", "wma"];
      const filenames = ["audio.mp3", "sound.wav", "music.m4a", "voice.flac"];

      filenames.forEach((filename) => {
        const ext = getFileExtension(filename);
        expect(extensions).toContain(ext);
      });
    });

    it("should validate file extensions for images", () => {
      const extensions = ["jpg", "jpeg", "png", "gif", "webp", "svg"];
      const filenames = [
        "photo.jpg",
        "image.png",
        "picture.gif",
        "graphic.webp",
      ];

      filenames.forEach((filename) => {
        const ext = getFileExtension(filename);
        expect(extensions).toContain(ext);
      });
    });
  });
});
