# 📸 Adding Your Own Images to Learning & Growth Section

## Overview
The Learning & Growth section displays activities with images. You can add your own custom images in two ways:

## Method 1: Using Local Images (Recommended)

### Step 1: Add Images to Public Folder
1. Create an images folder in `public/` if it doesn't exist:
   ```
   public/
     images/
       learning/          <-- Create this folder
         maker-dojo.jpg
         python-stage.jpg
         london-trip.jpg
         etc...
   ```

2. Place your images in `public/images/learning/`
   - Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`
   - Recommended size: 800x400px to 1200x600px
   - Keep file sizes under 500KB for optimal loading

### Step 2: Update the Data File
Edit `src/lib/learning-data.ts` and change the `imageUrl` property:

**Before:**
```typescript
{
  name: "Maker Dojo - Summer Camp",
  type: "Summer Camp",
  year: 2021,
  location: "Montecreto (IT)",
  description: "Immersive coding, robotics...",
  imageUrl: "https://summercamp.makerdojo.it/...", // External URL
},
```

**After:**
```typescript
{
  name: "Maker Dojo - Summer Camp",
  type: "Summer Camp",
  year: 2021,
  location: "Montecreto (IT)",
  description: "Immersive coding, robotics...",
  imageUrl: "/images/learning/maker-dojo.jpg", // Local image
},
```

### Step 3: Verify
Your images will now load from your local files instead of external URLs!

---

## Method 2: Using External URLs (Current Method)

If you prefer to host images externally (e.g., on a CDN, cloud storage, or image hosting service):

1. Upload your image to your preferred hosting service:
   - **Imgur**: https://imgur.com/upload
   - **Cloudinary**: https://cloudinary.com/
   - **GitHub**: Host in your repo (not recommended for large images)
   - **Google Drive/Dropbox** (need direct link)

2. Get the direct image URL (must end with `.jpg`, `.png`, etc.)

3. Update `src/lib/learning-data.ts`:
   ```typescript
   {
     name: "My Activity",
     imageUrl: "https://your-image-host.com/path/to/image.jpg",
   },
   ```

---

## Complete Example

Here's how to update all activities in `src/lib/learning-data.ts`:

```typescript
export const learningCategories = [
  {
    title: "Coding & Robotics",
    activities: [
      {
        name: "Maker Dojo - Summer Camp",
        type: "Summer Camp",
        year: 2021,
        location: "Montecreto (IT)",
        description: "Immersive coding, robotics, and home automation camp...",
        imageUrl: "/images/learning/maker-dojo.jpg", // ✅ Local image
      },
      {
        name: "Python Stage",
        type: "Workshop",
        year: 2025,
        location: "UNIPR Parma (IT)",
        description: "Intensive 10-day workshop on Python...",
        imageUrl: "/images/learning/python-workshop.jpg", // ✅ Local image
      },
      {
        name: "CoderDojo Parma",
        type: "Workshop",
        year: 2018,
        location: "Parma (IT)",
        description: "My first introduction to coding...",
        // imageUrl: undefined // ⚠️ No image - will use placeholder
      },
    ],
  },
  {
    title: "Languages & Culture",
    activities: [
      {
        name: "Study Trip to London",
        type: "Study Trip",
        year: 2025,
        location: "UKLC Chester University (GB)",
        description: "A linguistic and cultural immersion...",
        imageUrl: "/images/learning/london-trip.jpg", // ✅ Local image
      },
    ],
  },
];
```

---

## Image Guidelines

### Optimal Specifications
- **Dimensions**: 800x400px to 1200x600px (2:1 or 16:9 aspect ratio)
- **Format**: WebP (best), JPEG, or PNG
- **File Size**: Under 500KB (compress if needed)
- **Quality**: 80-85% compression for web

### Image Optimization Tools
- **Online**: 
  - TinyPNG: https://tinypng.com/
  - Squoosh: https://squoosh.app/
- **Command Line**:
  ```bash
  # Convert to WebP (best format)
  npm install -g sharp-cli
  sharp -i input.jpg -o output.webp --quality 85
  ```

### Naming Convention
Use descriptive, lowercase names with hyphens:
- ✅ `maker-dojo-2021.jpg`
- ✅ `python-workshop.webp`
- ✅ `london-study-trip.jpg`
- ❌ `IMG_1234.jpg`
- ❌ `photo 1.png`

---

## Fallback Behavior

If you **don't** provide an `imageUrl`, the system will use a random placeholder:
```typescript
{
  name: "My Activity",
  // No imageUrl property
}
// Will show: https://picsum.photos/800/400?random=X
```

To explicitly set no image and use placeholder, you can:
1. Omit the `imageUrl` property entirely, OR
2. Set it to `undefined`

---

## Quick Start Commands

```bash
# Create the images folder
mkdir -p public/images/learning

# Copy your images (example)
cp ~/Downloads/my-photo.jpg public/images/learning/activity-name.jpg

# Verify images exist
ls -la public/images/learning/
```

---

## Troubleshooting

### Image Not Showing?
1. **Check the path**: Make sure it starts with `/images/learning/`
2. **Check file exists**: Verify file is in `public/images/learning/`
3. **Check file extension**: Must match exactly (case-sensitive)
4. **Check browser console**: Look for 404 errors
5. **Try absolute URL**: Test with an external URL first

### Image Too Large?
- Compress it using TinyPNG or Squoosh
- Convert to WebP format for better compression
- Resize to max 1200px width

### Wrong Aspect Ratio?
The card displays images in a 16:9 or 2:1 ratio. Crop or resize your images to match:
- 800x400px
- 1200x600px
- 1600x800px

---

## Example: Adding 3 New Images

1. **Prepare your images:**
   ```bash
   public/images/learning/
     maker-dojo.jpg
     python-stage.webp
     london-trip.jpg
   ```

2. **Update the data file** (`src/lib/learning-data.ts`):
   ```typescript
   // Find each activity and update imageUrl
   imageUrl: "/images/learning/maker-dojo.jpg",
   imageUrl: "/images/learning/python-stage.webp",
   imageUrl: "/images/learning/london-trip.jpg",
   ```

3. **Save and refresh** your browser!

---

## Need Help?

- Images not loading? Check browser DevTools Console (F12)
- Need image editing? Try GIMP (free) or Photopea (online)
- Need image hosting? Imgur or Cloudinary are great free options

Your images will make the Learning & Growth section more personal and engaging! 🎨
