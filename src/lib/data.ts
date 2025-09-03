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
    title: "Lead AI Architect",
    company: "Innovatech Dynamics",
    date: "2021 - Present",
    description: "Architected and led the development of a proprietary AI engine, improving data processing speeds by 300%. Spearheaded a team of 15 engineers.",
  },
  {
    title: "Senior Software Engineer",
    company: "DataDriven Inc.",
    date: "2018 - 2021",
    description: "Developed scalable microservices for real-time data analysis. Enhanced system reliability by 40% through implementing robust testing protocols.",
  },
  {
    title: "Software Engineer",
    company: "CodeGenius",
    date: "2016 - 2018",
    description: "Contributed to the flagship product by developing key features. Collaborated in an agile environment to deliver high-quality software on schedule.",
  },
  {
    title: "R&D Intern",
    company: "FutureLabs",
    date: "2015",
    description: "Researched emerging technologies in machine learning and presented findings that influenced the company's new R&D direction.",
  },
];


export const experienceTimelineForAI = experiences
  .map(exp => `${exp.date}: ${exp.title} at ${exp.company}. ${exp.description}`)
  .join('\n');
