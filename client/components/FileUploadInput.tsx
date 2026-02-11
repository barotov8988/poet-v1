import { Upload, X, FileIcon } from "lucide-react";
import { useState } from "react";
import { fileToBase64, formatFileSize } from "@/lib/fileUtils";
import { toast } from "sonner";

interface FileUploadInputProps {
  label: string;
  accept?: string;
  onChange: (base64: string | null) => void;
  currentFile?: string;
  fileName?: string;
  maxSizeMB?: number;
}

export default function FileUploadInput({
  label,
  accept = "*",
  onChange,
  currentFile,
  fileName,
  maxSizeMB = 50,
}: FileUploadInputProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileSelect = async (file: File) => {
    if (!file) return;

    // Check file size (rough estimate)
    const fileSizeMB = file.size / 1048576;
    if (fileSizeMB > maxSizeMB) {
      toast.error(
        `File too large. Maximum: ${maxSizeMB}MB, Your file: ${fileSizeMB.toFixed(2)}MB`,
      );
      return;
    }

    setIsLoading(true);
    try {
      const base64 = await fileToBase64(file);
      onChange(base64);
      toast.success(`File uploaded: ${file.name}`);
    } catch (error) {
      console.error("File upload error:", error);
      toast.error("Failed to upload file");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const hasFile = currentFile || fileName;

  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        {label}
      </label>

      {hasFile ? (
        <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileIcon className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-800 truncate">
              {fileName || "File uploaded"}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onChange(null);
              toast.success("File removed");
            }}
            className="p-1 hover:bg-green-100 rounded transition-colors"
          >
            <X className="w-4 h-4 text-green-600" />
          </button>
        </div>
      ) : null}

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all ${
          isDragging
            ? "border-primary bg-primary/5"
            : currentFile
              ? "border-green-300 bg-green-50"
              : "border-border hover:border-primary/50 hover:bg-primary/2"
        } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleInputChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
          disabled={isLoading}
        />

        <div className="flex flex-col items-center gap-2">
          <Upload className="w-8 h-8 text-primary/60" />
          <div>
            <p className="text-sm font-medium text-foreground">
              {isLoading ? "Uploading..." : "Click to upload or drag and drop"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Max size: {maxSizeMB}MB
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
