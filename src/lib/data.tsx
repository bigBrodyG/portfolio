
import { GraduationCap, School, Sparkles } from "lucide-react";

export type Project = {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  dataAiHint: string;
  githubUrl: string;
  liveUrl: string;
};

export type SchoolProject = {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  language?: string;
};

export const projects: Project[] = [
  {
    title: "Domotic Room",
    description: "A fully automated room controlled by a custom-built system using Arduino and ESP32 microcontrollers. This project integrates lighting, climate control, and smart devices into a unified dashboard, accessible via a web interface. It showcases practical skills in embedded systems programming, IoT, and creating seamless user experiences for smart home environments.",
    imageUrl: "/images/projects/domotic.jpg",
    tags: ["Arduino", "ESP32", "IoT", "Home Automation"],
    dataAiHint: "modern smart room with warm lighting and technology",
    githubUrl: "https://github.com/bigBrodyG/roboticsAI",
    liveUrl: "#",
  },
  {
    title: "To Be Defined",
    description: "A space reserved for a future project. Check back soon to see what I'm working on next. I'm always exploring new ideas and technologies, and I'm excited to share my next creation with you.",
    imageUrl: "/images/project-tbd.svg",
    tags: ["Coming Soon"],
    dataAiHint: "abstract question mark with gradient background",
    githubUrl: "https://github.com/bigBrodyG",
    liveUrl: "#",
  },
];

export const schoolProjects: SchoolProject[] = [
  {
    title: "Cybersec Training",
    description: "My solved challenges and more from cybersecurity training paths focused on competitions and practice.",
    tags: ["Cybersecurity", "CTF", "Python"],
    githubUrl: "https://github.com/bigBrodyG/cybersectraining",
    liveUrl: "#",
    language: "Python",
  },
  {
    title: "School Journey",
    description: "A living notebook of assignments, labs, and reflections from my school years—now published as a static site.",
    tags: ["School", "Portfolio", "Assembly"],
    githubUrl: "https://github.com/bigBrodyG/School_journey",
    liveUrl: "https://bigbrodyg.github.io/School_journey/",
    language: "Assembly",
  },
  {
    title: "C Exercises (Ugolotti)",
    description: "Hands-on C programming assignments for Professor Ugolotti, covering algorithms, data structures, and low-level tooling.",
    tags: ["C", "Algorithms", "School"],
    githubUrl: "https://github.com/bigBrodyG/CUgolot",
    liveUrl: "#",
    language: "C",
  },
  {
    title: "DIY JavaScript Labs",
    description: "Self-directed JavaScript experiments from the TDP class, exploring DOM, UI patterns, and interactive widgets.",
    tags: ["JavaScript", "TDP", "Frontend"],
    githubUrl: "https://github.com/bigBrodyG/DIYJavaScript",
    liveUrl: "https://bigbrodyg.github.io/DIYJavaScript/",
    language: "HTML",
  },
  {
    title: "ICT Java Projects",
    description: "Java coursework for ICT class featuring OOP fundamentals, GUI assignments, and backend experiments.",
    tags: ["Java", "OOP", "School"],
    githubUrl: "https://github.com/bigBrodyG/JavaProjects",
    liveUrl: "http://java.giordii.dev",
    language: "Java",
  },
  {
    title: "Showcase Site",
    description: "A modern web app that aggregates all of my GitHub repositories, projects, and exercises in one place.",
    tags: ["Web", "Portfolio", "JavaScript"],
    githubUrl: "https://github.com/bigBrodyG/ShowcaseSite",
    liveUrl: "http://showcase.giordii.dev/",
    language: "JavaScript",
  }
];

export const experiences: { title: string; school: string; date: string; description: string[]; details?: string[]; icon: React.ReactNode; }[] = [
  {
    title: "IT & Telecommunications",
    school: "ITIS Leonardo da Vinci, Parma",
    date: "2022 – 2027 (Expected)",
    icon: <School />,
    description: [
        "My journey began with a spark of curiosity in physics and chemistry, which drove me to push beyond the classroom—from participating in the Chemistry Olympics to competing in the Bocconi Mathematics Competitions. Every challenge fueled my passion for discovery.",
        "But I’ve never been content with theory alone—I love to build. In my second year, this curiosity led me into the world of embedded systems, where I experimented with Arduino, ESP32, and microcontrollers, transforming bold ideas into working prototypes.",
        "Then I discovered cybersecurity, and everything changed. What started as a school course evolved into a national training camp experience, culminating in a Silver Medal at the Olicyber National Finals in Turin. Four unforgettable days of tackling complex challenges solidified my drive to grow and excel in a field where innovation and security go hand in hand."
    ],
    details: [
        "1st year: Chemistry Olympics, Bocconi Mathematics Competition",
        "2nd year: Embedded systems projects (Arduino, ESP32, microcontrollers)",
        "3rd year: Bocconi Mathematics Competition, Cybersecurity training & competitions"
    ]
  },
  {
    title: "Graduated with 10/10",
    school: "Malpeli, I.C. Bocchi, Baganzola",
    date: "2019 – 2022",
    icon: <GraduationCap />,
    description: ["A period of constant exploration, where I built a solid academic foundation and developed the discipline and curiosity that continue to guide me today."],
  },
  {
    title: "Elementary School",
    school: "Elementari Palli, I.C. Bocchi, Parma",
    date: "2014 – 2019",
    icon: <Sparkles />,
    description: ["Where it all began—the first spark of curiosity and creativity, setting the stage for everything that followed."],
  },
];


export const experienceTimelineForAI = experiences
  .map(exp => `${exp.date}: ${exp.title} at ${exp.school}. ${exp.description.join(' ')} ${exp.details ? 'Notable experiences: ' + exp.details.join(', ') : ''}`)
  .join('\n');
