
import { GraduationCap, School, Sparkles } from "lucide-react";

export const projects = [
  {
    title: "Quantum State Simulator",
    description: "A web application for simulating and visualizing quantum states on the Bloch sphere. This project combines my passion for physics and programming, providing an intuitive tool for students and enthusiasts to explore the principles of quantum mechanics. It features interactive controls to manipulate quantum bits (qubits) and observe their behavior in real-time.",
    imageUrl: "https://picsum.photos/600/400?random=3",
    tags: ["React", "TypeScript", "Three.js", "Quantum Computing"],
    dataAiHint: "quantum physics",
    githubUrl: "https://github.com/bigBrodyG",
    liveUrl: "#",
  },
  {
    title: "Particle Collision Analyzer",
    description: "A data analysis tool that processes and visualizes data from simulated high-energy particle collisions. Leveraging my skills in Python and data science, this project identifies particle tracks, calculates energies, and reconstructs decay events to help uncover underlying physics principles in a clear, graphical interface.",
    imageUrl: "https://picsum.photos/600/400?random=4",
    tags: ["Python", "Data Visualization", "Physics", "Data Analysis"],
    dataAiHint: "particle accelerator",
    githubUrl: "https://github.com/bigBrodyG",
    liveUrl: "#",
  },
];

export const schoolProjects = [
  {
    title: "AI Dev",
    description: "Exploring AI development concepts and creating intelligent applications.",
    tags: ["AI", "Python"],
    githubUrl: "https://pastebin.com/raw/eearx7eM",
    liveUrl: "#",
    imageUrl: `https://picsum.photos/seed/ai-dev/600/400`,
    dataAiHint: "artificial intelligence",
  },
  {
    title: "Cybersec Training",
    description: "A repository of my journey and projects in cybersecurity.",
    tags: ["Cybersecurity", "CTF"],
    githubUrl: "https://github.com/bigBrodyG/cybersectraining",
    liveUrl: "#",
    imageUrl: `https://picsum.photos/seed/cybersec/600/400`,
    dataAiHint: "cyber security",
  },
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
