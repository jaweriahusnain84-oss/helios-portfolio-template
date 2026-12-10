export type Service = {
  number: string;
  title: string;
  description: string;
  icon: string;
};

export type CaseStudy = {
  id: string;
  name: string;
  category: string;
  year: string;
  hero: string;
  tags: string[];
  challenge: string;
  solution: string;
  link: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  company: string;
  avatar: string;
};

export const SERVICES: Service[] = [
  {
    number: "01",
    title: "Brand Identity",
    description: "Logos, systems & visual language that scale across every surface.",
    icon: "◆",
  },
  {
    number: "02",
    title: "Web Design",
    description: "Editorial, interaction-rich sites engineered for conversion.",
    icon: "▲",
  },
  {
    number: "03",
    title: "Development",
    description: "Production-grade React, Three.js & motion-first front ends.",
    icon: "◉",
  },
  {
    number: "04",
    title: "Creative Direction",
    description: "Strategy, art direction & launch campaigns end-to-end.",
    icon: "✦",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "atlas",
    name: "Atlas Mobility",
    category: "Brand / Web",
    year: "2025",
    hero: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
    tags: ["Identity", "Site Design", "Motion"],
    challenge:
      "A legacy mobility company needed to feel like a modern software-first platform without losing the trust of its enterprise customers.",
    solution:
      "We rebuilt the brand around a kinetic wordmark, paired it with a custom motion system, and shipped a marketing site that lifted demo requests by 142% in the first quarter.",
    link: "https://example.com",
  },
  {
    id: "nova",
    name: "Nova Studios",
    category: "Product / 3D",
    year: "2024",
    hero: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1600&q=80",
    tags: ["WebGL", "Product", "Brand"],
    challenge:
      "Showcase a new generative AI product in a way that felt physical, tactile and unmistakably premium.",
    solution:
      "A scroll-driven Three.js walkthrough, a typographic system based on a single variable font, and a configurator that became the centerpiece of their launch.",
    link: "https://example.com",
  },
  {
    id: "halo",
    name: "Halo Finance",
    category: "Fintech / Web",
    year: "2024",
    hero: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1600&q=80",
    tags: ["Design System", "Web App", "Motion"],
    challenge:
      "Translate a dense data product into a marketing experience a non-technical investor could fall in love with.",
    solution:
      "We built an interactive dashboard preview, a motion-narrated story of the product, and a component library the in-house team still ships from today.",
    link: "https://example.com",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "They turned our vision into a category-defining brand. Awwwards material from day one.",
    name: "Maya Chen",
    company: "CEO, Northwind",
    avatar: "https://i.pravatar.cc/120?img=47",
  },
  {
    quote: "Pixel-perfect, performance-obsessed, and a joy to collaborate with. The bar is now permanently higher.",
    name: "Daniel Okafor",
    company: "Head of Design, Loom Labs",
    avatar: "https://i.pravatar.cc/120?img=12",
  },
  {
    quote: "Every detail considered. We doubled qualified leads in six weeks after launch.",
    name: "Priya Raman",
    company: "Founder, Vector",
    avatar: "https://i.pravatar.cc/120?img=32",
  },
];

export const STATS = [
  { value: 9, suffix: "+", label: "Years of craft" },
  { value: 120, suffix: "", label: "Projects shipped" },
  { value: 48, suffix: "", label: "Happy clients" },
];

export const SKILLS = [
  {
    title: "Design",
    body: "Editorial layouts, type systems, and brand work obsessed over down to the kerning.",
    tags: ["Figma", "Typography", "Identity", "Art Direction"],
    shape: "torus" as const,
  },
  {
    title: "Development",
    body: "React, Vite, Three.js, GSAP. Built for speed, accessibility and craft.",
    tags: ["React", "TypeScript", "Three.js", "GSAP"],
    shape: "icosa" as const,
  },
  {
    title: "Strategy",
    body: "From positioning to launch — sharp narratives that move metrics, not just hearts.",
    tags: ["Positioning", "Naming", "Launch", "Content"],
    shape: "octa" as const,
  },
];
