# 🚀 Quick Reference Card - Devicon Icons

## 🔍 Find Icons
```bash
npm run find-icon <name>
```

## 📦 Import
```tsx
import { IconReact, IconTypescript } from '@/components/icons';
```

## 🎨 Use
```tsx
<IconReact className="w-12 h-12" />
```

## 📚 Common Icons

| Category | Icons |
|----------|-------|
| **Frontend** | IconReact, IconVuejs, IconAngular, IconNextjs, IconSvelte |
| **Backend** | IconNodejs, IconPython, IconRust, IconGo, IconJava |
| **Database** | IconPostgresql, IconMongodb, IconMysql, IconRedis |
| **DevOps** | IconDocker, IconKubernetes, IconGit, IconGithub |
| **Cloud** | IconAmazonwebservices, IconAzure, IconGooglecloud |
| **Languages** | IconJavascript, IconTypescript, IconPython, IconRust |
| **CSS** | IconTailwindcss, IconBootstrap, IconSass |
| **Tools** | IconVscode, IconFigma, IconPostman |

## 💡 Quick Examples

### Grid
```tsx
<div className="grid grid-cols-4 gap-4">
  <IconReact className="w-12 h-12" />
  <IconTypescript className="w-12 h-12" />
  <IconDocker className="w-12 h-12" />
  <IconKubernetes className="w-12 h-12" />
</div>
```

### With Tooltip
```tsx
<div title="React" className="group relative">
  <IconReact className="w-12 h-12" />
</div>
```

### Hover Effect
```tsx
<IconDocker className="w-12 h-12 hover:scale-110 transition-transform" />
```

### Responsive Size
```tsx
<IconNextjs className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16" />
```

## 🔄 Regenerate
```bash
npm run generate-icons
```

## 📖 Full Docs
- Project: `DEVICON_ICONS.md`
- Icons: `src/components/icons/README.md`
- Examples: `src/components/icons/icon-examples.tsx`

## 🌐 Browse All
https://devicon.dev/

---
**Total Available**: 578+ icons 🎉
