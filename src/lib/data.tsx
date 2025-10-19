
import { GraduationCap, School, Sparkles } from "lucide-react";

export const projects = [
  {
    title: "Domotic Room",
    description: "A fully automated room controlled by a custom-built system using Arduino and ESP32 microcontrollers. This project integrates lighting, climate control, and smart devices into a unified dashboard, accessible via a web interface. It showcases practical skills in embedded systems programming, IoT, and creating seamless user experiences for smart home environments.",
    imageUrl: "/images/projects/domotic.jpg",
    tags: ["Arduino", "ESP32", "IoT", "Home Automation"],
    dataAiHint: "smart home technology",
    githubUrl: "https://github.com/bigBrodyG",
    liveUrl: "#",
  },
  {
    title: "To Be Defined",
    description: "A space reserved for a future project. Check back soon to see what I'm working on next. I'm always exploring new ideas and technologies, and I'm excited to share my next creation with you.",
    imageUrl: "/images/projects/tobedefined.jpg",
    tags: ["Coming Soon"],
    dataAiHint: "abstract technology",
    githubUrl: "https://github.com/bigBrodyG",
    liveUrl: "#",
  },
];

export const schoolProjects = [
  {
    title: "Cybersec Training",
    description: "My solved challenges, lab notes, and competition prep from cybersecurity training.",
    tags: ["Cybersecurity", "CTF", "Olicyber"],
    githubUrl: "https://github.com/bigBrodyG/cybersectraining",
    liveUrl: "#",
    imageUrl: null,
  },
  {
    title: "School Journey",
    description: "Assignments and experiments from class, published as a GitHub Pages showcase.",
    tags: ["School", "Web"],
    githubUrl: "https://github.com/bigBrodyG/School_journey",
    liveUrl: "https://bigbrodyg.github.io/School_journey/",
    imageUrl: null,
  },
  {
    title: "C Exercises (CUgolot)",
    description: "All my C-language exercises for Ugolotti's lessons, from fundamentals to systems work.",
    tags: ["C", "Algorithms"],
    githubUrl: "https://github.com/bigBrodyG/CUgolot",
    liveUrl: "#",
    imageUrl: null,
  },
  {
    title: "DIY JavaScript (TDP)",
    description: "Self-taught JavaScript journey from the TDP class, complete with interactive demos.",
    tags: ["JavaScript", "TDP"],
    githubUrl: "https://github.com/bigBrodyG/DIYJavaScript",
    liveUrl: "https://bigbrodyg.github.io/DIYJavaScript/",
    imageUrl: null,
  },
  {
    title: "Java Projects",
    description: "Coursework for the ICT Java class, covering OOP fundamentals and backend basics.",
    tags: ["Java", "OOP"],
    githubUrl: "https://github.com/bigBrodyG/JavaProjects",
    liveUrl: "http://java.giordii.dev",
    imageUrl: null,
  },
  {
    title: "Showcase Site",
    description: "Personal website aggregating repositories, projects, and exercises in a modern layout.",
    tags: ["Web", "Portfolio"],
    githubUrl: "https://github.com/bigBrodyG/ShowcaseSite",
    liveUrl: "http://showcase.giordii.dev/",
    imageUrl: null,
  }
];

export const experiences: { title: string; school: string; date: string; description: string[]; details?: string[]; icon: React.ReactNode; }[] = [
  {
    title: "IT & Telecommunications",
    school: "ITIS Leonardo da Vinci, Parma",
    date: "2022 - 2027 (Expected)",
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
    date: "2019 - 2022",
    icon: <GraduationCap />,
    description: ["A period of constant exploration, where I built a solid academic foundation and developed the discipline and curiosity that continue to guide me today."],
  },
  {
    title: "Elementary School",
    school: "Elementari Palli, I.C. Bocchi, Parma",
    date: "2014 - 2019",
    icon: <Sparkles />,
    description: ["Where it all began—the first spark of curiosity and creativity, setting the stage for everything that followed."],
  },
];


export const experienceTimelineForAI = experiences
  .map(exp => `${exp.date}: ${exp.title} at ${exp.school}. ${exp.description.join(' ')} ${exp.details ? 'Notable experiences: ' + exp.details.join(', ') : ''}`)
  .join('\n');
