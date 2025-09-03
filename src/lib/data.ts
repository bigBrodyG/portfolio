export const projects = [
  {
    title: "Project Nebula",
    description: "A real-time collaborative code editor with integrated AI-powered debugging and code completion.",
    imageUrl: "https://picsum.photos/600/400?random=1",
    tags: ["Next.js", "Genkit", "Firebase", "Monaco Editor"],
    dataAiHint: "space galaxy",
  },
  {
    title: "Chrono-Syncer",
    description: "A decentralized event scheduling platform that uses blockchain to ensure privacy and prevent censorship.",
    imageUrl: "https://picsum.photos/600/400?random=2",
    tags: ["React", "Solidity", "Web3.js", "IPFS"],
    dataAiHint: "blockchain network",
  },
  {
    title: "MindScape VR",
    description: "A virtual reality experience for mental wellness, offering guided meditations in immersive, AI-generated environments.",
    imageUrl: "https://picsum.photos/600/400?random=3",
    tags: ["Unity", "C#", "Stable Diffusion", "VR"],
    dataAiHint: "virtual reality",
  },
  {
    title: "QuantumFlow",
    description: "A node-based interface for building and visualizing quantum computing circuits, simplifying algorithm design.",
    imageUrl: "https://picsum.photos/600/400?random=4",
    tags: ["Svelte", "TypeScript", "WebAssembly", "Rust"],
    dataAiHint: "quantum computing",
  },
];

export const experiences = [
  {
    title: "IT & Telecommunications",
    company: "ITIS Leonardo da Vinci, Parma",
    date: "2022 – 2027 (Expected)",
    description: "My journey began with a spark of curiosity in physics and chemistry, which drove me to push beyond the classroom—from participating in the Chemistry Olympics to competing in the Bocconi Mathematics Competitions. Every challenge fueled my passion for discovery. But I’ve never been content with theory alone—I love to build. In my second year, this curiosity led me into the world of embedded systems, where I experimented with Arduino, ESP32, and microcontrollers, transforming bold ideas into working prototypes. Then I discovered cybersecurity, and everything shifted. What started as a school course evolved into a national training camp experience, where I placed 69th in Italy and earned a seat at the Olicyber National Finals in Turin. Four unforgettable days of tackling complex challenges deepened my drive to grow and excel.",
  },
  {
    title: "Notable Experiences",
    company: "Extracurriculars",
    date: "1st - 3rd Year",
    description: "1st year: Chemistry Olympics, Bocconi Mathematics Competition. 2nd year: Embedded systems projects (Arduino, ESP32). 3rd year: Bocconi Mathematics Competition, Cybersecurity training & competitions.",
  },
  {
    title: "Middle School",
    company: "Malpeli, I.C. Bocchi, Baganzola",
    date: "2019 – 2022",
    description: "Graduated with 10/10. A period of constant exploration, where I built a solid academic foundation and developed the discipline and curiosity that continue to guide me today.",
  },
  {
    title: "Elementary School",
    company: "Elementari Palli, I.C. Bocchi, Parma",
    date: "2014 – 2019",
    description: "Where it all began—the first spark of curiosity and creativity, setting the stage for everything that followed.",
  },
];


export const experienceTimelineForAI = experiences
  .map(exp => `${exp.date}: ${exp.title} at ${exp.company}. ${exp.description}`)
  .join('\n');
