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
];

export const experiences: { title: string; company: string; date: string; description: string; }[] = [
  {
    title: "Cybersecurity Intern",
    company: "SecureTech Innovations",
    date: "Summer 2024",
    description: "Assisted the security operations team with monitoring network traffic, analyzing potential threats, and responding to incidents. Gained hands-on experience with SIEM tools and vulnerability scanning.",
  },
  {
    title: "Software Developer Intern",
    company: "Creative Code Labs",
    date: "Summer 2023",
    description: "Contributed to the development of a client-facing web application using React and Node.js. Collaborated with a team of developers to implement new features and resolve bugs.",
  },
  {
    title: "IT Support Assistant",
    company: "University of Technology",
    date: "2022 - 2023",
    description: "Provided technical support to students and faculty, resolving hardware and software issues. Managed user accounts and maintained campus computer labs.",
  },
];


export const experienceTimelineForAI = experiences
  .map(exp => `${exp.date}: ${exp.title} at ${exp.company}. ${exp.description}`)
  .join('\n');
