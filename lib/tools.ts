export type Tool = {
  id: string;
  name: string;
  /** Where I used it: a job (j1 Sstudize, j2 Samsung, j3 Metis) or a project. */
  used: string[];
  main?: boolean;
  /** Shown when nothing on the page uses it. */
  note?: string;
};

export const TOOLS: Tool[] = [
  {
    id: "typescript",
    name: "TypeScript",
    used: ["j4", "drop", "orbit", "flick"],
    main: true,
  },
  {
    id: "nodedotjs",
    name: "Node.js",
    used: ["j1", "think"],
    main: true,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    used: ["j1", "j4", "drop"],
    main: true,
  },
  {
    id: "react",
    name: "React",
    used: ["j1", "j4", "orbit", "think"],
    main: true,
  },
  {
    id: "redis",
    name: "Redis",
    used: ["think"],
  },
  {
    id: "nextdotjs",
    name: "Next.js",
    used: ["j1", "drop"],
    main: true,
  },
  {
    id: "python",
    name: "Python",
    used: ["j2", "j3", "j4", "bank", "packet"],
    main: true,
  },
  {
    id: "supabase",
    name: "Supabase",
    used: ["j1", "flick"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    used: ["think", "packet"],
  },
  {
    id: "express",
    name: "Express",
    used: ["j1", "think"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    used: ["think"],
  },
  {
    id: "cloudflareworkers",
    name: "Cloudflare Workers",
    used: ["drop", "orbit"],
  },
  {
    id: "docker",
    name: "Docker",
    used: ["j4", "packet"],
  },
  {
    id: "c",
    name: "C",
    used: ["campus"],
  },
  {
    id: "ollama",
    name: "Ollama",
    used: ["bank"],
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    used: ["think"],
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
