
import { GraduationCap, School, Sparkles } from "lucide-react";

export const projects = [
  {
    title: "Maker Dojo - Summer Camp 2021",
    description: "During a two-week intensive coding experience with Maker Dojo, I immersed myself in the world of Arduino programming, electronics, and collaborative problem-solving. Through daily hands-on projects, I learned how to build and program embedded systems using sensors, actuators, and microcontrollers. Working in a team environment taught me how to share responsibilities, communicate technical ideas effectively, and adapt quickly to challenges. This experience significantly strengthened my skills in C/C++ for Arduino, deepened my understanding of circuit design, and helped me grow as a team player and creative thinker in tech-focused environments.",
    imageUrl: "https://summercamp.makerdojo.it/wp-content/uploads/2023/04/Montecreto-900x641-1.webp",
    tags: ["Arduino", "C/C++", "Electronics", "Teamwork"],
    dataAiHint: "summer camp coding",
  },
  {
    title: "Chrono-Syncer",
    description: "A decentralized event scheduling platform that uses blockchain to ensure privacy and prevent censorship.",
    imageUrl: "https://picsum.photos/600/400?random=2",
    tags: ["React", "Solidity", "Web3.js", "IPFS"],
    dataAiHint: "blockchain network",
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
        "Then I discovered cybersecurity, and everything shifted. What started as a school course evolved into a national training camp experience, where I placed 69th in Italy and earned a seat at the Olicyber National Finals in Turin. Four unforgettable days of tackling complex challenges deepened my drive to grow and excel."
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
