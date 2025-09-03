export const projects = [
  {
    title: "QuantumLeap",
    description: "A financial forecasting tool using machine learning to predict market trends with high accuracy.",
    imageUrl: "https://picsum.photos/600/400?random=1",
    tags: ["Python", "TensorFlow", "Next.js", "Chart.js"],
    dataAiHint: "finance tech",
  },
  {
    title: "BioSynth",
    description: "An interactive 3D modeling platform for genetic engineers to visualize and manipulate DNA structures.",
    imageUrl: "https://picsum.photos/600/400?random=2",
    tags: ["Three.js", "React", "WebAssembly", "Rust"],
    dataAiHint: "science abstract",
  },
  {
    title: "EcoTrack",
    description: "A mobile app that helps users track their carbon footprint and suggests sustainable alternatives.",
    imageUrl: "https://picsum.photos/600/400?random=3",
    tags: ["React Native", "Firebase", "Node.js"],
    dataAiHint: "nature environment",
  },
  {
    title: "Nova AI",
    description: "A generative art platform where users can create unique visuals by providing text prompts to an AI model.",
    imageUrl: "https://picsum.photos/600/400?random=4",
    tags: ["AI", "Next.js", "Vercel"],
    dataAiHint: "AI art",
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
