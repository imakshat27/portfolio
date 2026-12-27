export type Tool = {
  id: string;
  name: string;
  /** Where I used it: a job (j1 Sstudize, j2 Samsung, j3 Metis, j4 DigiTruce) or a project. */
  used: string[];
  /** Shown when nothing on the page uses it. */
  note?: string;
};

export const TOOLS: Tool[] = [
  {
    id: "typescript",
    name: "TypeScript",
    used: ["j4", "klynt", "drop", "orbit", "flick"],
  },
  {
    id: "nodedotjs",
    name: "Node.js",
    used: ["j1"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    used: ["j1", "j4", "helpdesk", "klynt", "drop"],
  },
  {
    id: "react",
    name: "React",
    used: ["j1", "j4", "helpdesk", "orbit"],
  },
  {
    id: "redis",
    name: "Redis",
    used: ["klynt"],
  },
  {
    id: "nextdotjs",
    name: "Next.js",
    used: ["j1", "klynt", "drop"],
  },
  {
    id: "python",
    name: "Python",
    used: ["j2", "j3", "j4", "helpdesk", "klynt", "packet", "bank"],
  },
  {
    id: "supabase",
    name: "Supabase",
    used: ["j1", "flick"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    used: ["packet"],
  },
  {
    id: "express",
    name: "Express",
    used: ["j1"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    used: [],
    note: "It stores the notes in ThinkBoard, a small app I made.",
  },
  {
    id: "cloudflareworkers",
    name: "Cloudflare Workers",
    used: ["drop", "orbit"],
  },
  {
    id: "docker",
    name: "Docker",
    used: ["j4", "klynt", "packet"],
  },
  {
    id: "c",
    name: "C",
    used: [],
    note: "I used it to find the shortest delivery route across campus.",
  },
  {
    id: "ollama",
    name: "Ollama",
    used: ["bank"],
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    used: ["helpdesk", "drop"],
  },
  {
    id: "git",
    name: "Git",
    used: [],
    note: "It keeps track of everything on this page.",
  },
  {
    id: "cplusplus",
    name: "C++",
    used: [],
    note: "I’m comfortable with it, but nothing here uses it.",
  },
  {
    id: "openjdk",
    name: "Java",
    used: [],
    note: "I’m comfortable with it, but nothing here uses it.",
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    used: [],
    note: "I know my way around it, and I’m still learning.",
  },
  {
    id: "amazonwebservices",
    name: "AWS",
    used: [],
    note: "I know my way around it, and I’m still learning.",
  },
];
