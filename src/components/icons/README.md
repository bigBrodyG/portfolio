# Devicon Icons

This directory contains React icon components generated from [devicon](https://github.com/devicon/devicon).

## 📦 Available Icons

All 578+ technology icons from devicon are available as React components.

## 🚀 Usage

Import and use icons in your components:

```tsx
import { IconReact, IconTypescript, IconNextjs } from '@/components/icons';

export function MyComponent() {
  return (
    <div className="flex gap-4">
      <IconReact className="w-8 h-8" />
      <IconTypescript className="w-8 h-8 text-blue-500" />
      <IconNextjs className="w-8 h-8" />
    </div>
  );
}
```

## 🎨 Styling

All icons accept standard SVG props, including:
- `className` - Add Tailwind classes or custom CSS classes
- `width` / `height` - Size the icon (or use `className="w-8 h-8"`)
- `fill` / `color` - Most icons use their original colors by default
- All other standard SVG attributes

### Examples

```tsx
// Custom size
<IconPython width={48} height={48} />

// Tailwind styling
<IconJavascript className="w-12 h-12 hover:scale-110 transition-transform" />

// Inline styles
<IconDocker style={{ width: 64, height: 64 }} />
```

## 📝 Icon Naming Convention

Icon components follow the pattern: `Icon{TechnologyName}`

The technology name is in PascalCase. For example:
- `javascript` → `IconJavascript`
- `react` → `IconReact`
- `node-js` → `IconNodejs` (hyphens removed)
- `dot-net` → `IconDotNet`

## 🔄 Regenerating Icons

To regenerate all icon components from the devicon-master source:

```bash
npm run generate-icons
```

This will:
1. Read all icons from `devicon-master/devicon.json`
2. Generate React components in `src/components/icons/`
3. Update the `index.tsx` file with all exports

## 🛠️ How It Works

The generation script (`scripts/generate-icons.js`):
1. Reads the devicon metadata from `devicon.json`
2. For each icon, finds the SVG file (preferring "original" or "plain" variants)
3. Extracts the SVG content and wraps it in a React component
4. Generates TypeScript files with proper types
5. Creates a barrel export in `index.tsx`

## 📚 Available Icons (Sample)

<details>
<summary>Click to see partial list</summary>

- IconReact
- IconTypescript
- IconJavascript
- IconNextjs
- IconNodejs
- IconPython
- IconRust
- IconGo
- IconDocker
- IconKubernetes
- IconAws
- IconAzure
- IconGit
- IconGithub
- IconVscode
- IconFigma
- IconTailwindcss
- ...and 560+ more!

</details>

## 🔗 Resources

- [Devicon Official Site](https://devicon.dev/)
- [Devicon GitHub](https://github.com/devicon/devicon)
- [Browse All Icons](https://devicon.dev/)
