export interface Project {
  id: number;
  title: string;
  tag: string;
  year: string;
  desc: string;
  color: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Orbital Dashboard",
    tag: "Product Design",
    year: "2024",
    desc: "A real-time analytics interface for satellite telemetry data. Built with WebGL and custom shader pipelines.",
    color: "#c8ff00",
  },
  {
    id: 2,
    title: "Resonance",
    tag: "Web App",
    year: "2023",
    desc: "Audio-reactive visual synthesizer. Users compose generative art through sound input.",
    color: "#ff6b35",
  },
  {
    id: 3,
    title: "Meridian OS",
    tag: "UI System",
    year: "2023",
    desc: "A design system and component library for embedded Linux interfaces on industrial hardware.",
    color: "#a78bfa",
  },
  {
    id: 4,
    title: "Stratum",
    tag: "3D / WebGL",
    year: "2022",
    desc: "Geological data visualization tool for mining engineers. Interactive cross-sections and drill path planning.",
    color: "#38bdf8",
  },
];

