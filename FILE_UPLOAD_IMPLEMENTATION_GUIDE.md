# File Upload Implementation Guide

## Overview

This document describes the complete file upload system implementation with Base64 conversion, localStorage persistence, and file preview functionality for the admin panel.

## Features Implemented

### 1. File Upload Inputs

- **PDF Upload** (Books): Max 50MB, accepts `.pdf` files
- **Audio Upload** (Audiobooks): Max 100MB, accepts `.mp3, .wav, .m4a, .flac, .aac, .wma`
- **Image Upload** (Gallery): Max 20MB, accepts `.jpg, .jpeg, .png, .gif, .webp, .svg`

### 2. Base64 Conversion

All uploaded files are converted to Base64 data URLs using the `fileToBase64` function:

- Maintains MIME type information in data URL format: `data:type/subtype;base64,<data>`
- Supports any file type
- Preserves file integrity during conversion

### 3. localStorage Persistence

- Files stored in localStorage with AdminData structure
- Automatic persistence on every change via `useEffect` in AdminContext
- Complete data restoration on page reload
- Supports large file sizes (up to browser storage limits, typically 5-50MB)

### 4. File Preview & Download

- **Image Preview**: Displays thumbnail preview in admin panel
- **Audio Preview**: Embeds playable audio player
- **PDF Preview**: Shows message with download button
- **Download Button**: Allows users to download stored files

### 5. File Management

- **Remove Files**: Button to remove uploaded files from forms
- **File Metadata**: Display filename and file size
- **Inline Preview Manager**: Shows file info with download and remove options

## Component Architecture

### FileUploadInput Component (`client/components/FileUploadInput.tsx`)

Handles file selection and Base64 conversion.

**Props:**

- `label` (required): Input label text
- `accept` (optional): File type filter (e.g., ".pdf")
- `onChange` (required): Callback with Base64 string
- `currentFile` (optional): Currently selected file Base64
- `fileName` (optional): Display name for current file
- `maxSizeMB` (optional): Maximum file size in MB (default: 50)

**Usage:**

```tsx
<FileUploadInput
  label="Upload PDF"
  accept=".pdf"
  onChange={(base64) => setForm({ ...form, pdfFile: base64 })}
  maxSizeMB={50}
/>
```

### FilePreviewManager Component (`client/components/FilePreviewManager.tsx`)

Displays file preview and download/remove options.

**Props:**

- `type` (required): "pdf" | "audio" | "image"
- `fileName` (required): Original filename
- `fileData` (required): Base64 data URL
- `onRemove` (optional): Callback for remove button
- `showPreview` (optional): Show preview (default: true)

**Usage:**

```tsx
<FilePreviewManager
  type="pdf"
  fileName={book.pdfFileName}
  fileData={book.pdfFile}
  onRemove={() => setBook({ ...book, pdfFile: undefined })}
/>
```

## Data Model Updates

### Book Interface

```typescript
export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  publishDate: string;
  pdfUrl?: string; // External URL (optional)
  pdfFile?: string; // Base64 data URL
  pdfFileName?: string; // Original filename
  pdfFileSize?: number; // File size in bytes
}
```

### Audiobook Interface

```typescript
export interface Audiobook {
  id: string;
  title: string;
  author: string;
  description: string;
  duration: number;
  audioUrl?: string; // External URL (optional)
  audioFile?: string; // Base64 data URL
  audioFileName?: string; // Original filename
  audioFileSize?: number; // File size in bytes
}
```

### GalleryPhoto Interface

```typescript
export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  imageUrl?: string; // External URL (optional)
  imageFile?: string; // Base64 data URL
  imageFileName?: string; // Original filename
  imageFileSize?: number; // File size in bytes
}
```

## Testing Workflows

### 1. File Upload Workflow

**Test Steps:**

1. Navigate to Admin Dashboard
2. Log in with password: `admin123`
3. Go to "Books", "Audiobooks", or "Gallery" tab
4. Click "Add" button
5. Fill in required fields
6. Either:
   - Click on upload area to select file, OR
   - Drag and drop file onto upload area
7. Verify file is processed and converted to Base64
8. See success toast notification
9. Confirm file name appears in form

**Expected Results:**

- File selected and processed without errors
- Drag-and-drop functionality works
- Toast notification shows success message with filename
- Form shows file is ready to upload

### 2. File Preview Workflow

**Test Steps:**

1. After uploading file, view the preview section
2. For images: See thumbnail preview
3. For audio: Use player controls
4. For PDFs: See message with download button

**Expected Results:**

- Image shows correctly sized thumbnail
- Audio player displays and is playable
- PDF shows appropriate message
- All interactive elements work

### 3. Persistence Workflow

**Test Steps:**

1. Upload a file and save the form
2. Refresh the page (Ctrl+R)
3. Navigate back to the same content type
4. View the saved item

**Expected Results:**

- File data persists across page reloads
- File preview still visible
- Filename and metadata retained
- No data loss

### 4. Download Workflow

**Test Steps:**

1. View a saved item with file
2. Click "Download File" button
3. Verify browser starts download

**Expected Results:**

- Download starts with original filename
- File saves to downloads folder
- File opens correctly in appropriate application

### 5. File Removal Workflow

**Test Steps:**

1. Edit a saved item with file
2. Click "X" button on file preview
3. Save the form
4. View the item again

**Expected Results:**

- File removed from form
- Preview disappears
- File info no longer shows in saved item
- Item saved without file

### 6. File Size Management

**Test Steps:**

1. Try uploading files near size limits:
   - PDF: Try 50MB+ (should fail)
   - Audio: Try 100MB+ (should fail)
   - Image: Try 20MB+ (should fail)
2. Upload valid sized file
3. Check file size display

**Expected Results:**

- Oversized files rejected with error message
- Valid files accepted and size displayed
- Format: "Size: X.XX MB" or appropriate unit

### 7. Multiple File Types

**Test Steps:**

1. Add book with PDF
2. Add audiobook with MP3
3. Add gallery photo with JPEG
4. Refresh page
5. Verify all files persist

**Expected Results:**

- All file types handle independently
- No cross-contamination between types
- All persist correctly
- All preview correctly

### 8. File Format Validation

**Test Steps:**

1. Try uploading wrong file type:
   - Upload image to PDF field
   - Upload PDF to audio field
   - Upload audio to image field
2. Verify browser file picker prevents this

**Expected Results:**

- File picker shows only allowed formats
- Uploading wrong type manually shows error
- Type validation prevents corruption

## Storage Considerations

### localStorage Limits

- Typical browser limit: 5-10MB per domain
- Large files may exceed limit
- Files are stored with entire AdminData structure
- Monitor storage usage via developer console

### Storage Optimization

- Image files: Use JPEG/WebP for smaller sizes
- Audio files: Use compressed formats (MP3, AAC)
- Clean up old files when no longer needed

## Error Handling

### File Upload Errors

1. **File Too Large**: Toast shows max size and actual size
2. **Invalid File Type**: Browser picker prevents selection
3. **Conversion Failed**: Toast shows error message
4. **Storage Failed**: Check browser storage limit

### Preview Errors

1. **Image Load Failed**: Image not displayed
2. **Audio Play Failed**: Shown in console
3. **Download Failed**: Toast shows error message

## Browser Compatibility

### Supported Browsers

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

### Storage APIs Used

- FileReader API (file conversion)
- Blob API (file handling)
- localStorage API (persistence)
- Data URLs (file representation)

## File Utility Functions

Located in `client/lib/fileUtils.ts`:

### fileToBase64(file: File): Promise<string>

Converts File to Base64 data URL.

### downloadBase64File(base64: string, filename: string): void

Triggers download of Base64 file.

### getFileSizeMB(base64: string): number

Calculates file size in MB from Base64.

### getTotalStorageUsed(): number

Gets total localStorage usage in MB.

### formatFileSize(bytes: number): string

Formats bytes to human-readable size (B, KB, MB, GB).

### getFileExtension(filename: string): string

Extracts file extension from filename.

### getFileTypeFromBase64(base64: string): string

Extracts MIME type from Base64 data URL.

## Test Coverage

### Unit Tests

- File utility functions: 24 tests passing
- Base64 conversion
- File type detection
- Size formatting
- Extension extraction

### Integration Testing

Manual testing should cover:

- All 3 content types (Books, Audiobooks, Gallery)
- All file operations (upload, preview, download, remove)
- Persistence across sessions
- Error conditions
- Edge cases

## Troubleshooting

### File Not Persisting

1. Check browser storage limit (F12 → Application → localStorage)
2. Clear other storage-heavy data
3. Check console for errors

### Preview Not Showing

1. Verify file Base64 is valid
2. Check MIME type in data URL
3. Try different browser
4. Check image format is supported

### Download Not Working

1. Verify browser allows downloads
2. Check download folder permissions
3. Try different file type
4. Check console for errors

### File Size Issues

1. Compress files before upload
2. Use appropriate format (JPEG vs PNG)
3. Split large audio files
4. Check localStorage limit

## Future Enhancements

- [ ] Server-side file storage (reduce localStorage usage)
- [ ] File compression before storage
- [ ] Drag-and-drop for multiple files
- [ ] File editing capabilities
- [ ] Video preview support
- [ ] Archive file support
- [ ] Thumbnail generation
- [ ] File versioning

## Security Considerations

- All files stored as Base64 in localStorage
- No validation of file content (relies on MIME type)
- Large files may expose user data if stored unencrypted
- Consider encryption for sensitive files
- Validate file content server-side in production

## Performance Notes

- Base64 increases file size by ~33%
- localStorage has size limits per domain
- Large file conversions block UI briefly
- Consider file size limits for better UX
- Lazy load file previews for large collections
