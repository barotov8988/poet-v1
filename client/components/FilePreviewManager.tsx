import { Download, X, FileIcon, Music, Image as ImageIcon } from "lucide-react";
import {
  downloadBase64File,
  formatFileSize,
  getFileSizeMB,
} from "@/lib/fileUtils";
import { toast } from "sonner";

interface FilePreviewManagerProps {
  type: "pdf" | "audio" | "image";
  fileName?: string;
  fileData?: string;
  onRemove?: () => void;
  showPreview?: boolean;
}

export default function FilePreviewManager({
  type,
  fileName,
  fileData,
  onRemove,
  showPreview = true,
}: FilePreviewManagerProps) {
  if (!fileData || !fileName) {
    return null;
  }

  const handleDownload = () => {
    try {
      downloadBase64File(fileData, fileName);
      toast.success(`Downloaded: ${fileName}`);
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download file");
    }
  };

  const fileSizeMB = getFileSizeMB(fileData);
  const fileSizeFormatted = formatFileSize(fileData.length);

  const getFileIcon = () => {
    switch (type) {
      case "pdf":
        return <FileIcon className="w-6 h-6 text-red-500" />;
      case "audio":
        return <Music className="w-6 h-6 text-blue-500" />;
      case "image":
        return <ImageIcon className="w-6 h-6 text-green-500" />;
      default:
        return <FileIcon className="w-6 h-6 text-gray-500" />;
    }
  };

  return (
    <div className="border border-border rounded-lg p-4 bg-secondary/50">
      {/* File Info */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-grow">
          <div className="mt-1">{getFileIcon()}</div>
          <div className="flex-grow min-w-0">
            <p className="font-medium text-foreground truncate">{fileName}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Size: {fileSizeFormatted}
            </p>
          </div>
        </div>
        {onRemove && (
          <button
            onClick={onRemove}
            className="p-1 hover:bg-red-100 rounded transition-colors flex-shrink-0 ml-2"
            title="Remove file"
          >
            <X className="w-5 h-5 text-red-600" />
          </button>
        )}
      </div>

      {/* Preview Section */}
      {showPreview && type === "image" && (
        <div className="mb-4 rounded-lg overflow-hidden border border-border">
          <img
            src={fileData}
            alt="Preview"
            className="w-full h-auto max-h-64 object-contain bg-black/5"
            onError={(e) => {
              console.error("Image preview error:", e);
            }}
          />
        </div>
      )}

      {showPreview && type === "audio" && (
        <div className="mb-4">
          <audio
            controls
            className="w-full h-10 rounded-lg"
            src={fileData}
            onError={(e) => {
              console.error("Audio preview error:", e);
            }}
          />
        </div>
      )}

      {showPreview && type === "pdf" && (
        <div className="mb-4 p-4 bg-red-50 rounded-lg border border-red-200">
          <p className="text-sm text-red-700">
            📄 PDF preview not available in browser. Download to view.
          </p>
        </div>
      )}

      {/* Download Button */}
      <button
        onClick={handleDownload}
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 font-medium"
      >
        <Download className="w-4 h-4" />
        Download File
      </button>
    </div>
  );
}
