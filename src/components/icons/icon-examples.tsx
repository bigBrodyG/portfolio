/**
 * Example: How to use devicon icons in your components
 * 
 * This file shows various patterns for using the generated icons
 */

import {
  // Frontend
  IconReact,
  IconNextjs,
  IconTypescript,
  IconTailwindcss,
  
  // Backend
  IconNodejs,
  IconPython,
  IconRust,
  IconGo,
  
  // Databases
  IconPostgresql,
  IconMongodb,
  IconFirebase,
  
  // DevOps
  IconDocker,
  IconKubernetes,
  IconGit,
  IconGithub,
  
  // Tools
  IconVscode,
  IconFigma,
} from '@/components/icons';

// Example 1: Simple Icon Grid
export function TechStackGrid() {
  const technologies = [
    { icon: IconReact, name: 'React' },
    { icon: IconNextjs, name: 'Next.js' },
    { icon: IconTypescript, name: 'TypeScript' },
    { icon: IconTailwindcss, name: 'Tailwind' },
    { icon: IconNodejs, name: 'Node.js' },
    { icon: IconPostgresql, name: 'PostgreSQL' },
  ];

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
      {technologies.map(({ icon: Icon, name }) => (
        <div key={name} className="flex flex-col items-center gap-2">
          <Icon className="w-16 h-16" />
          <span className="text-sm">{name}</span>
        </div>
      ))}
    </div>
  );
}

// Example 2: Animated Skill Cards
export function SkillCards() {
  const skills = [
    {
      category: 'Frontend',
      icon: IconReact,
      technologies: [
        { icon: IconReact, name: 'React' },
        { icon: IconNextjs, name: 'Next.js' },
        { icon: IconTailwindcss, name: 'Tailwind' },
      ],
    },
    {
      category: 'Backend',
      icon: IconNodejs,
      technologies: [
        { icon: IconNodejs, name: 'Node.js' },
        { icon: IconPython, name: 'Python' },
        { icon: IconRust, name: 'Rust' },
      ],
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {skills.map(({ category, icon: CategoryIcon, technologies }) => (
        <div
          key={category}
          className="p-6 rounded-2xl border bg-card hover:shadow-xl transition-all"
        >
          <div className="flex items-center gap-3 mb-4">
            <CategoryIcon className="w-8 h-8" />
            <h3 className="text-xl font-bold">{category}</h3>
          </div>
          <div className="flex gap-4">
            {technologies.map(({ icon: Icon, name }) => (
              <div key={name} className="group relative">
                <Icon className="w-12 h-12 transition-transform group-hover:scale-110" />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Example 3: Floating Icon Animation
export function FloatingTechIcons() {
  const icons = [
    { Icon: IconReact, delay: 0 },
    { Icon: IconTypescript, delay: 0.2 },
    { Icon: IconDocker, delay: 0.4 },
    { Icon: IconKubernetes, delay: 0.6 },
  ];

  return (
    <div className="relative h-64 w-full">
      {icons.map(({ Icon, delay }, i) => (
        <div
          key={i}
          className="absolute animate-float"
          style={{
            left: `${25 * i + 10}%`,
            animationDelay: `${delay}s`,
          }}
        >
          <Icon className="w-16 h-16 opacity-20 hover:opacity-100 transition-opacity" />
        </div>
      ))}
    </div>
  );
}

// Example 4: Tech Stack Timeline
export function TechTimeline() {
  const timeline = [
    {
      year: '2024',
      technologies: [
        { icon: IconNextjs, name: 'Next.js' },
        { icon: IconTailwindcss, name: 'Tailwind' },
      ],
    },
    {
      year: '2023',
      technologies: [
        { icon: IconReact, name: 'React' },
        { icon: IconTypescript, name: 'TypeScript' },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {timeline.map(({ year, technologies }) => (
        <div key={year} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
              {year}
            </div>
            <div className="w-0.5 flex-1 bg-primary/20 mt-2" />
          </div>
          <div className="flex gap-3 pt-4">
            {technologies.map(({ icon: Icon, name }) => (
              <div key={name} title={name}>
                <Icon className="w-10 h-10" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Example 5: Hero Tech Stack Display
export function HeroTechStack() {
  return (
    <div className="flex items-center gap-3 text-muted-foreground">
      <span className="text-sm">Built with</span>
      <div className="flex items-center gap-2">
        <IconReact className="w-5 h-5" />
        <span className="text-sm">+</span>
        <IconNextjs className="w-5 h-5" />
        <span className="text-sm">+</span>
        <IconTypescript className="w-5 h-5" />
        <span className="text-sm">+</span>
        <IconTailwindcss className="w-5 h-5" />
      </div>
    </div>
  );
}

// Example 6: Project Tech Stack Badge
export function ProjectTechStack({ technologies }: { technologies: string[] }) {
  // Map technology names to icons
  const iconMap: Record<string, React.ComponentType<any>> = {
    react: IconReact,
    nextjs: IconNextjs,
    typescript: IconTypescript,
    nodejs: IconNodejs,
    python: IconPython,
    docker: IconDocker,
    git: IconGit,
    // Add more as needed
  };

  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((tech) => {
        const Icon = iconMap[tech.toLowerCase()];
        if (!Icon) return null;
        
        return (
          <div
            key={tech}
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm"
          >
            <Icon className="w-4 h-4" />
            <span className="capitalize">{tech}</span>
          </div>
        );
      })}
    </div>
  );
}

// Example 7: Animated Rotating Tech Icons
export function RotatingTechDisplay() {
  const technologies = [
    IconReact,
    IconTypescript,
    IconNodejs,
    IconDocker,
    IconKubernetes,
    IconPostgresql,
  ];

  return (
    <div className="relative w-64 h-64">
      {technologies.map((Icon, i) => {
        const angle = (i * 360) / technologies.length;
        return (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              transform: `rotate(${angle}deg) translateY(-100px) rotate(-${angle}deg)`,
            }}
          >
            <Icon className="w-12 h-12 hover:scale-125 transition-transform" />
          </div>
        );
      })}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center">
        <span className="text-lg font-bold">Tech Stack</span>
      </div>
    </div>
  );
}

// Add to your tailwind.config if using floating animation:
// animation: {
//   float: 'float 3s ease-in-out infinite',
// },
// keyframes: {
//   float: {
//     '0%, 100%': { transform: 'translateY(0)' },
//     '50%': { transform: 'translateY(-20px)' },
//   },
// },
