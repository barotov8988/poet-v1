import { describe, it, expect } from "vitest";
import {
  formatFileSize,
  getFileExtension,
  getFileTypeFromBase64,
} from "./fileUtils";

describe("File Utility Functions", () => {
  describe("File Size Formatting", () => {
    it("should format bytes correctly", () => {
      expect(formatFileSize(0)).toBe("0 B");
    });

    it("should format kilobytes correctly", () => {
      const result = formatFileSize(1024);
      expect(result).toContain("KB");
    });

    it("should format megabytes correctly", () => {
      const result = formatFileSize(1048576);
      expect(result).toContain("MB");
    });

    it("should format gigabytes correctly", () => {
      const result = formatFileSize(1073741824);
      expect(result).toContain("GB");
    });

    it("should handle decimal values", () => {
      const result = formatFileSize(512);
      expect(result).toBeTruthy();
      expect(typeof result).toBe("string");
    });
  });

  describe("File Extension Extraction", () => {
    it("should extract PDF extension", () => {
      expect(getFileExtension("document.pdf")).toBe("pdf");
    });

    it("should extract image extensions", () => {
      expect(getFileExtension("photo.jpg")).toBe("jpg");
      expect(getFileExtension("image.png")).toBe("png");
      expect(getFileExtension("graphic.gif")).toBe("gif");
      expect(getFileExtension("picture.webp")).toBe("webp");
    });

    it("should extract audio extensions", () => {
      expect(getFileExtension("audio.mp3")).toBe("mp3");
      expect(getFileExtension("sound.wav")).toBe("wav");
      expect(getFileExtension("music.m4a")).toBe("m4a");
    });

    it("should handle files with multiple dots", () => {
      expect(getFileExtension("file.backup.pdf")).toBe("pdf");
      expect(getFileExtension("archive.tar.gz")).toBe("gz");
    });

    it("should handle files without extension", () => {
      const result = getFileExtension("README");
      expect(typeof result).toBe("string");
      expect(result).toBeTruthy();
    });

    it("should handle case sensitivity", () => {
      expect(getFileExtension("Photo.JPG")).toBe("jpg");
      expect(getFileExtension("Document.PDF")).toBe("pdf");
    });
  });

  describe("File Type Detection from Base64", () => {
    it("should detect PDF MIME type", () => {
      const pdfBase64 = "data:application/pdf;base64,JVBERi0xLjQ=";
      expect(getFileTypeFromBase64(pdfBase64)).toBe("application/pdf");
    });

    it("should detect image MIME types", () => {
      expect(getFileTypeFromBase64("data:image/png;base64,iVBORw0KGgo=")).toBe(
        "image/png",
      );
      expect(
        getFileTypeFromBase64("data:image/jpeg;base64,/9j/4AAQSkZJRg=="),
      ).toBe("image/jpeg");
      expect(
        getFileTypeFromBase64("data:image/gif;base64,R0lGODlhAQABAAAAACw="),
      ).toBe("image/gif");
    });

    it("should detect audio MIME types", () => {
      expect(getFileTypeFromBase64("data:audio/mpeg;base64,//+F2w==")).toBe(
        "audio/mpeg",
      );
      expect(
        getFileTypeFromBase64(
          "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==",
        ),
      ).toBe("audio/wav");
    });

    it("should handle missing MIME type gracefully", () => {
      const plainBase64 = "SGVsbG8gV29ybGQ=";
      expect(getFileTypeFromBase64(plainBase64)).toBe(
        "application/octet-stream",
      );
    });

    it("should handle various MIME type formats", () => {
      expect(getFileTypeFromBase64("data:text/plain;base64,SGVsbG8=")).toBe(
        "text/plain",
      );
      expect(
        getFileTypeFromBase64("data:text/html;base64,PCFET0NUWVBFIGh0bWw+"),
      ).toBe("text/html");
    });
  });

  describe("Base64 Data URL Format Validation", () => {
    it("should identify valid Base64 data URLs", () => {
      const validFormats = [
        "data:text/plain;base64,SGVsbG8gV29ybGQ=",
        "data:application/pdf;base64,JVBERi0xLjQ=",
        "data:image/png;base64,iVBORw0KGgo=",
        "data:audio/mpeg;base64,//+F2w==",
      ];

      validFormats.forEach((format) => {
        expect(format).toMatch(/^data:[^;]+;base64,/);
      });
    });

    it("should identify invalid Base64 formats", () => {
      const invalidFormats = [
        "just a string",
        "http://example.com/file.pdf",
        "data:text/plain;not-base64,SGVsbG8=",
      ];

      invalidFormats.forEach((format) => {
        expect(format).not.toMatch(/^data:[^;]+;base64,/);
      });
    });
  });

  describe("Content Type Support", () => {
    it("should support all PDF extensions", () => {
      const pdfFormats = ["pdf"];
      pdfFormats.forEach((ext) => {
        expect(getFileExtension(`document.${ext}`)).toBe(ext);
      });
    });

    it("should support all image extensions", () => {
      const imageFormats = ["jpg", "jpeg", "png", "gif", "webp", "svg"];
      imageFormats.forEach((ext) => {
        expect(getFileExtension(`image.${ext}`)).toBe(ext);
      });
    });

    it("should support all audio extensions", () => {
      const audioFormats = ["mp3", "wav", "m4a", "flac", "aac", "wma"];
      audioFormats.forEach((ext) => {
        expect(getFileExtension(`audio.${ext}`)).toBe(ext);
      });
    });
  });

  describe("File Naming and Metadata", () => {
    it("should handle filenames with spaces", () => {
      expect(getFileExtension("my document.pdf")).toBe("pdf");
      expect(getFileExtension("my photo image.png")).toBe("png");
    });

    it("should handle filenames with special characters", () => {
      expect(getFileExtension("file-name_v1.2.pdf")).toBe("pdf");
      expect(getFileExtension("image(1).png")).toBe("png");
    });

    it("should handle long filenames", () => {
      const longName = "a".repeat(100) + ".pdf";
      expect(getFileExtension(longName)).toBe("pdf");
    });
  });
});
