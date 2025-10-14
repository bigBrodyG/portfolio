# Devicon Icons Integration

This project now includes all 578+ technology icons from [devicon](https://github.com/devicon/devicon) as React components!

## 📚 Quick Start

### 1. Find an Icon

```bash
npm run find-icon react
# or
node scripts/find-icon.js python
```

This will show you matching icons and how to import them.

### 2. Import and Use

```tsx
import { IconReact, IconTypescript, IconPython } from '@/components/icons';

export function TechStack() {
  return (
    <div className="flex gap-4">
      <IconReact className="w-12 h-12" />
      <IconTypescript className="w-12 h-12" />
      <IconPython className="w-12 h-12" />
    </div>
  );
}
```

## 🎨 Styling Examples

### Size with Tailwind
```tsx
<IconJavascript className="w-8 h-8" />      // 32x32px
<IconJavascript className="w-16 h-16" />    // 64x64px
<IconJavascript className="w-24 h-24" />    // 96x96px
```

### Custom Colors
```tsx
// Most icons have built-in colors
<IconReact />

// You can override with text color for some icons
<IconGithub className="text-gray-800 dark:text-white" />
```

### Hover Effects
```tsx
<IconDocker className="w-12 h-12 hover:scale-110 transition-transform cursor-pointer" />
```

### Responsive Sizes
```tsx
<IconNextjs className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16" />
```

## 📦 Available Icons (Partial List)

### Frontend Frameworks
- `IconReact` - React
- `IconVuejs` - Vue.js
- `IconAngular` - Angular
- `IconNextjs` - Next.js
- `IconNuxtjs` - Nuxt.js
- `IconSvelte` - Svelte

### Backend & Runtime
- `IconNodejs` - Node.js
- `IconDeno` - Deno
- `IconBun` - Bun
- `IconExpress` - Express
- `IconNestjs` - NestJS
- `IconFastapi` - FastAPI

### Languages
- `IconJavascript` - JavaScript
- `IconTypescript` - TypeScript
- `IconPython` - Python
- `IconRust` - Rust
- `IconGo` - Go
- `IconJava` - Java
- `IconCsharp` - C#
- `IconPhp` - PHP
- `IconRuby` - Ruby

### Databases
- `IconPostgresql` - PostgreSQL
- `IconMongodb` - MongoDB
- `IconMysql` - MySQL
- `IconRedis` - Redis
- `IconCassandra` - Cassandra
- `IconFirebase` - Firebase

### DevOps & Cloud
- `IconDocker` - Docker
- `IconKubernetes` - Kubernetes
- `IconAmazonwebservices` - AWS
- `IconAzure` - Azure
- `IconGooglecloud` - Google Cloud
- `IconGit` - Git
- `IconGithub` - GitHub
- `IconGitlab` - GitLab

### UI & Design
- `IconTailwindcss` - Tailwind CSS
- `IconBootstrap` - Bootstrap
- `IconMaterialui` - Material UI
- `IconFigma` - Figma
- `IconAdobe` - Adobe

### Tools & Editors
- `IconVscode` - VS Code
- `IconVim` - Vim
- `IconJetbrains` - JetBrains
- `IconPostman` - Postman

...and 500+ more!

## 🔧 Scripts

### Generate All Icons
Regenerates all icon components from devicon-master:
```bash
npm run generate-icons
```

### Find Icons
Search for specific icons:
```bash
npm run find-icon <search-term>

# Examples:
npm run find-icon react
npm run find-icon python
npm run find-icon aws
```

## 📁 File Structure

```
src/components/icons/
├── index.tsx                 # Barrel export (all icons)
├── README.md                 # Detailed documentation
├── icon-showcase.tsx         # Demo component
├── react.tsx                 # Individual icon components
├── typescript.tsx
├── python.tsx
└── ... (578+ more)

scripts/
├── generate-icons.js         # Icon generation script
└── find-icon.js              # Icon search utility

devicon-master/               # Source SVG files
└── devicon-master/
    └── icons/
        ├── react/
        ├── typescript/
        └── ...
```

## 💡 Tips

1. **Search Before You Import**: Use `npm run find-icon` to find the exact component name
2. **Check Original Colors**: Most icons use their official brand colors
3. **Use Consistent Sizes**: Stick to Tailwind's size scale (w-8, w-12, w-16, etc.)
4. **Accessibility**: Add `aria-label` for icon-only buttons
   ```tsx
   <button aria-label="React documentation">
     <IconReact className="w-6 h-6" />
   </button>
   ```

## 🔄 Updating Icons

To update to the latest devicon icons:

1. Pull latest devicon-master:
   ```bash
   cd devicon-master
   git pull origin master
   ```

2. Regenerate components:
   ```bash
   npm run generate-icons
   ```

## 🌐 Resources

- **Browse All Icons**: https://devicon.dev/
- **Devicon GitHub**: https://github.com/devicon/devicon
- **Report Issues**: Check if icon exists in devicon first

## 📄 License

Icons are from devicon (MIT License)
Generated components are part of this project
