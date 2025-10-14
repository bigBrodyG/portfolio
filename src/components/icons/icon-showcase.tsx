/**
 * Example component showing how to use the generated devicon icons
 * 
 * Import this in your page or component to see a demo of the icons
 */

import {
  IconReact,
  IconTypescript,
  IconJavascript,
  IconNextjs,
  IconNodejs,
  IconPython,
  IconRust,
  IconGo,
  IconDocker,
  IconKubernetes,
  IconGit,
  IconGithub,
  IconVscode,
  IconFigma,
  IconTailwindcss,
  IconPostgresql,
  IconMongodb,
  IconGraphql,
  IconFirebase,
  IconAmazonwebservices,
} from '@/components/icons';

export function IconShowcase() {
  const icons = [
    { component: IconReact, name: 'React' },
    { component: IconTypescript, name: 'TypeScript' },
    { component: IconJavascript, name: 'JavaScript' },
    { component: IconNextjs, name: 'Next.js' },
    { component: IconNodejs, name: 'Node.js' },
    { component: IconPython, name: 'Python' },
    { component: IconRust, name: 'Rust' },
    { component: IconGo, name: 'Go' },
    { component: IconDocker, name: 'Docker' },
    { component: IconKubernetes, name: 'Kubernetes' },
    { component: IconGit, name: 'Git' },
    { component: IconGithub, name: 'GitHub' },
    { component: IconVscode, name: 'VS Code' },
    { component: IconFigma, name: 'Figma' },
    { component: IconTailwindcss, name: 'Tailwind' },
    { component: IconPostgresql, name: 'PostgreSQL' },
    { component: IconMongodb, name: 'MongoDB' },
    { component: IconGraphql, name: 'GraphQL' },
    { component: IconFirebase, name: 'Firebase' },
    { component: IconAmazonwebservices, name: 'AWS' },
  ];

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Devicon Icons Showcase</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        All {icons.length} icons shown below are generated from devicon-master.
        There are 578+ icons available in total!
      </p>
      
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-6">
        {icons.map(({ component: Icon, name }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
          >
            <Icon className="w-12 h-12 group-hover:scale-110 transition-transform" />
            <span className="text-xs text-center text-gray-600 dark:text-gray-400">
              {name}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">Usage Example</h3>
        <pre className="bg-white dark:bg-gray-800 p-4 rounded overflow-x-auto">
          <code>{`import { IconReact, IconTypescript } from '@/components/icons';

export function MyComponent() {
  return (
    <div className="flex gap-4">
      <IconReact className="w-8 h-8" />
      <IconTypescript className="w-8 h-8" />
    </div>
  );
}`}</code>
        </pre>
      </div>
    </div>
  );
}
