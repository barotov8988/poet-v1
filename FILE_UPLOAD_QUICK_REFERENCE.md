# File Upload System - Quick Reference

## What Was Implemented

### 1. Core Components

- **FileUploadInput**: Drag-and-drop file upload with Base64 conversion
- **FilePreviewManager**: File preview and download/remove functionality
- **AdminDashboard**: Integrated file uploads for all content types

### 2. Features

✅ Base64 file conversion (MIME type preserved)
✅ localStorage persistence (automatic on every change)
✅ File preview (images, audio, PDFs)
✅ Download functionality
✅ File removal capability
✅ File size limits by type
✅ Multiple file format support
✅ Error handling and user feedback

### 3. Supported Content Types

- **Books**: PDF uploads (max 50MB)
- **Audiobooks**: Audio uploads (max 100MB) - MP3, WAV, M4A, FLAC, AAC, WMA
- **Gallery Photos**: Image uploads (max 20MB) - JPG, JPEG, PNG, GIF, WEBP, SVG

## Quick Testing Checklist

```
[ ] Admin Login - Use password: admin123
[ ] Upload PDF to Book
  [ ] Create new book
  [ ] Upload PDF file
  [ ] See preview manager
  [ ] Download file
  [ ] Refresh page - file persists
  [ ] Edit and remove file

[ ] Upload Audio to Audiobook
  [ ] Create new audiobook
  [ ] Upload audio file
  [ ] Play preview
  [ ] Download file
  [ ] Refresh page - file persists

[ ] Upload Image to Gallery
  [ ] Create new gallery photo
  [ ] Upload image file
  [ ] See thumbnail preview
  [ ] Download file
  [ ] Refresh page - file persists

[ ] Edge Cases
  [ ] Try oversized files (should fail)
  [ ] Drag and drop files
  [ ] Edit existing item with file
  [ ] Remove file from existing item
  [ ] Upload then logout/login
```

## File Locations

| Component          | Path                                       |
| ------------------ | ------------------------------------------ |
| FileUploadInput    | `client/components/FileUploadInput.tsx`    |
| FilePreviewManager | `client/components/FilePreviewManager.tsx` |
| AdminContext       | `client/context/AdminContext.tsx`          |
| AdminDashboard     | `client/pages/AdminDashboard.tsx`          |
| File Utilities     | `client/lib/fileUtils.ts`                  |
| Tests              | `client/lib/utils.spec.ts`                 |

## Key Functions

### File Conversion

```typescript
fileToBase64(file: File): Promise<string>
// Returns: data:mime/type;base64,<data>
```

### File Download

```typescript
downloadBase64File(base64: string, filename: string): void
// Triggers browser download
```

### File Info

```typescript
formatFileSize(bytes: number): string
getFileExtension(filename: string): string
getFileTypeFromBase64(base64: string): string
```

## Data Structure

### Book with File

```typescript
{
  id: string;
  title: string;
  author: string;
  description: string;
  publishDate: string;
  pdfFile?: string;        // Base64 data URL
  pdfFileName?: string;    // Original filename
  pdfFileSize?: number;    // Bytes
}
```

### Audiobook with File

```typescript
{
  id: string;
  title: string;
  author: string;
  description: string;
  duration: number;
  audioFile?: string;      // Base64 data URL
  audioFileName?: string;  // Original filename
  audioFileSize?: number;  // Bytes
}
```

### GalleryPhoto with File

```typescript
{
  id: string;
  title: string;
  category: string;
  imageFile?: string;      // Base64 data URL
  imageFileName?: string;  // Original filename
  imageFileSize?: number;  // Bytes
}
```

## How It Works

### Upload Flow

1. User selects file (click or drag-drop)
2. File validation (size, type)
3. FileReader converts file → Base64
4. Base64 stored in form state
5. Form preview shows FilePreviewManager
6. User saves form
7. AdminContext persists to localStorage

### Persistence Flow

1. AdminContext hooks localStorage on mount
2. Loads saved AdminData from localStorage
3. Any change triggers save to localStorage
4. Page reload restores all files automatically

### Download Flow

1. User clicks "Download File" button
2. FilePreviewManager calls downloadBase64File()
3. Browser creates temporary link with data URL
4. Browser triggers download with original filename
5. User gets file in downloads folder

## Browser Storage

- **Stored in**: window.localStorage
- **Key**: "poetryPortfolioData"
- **Format**: JSON string of AdminData
- **Limit**: 5-50MB typical (varies by browser)
- **Persistence**: Until manually cleared

## Important Notes

⚠️ Base64 increases file size by ~33%
⚠️ localStorage has size limits
⚠️ Files are stored client-side only
⚠️ No server backup (local browser only)
✅ Works offline after initial load
✅ Automatic persistence
✅ No setup required
✅ Works on all modern browsers

## Common Issues & Solutions

### File Not Uploading

- Check file size limit
- Check file type (use file picker)
- Clear browser cache
- Check console for errors

### File Not Persisting

- Check localStorage enabled
- Check available storage space
- Clear conflicting data
- Try incognito mode

### Preview Not Showing

- Check Base64 format is valid
- Verify MIME type in data URL
- Try different browser
- Check file isn't corrupted

### Download Not Working

- Check browser download settings
- Verify file size reasonable
- Try different file
- Check console for errors

## Performance Tips

1. Use compressed image formats (JPEG/WebP)
2. Use lossy audio formats (MP3)
3. Limit file sizes as configured
4. Clean up old files periodically
5. Monitor storage usage

## Future Improvements

- Server-side storage integration
- File compression
- Multiple file upload
- Video preview
- File versioning
- Cloud backup
