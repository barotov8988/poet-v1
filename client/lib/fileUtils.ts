/**
 * Convert file to Base64 string
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data:application/octet-stream; base64, prefix and just keep the base64 string
      resolve(result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Download file from Base64 string
 */
export function downloadBase64File(base64: string, filename: string) {
  const link = document.createElement("a");
  link.href = base64;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Get file size in MB
 */
export function getFileSizeMB(base64: string): number {
  // Remove the data URL prefix
  const base64String = base64.split(",")[1] || base64;
  // Calculate approximate size in MB (each Base64 character = 6 bits, so divide by 1048576 * 4/3)
  return (base64String.length * 3) / 4 / 1048576;
}

/**
 * Get total storage used in MB
 */
export function getTotalStorageUsed(): number {
  let total = 0;
  for (let key in localStorage) {
    if (localStorage.hasOwnProperty(key)) {
      total += localStorage[key].length;
    }
  }
  // Approximate MB
  return (total * 2) / 1048576;
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
}

/**
 * Get file extension from filename
 */
export function getFileExtension(filename: string): string {
  return filename.split(".").pop()?.toLowerCase() || "";
}

/**
 * Get file type from Base64 data URL
 */
export function getFileTypeFromBase64(base64: string): string {
  const match = base64.match(/data:([^;]+);base64/);
  return match ? match[1] : "application/octet-stream";
}
