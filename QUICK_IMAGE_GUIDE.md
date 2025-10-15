# 🚀 Quick Guide: Add Your Images (3 Simple Steps)

## Step 1: Create the Folder
```bash
mkdir -p public/images/learning
```

## Step 2: Add Your Images
Copy your images to `public/images/learning/`:
```
public/
  images/
    learning/
      maker-dojo.jpg      <-- Your image here
      python-workshop.jpg <-- Your image here
      london-trip.jpg     <-- Your image here
```

## Step 3: Update the File
Edit: `src/lib/learning-data.ts`

**Find this:**
```typescript
{
  name: "Maker Dojo - Summer Camp",
  imageUrl: "https://summercamp.makerdojo.it/...",  // Old external URL
}
```

**Change to:**
```typescript
{
  name: "Maker Dojo - Summer Camp",
  imageUrl: "/images/learning/maker-dojo.jpg",  // ✅ Your local image!
}
```

## That's It! 🎉

Your custom images will now show in the Learning & Growth section!

---

## Current Activities to Add Images For:

Edit `src/lib/learning-data.ts` and update these `imageUrl` values:

```typescript
export const learningCategories = [
  {
    title: "Coding & Robotics",
    activities: [
      {
        name: "Maker Dojo - Summer Camp",
        imageUrl: "/images/learning/YOUR_IMAGE_1.jpg", // 👈 Edit here
      },
      {
        name: "Tech Starting Approach Lab with CASCO Learning",
        imageUrl: "/images/learning/YOUR_IMAGE_2.jpg", // 👈 Edit here
      },
      {
        name: "Python Stage",
        imageUrl: "/images/learning/YOUR_IMAGE_3.jpg", // 👈 Edit here
      },
      {
        name: "CoderDojo Parma",
        imageUrl: "/images/learning/YOUR_IMAGE_4.jpg", // 👈 Add this line!
      },
    ],
  },
  {
    title: "Languages & Culture",
    activities: [
      {
        name: "Study Trip to London",
        imageUrl: "/images/learning/YOUR_IMAGE_5.jpg", // 👈 Add this line!
      },
    ],
  },
  // ... add imageUrl to any other activities you want!
];
```

---

## Image Tips:

✅ **Recommended size**: 800x400px or 1200x600px  
✅ **Format**: WebP, JPEG, or PNG  
✅ **File size**: Under 500KB  
✅ **Naming**: Use lowercase with hyphens (e.g., `maker-dojo.jpg`)

---

## Test It:

1. Save the file
2. Refresh your browser
3. Go to `/experience` page
4. Click on any activity card
5. See your custom image! 🖼️

For detailed instructions, see: `ADDING_LEARNING_IMAGES.md`
