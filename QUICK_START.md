# Quick Start Guide

## Getting Started

### First Time Setup

1. Open the application in your browser
2. You'll see the home page with featured poetry and collections
3. Browse around to explore the site

### Navigation

**Main Menu** (Top of page):

- **Home**: Back to homepage
- **Poems**: View all poems
- **Books**: Browse published books
- **Audiobooks**: Listen to narrations
- **Gallery**: View photo gallery
- **Biography**: Author biography and timeline
- **Admin**: Access admin panel
- **Language**: Switch between English, Russian, Tajik

## Exploring Content

### 📖 Reading Poems

1. Go to **Poems** page
2. Click "Read Full Poem" on any poem card
3. Read the complete poem with publication year
4. View related poems at the bottom

### 📕 Downloading Books

1. Go to **Books** page
2. Click **Download PDF** to download the book
3. Or click **Read Online** to view book details

### 🎵 Listening to Audiobooks

1. Go to **Audiobooks** page
2. Click **Listen** to open the audiobook player
3. Click **Download** to save the audio file
4. Use the audio player controls to play/pause

### 🖼️ Browsing Gallery

1. Go to **Gallery** page
2. Filter by category: All, Portraits, Events, Nature, Studio, Travel
3. Hover over any photo to see options
4. Click **View** or click the photo to open modal
5. In modal: Use arrows to navigate, click **Download** to save image

### 👤 Reading Biography

1. Go to **Biography** page
2. Read the author's biography
3. Scroll down to see **Timeline** of major events
4. View **Notable Quotes** collection

## Admin Panel

### Accessing Admin

1. Click **Admin** in the top navigation
2. Enter password: `admin123`
3. Click **Login**

### Admin Dashboard Features

**Sidebar Menu**:

- Poems (3 current)
- Books (2 current)
- Audiobooks (2 current)
- Gallery (9 current)
- Timeline (5 current)
- Notable Quotes (6 current)
- Biography (editor)

### Adding New Content

#### ➕ Add a Poem

1. Click **Poems** tab
2. Click **+ Add** button
3. Fill in:
   - **Poem Title**: Name of your poem
   - **Poem Text**: Full text of the poem
   - **Year**: Publication year
4. Click **Save**
5. New poem appears on Poems page immediately

#### ➕ Add a Book

1. Click **Books** tab
2. Click **+ Add** button
3. Fill in:
   - **Book Title**: Name of the book
   - **Author**: Your name
   - **Description**: Book summary
   - **Publish Date**: Year or date
   - **PDF URL** (optional): Link to PDF file
     - Example: `https://example.com/my-book.pdf`
4. Click **Save**
5. Book appears on Books page with download button (if URL provided)

#### ➕ Add an Audiobook

1. Click **Audiobooks** tab
2. Click **+ Add** button
3. Fill in:
   - **Book Title**: Name of the audiobook
   - **Author**: Your name
   - **Description**: Audiobook summary
   - **Duration**: Length in minutes
   - **Audio URL** (optional): Link to audio file
     - Example: `https://example.com/my-audio.mp3`
4. Click **Save**
5. Audiobook appears with player and download (if URL provided)

#### ➕ Add Gallery Photos

1. Click **Gallery** tab
2. Click **+ Add** button
3. Fill in:
   - **Photo Title**: Name of the photo
   - **Category**: Choose from list (Portraits, Events, Nature, etc.)
   - **Image URL** (optional): Web link to image
     - Example: `https://images.unsplash.com/photo-xxxxx`
4. Click **Save**
5. Photo appears in Gallery with thumbnail preview

#### ➕ Add Timeline Event

1. Click **Timeline** tab
2. Click **+ Add** button
3. Fill in:
   - **Year**: Event year
   - **Title**: Event name
   - **Description**: What happened
4. Click **Save**
5. Event appears on Biography page in chronological order

#### ➕ Add Quote

1. Click **Notable Quotes** tab
2. Click **+ Add** button
3. Fill in:
   - **Quote Text**: The quote
   - **Attribution** (optional): Who said it
4. Click **Save**
5. Quote appears on Biography page

#### ✏️ Edit Biography

1. Click **Biography** tab (last tab)
2. Current biography text is displayed
3. Click **Edit** button (pencil icon)
4. The form appears with current text
5. Edit the biography in the text area
6. Click **Save**
7. Updated biography appears on Biography page

### 📝 Editing Content

1. Find the item in the admin list
2. Click **Edit** button (pencil icon)
3. Make changes in the form
4. Click **Save**

### 🗑️ Deleting Content

1. Find the item in the admin list
2. Click **Delete** button (trash icon)
3. Item is immediately removed

## Helpful Tips

### Image URLs for Gallery

Use free image service URLs:

- Unsplash: `https://images.unsplash.com/photo-XXXXX?w=500&h=500&fit=crop`
- Pexels: `https://images.pexels.com/photos/XXXXX/pexels-photo-XXXXX.jpeg`
- Pixabay: `https://pixabay.com/get/[image-code].jpg`

### PDF & Audio URLs

- Host files on cloud storage (Google Drive, Dropbox, etc.)
- Get direct shareable links
- Example: `https://drive.google.com/uc?export=download&id=FILE_ID`

### Best Practices

- Use meaningful titles and descriptions
- Keep poems/excerpts under 300 characters for preview
- Categorize gallery photos consistently
- Add publication dates in correct format (YYYY)
- Verify download links are working before saving

## Data Safety

### Your Data

- All data saved in browser storage
- Persists even after closing browser
- Not stored on any server
- Delete browser data to reset app

### Backup

- Open DevTools (F12)
- Go to: **Application** → **Storage** → **Local Storage**
- Find `poetryPortfolioData`
- Copy the JSON data for backup

### Reset

- Open DevTools (F12)
- Go to: **Application** → **Storage** → **Local Storage**
- Click on your site URL
- Click the **Delete** button
- Refresh page (returns to sample data)

## Common Tasks

### Change Site Language

1. Click language button in top right (flag icon)
2. Select: English, Русский (Russian), or Tajik
3. Entire site translates

### Download Your Content

1. Use browser's **Save as** function
2. Or use admin panel to get direct links
3. Generate backups through browser DevTools

### Share Content

1. Copy page URL to share individual poems/books
2. Gallery images can be downloaded and shared
3. Audiobooks can be streamed or downloaded

## Troubleshooting

**Admin won't let me log in**

- Check password: exactly `admin123` (case-sensitive)
- Try clearing browser cache
- Disable browser extensions if issue persists

**Content I added disappeared**

- Check localStorage not deleted
- Try refreshing page with Ctrl+Shift+R (hard refresh)
- Check DevTools to verify data exists

**Images not showing in gallery**

- Check image URL is valid
- Try opening URL in new tab
- Use HTTPS URLs only
- Check image file format is supported (JPG, PNG, GIF, WebP)

**Download buttons not working**

- Verify the PDF/audio URL is accessible
- Try opening URL directly in browser
- Check file still exists at that location
- Use HTTPS URLs for all links

**Language not changing**

- Refresh page after selecting language
- Clear browser cache
- Try different browser

## Getting Help

If something isn't working:

1. Check the browser console for errors (F12 → Console)
2. Verify all URLs are correct and accessible
3. Try hard refresh: Ctrl+Shift+R or Cmd+Shift+R
4. Check IMPLEMENTATION_GUIDE.md for detailed documentation

## Next Steps

1. **Explore the app**: Visit each page to see how it works
2. **Add sample content**: Try adding a poem or photo to admin
3. **Test download**: Add a file URL and verify download works
4. **Switch languages**: Test the language switcher
5. **Edit biography**: Update author biography section

---

**Happy creating!** 📝✨

Your poetry portfolio is now ready to showcase your work.
