export const projects = [
  {
    title: "Maker Dojo - Summer Camp 2021",
    description: "A two-week intensive coding camp focused on Arduino, electronics, and collaborative problem-solving. I built and programmed embedded systems, strengthened my C/C++ skills, and learned to work effectively in a team.",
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

export const experiences: { title: string; company: string; date: string; description: string; }[] = [
 
];


export const experienceTimelineForAI = experiences
  .map(exp => `${exp.date}: ${exp.title} at ${exp.company}. ${exp.description}`)
  .join('\n');
