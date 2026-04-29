"use client";

import { useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Bot, LayoutDashboard, GitMerge } from "lucide-react";

const PROJECTS = [
  {
    title: "Autonomous AI Agents & Multi-Agent Systems",
    subtitle: "Vibe Agent · OpenManus",
    icon: Bot,
    color: "violet",
    description:
      "Engineered multi-agent architectural loops emphasizing perception, reasoning, and action. Integrated robust error handling and advanced function calling for high-reliability autonomous workflows.",
    highlights: [
      "Multi-agent perception → reasoning → action loops",
      "Advanced function calling & deep debugging",
      "Seamless autonomous workflows for complex tasks",
    ],
    tags: ["LangChain", "GPT-4", "Python", "Multi-Agent", "FastAPI"],
    github: "https://github.com/uditv120",
    demo: "#",
    featured: true,
  },
  {
    title: "Enterprise LLM Dashboard",
    subtitle: "Production-Scale Platform",
    icon: LayoutDashboard,
    color: "cyan",
    description:
      "Designed and developed a comprehensive, scalable dashboard wrapping LLM capabilities for enterprise end-users. Optimized for accessibility and performance supporting 100+ concurrent users.",
    highlights: [
      "100+ concurrent users supported",
      "Generative AI models integrated",
      "Modern UI framework, optimized UX",
    ],
    tags: ["OpenAI API", "Streamlit", "FastAPI", "Python", "Cloud"],
    github: "https://github.com/uditv120",
    demo: "#",
    featured: false,
  },
  {
    title: "Reproducible ML Workflows",
    subtitle: "EchoScribe · AI Nexus",
    icon: GitMerge,
    color: "pink",
    description:
      "Developed robust ML pipelines optimized for cloud (AWS/GCP) and enterprise edge deployments. Integrated advanced LLM tooling and custom reasoning loops to reduce token latency.",
    highlights: [
      "AWS/GCP cloud deployments",
      "LLM tooling with custom reasoning loops",
      "Reduced token latency, improved reliability",
    ],
    tags: ["AWS", "GCP", "MLOps", "Python", "LLM", "Docker"],
    github: "https://github.com/uditv120",
    demo: "#",
    featured: false,
  },
];

const colorConfig: Record<string, {
  glow: string;
  badge: string;
  border: string;
  hoverBorder: string;
  dot: string;
  tag: string;
}> = {
  violet: {
    glow: "shadow-[0_0_40px_rgba(124,58,237,0.3)]",
    badge: "bg-violet/20 text-violet-light border-violet/30",
    border: "border-violet/20",
    hoverBorder: "hover:border-violet/50",
    dot: "bg-violet-light",
    tag: "bg-violet/10 text-violet-light border-violet/20",
  },
  cyan: {
    glow: "shadow-[0_0_40px_rgba(6,182,212,0.3)]",
    badge: "bg-cyan/20 text-cyan border-cyan/30",
    border: "border-cyan/20",
    hoverBorder: "hover:border-cyan/50",
    dot: "bg-cyan",
    tag: "bg-cyan/10 text-cyan border-cyan/20",
  },
  pink: {
    glow: "shadow-[0_0_40px_rgba(236,72,153,0.3)]",
    badge: "bg-pink-500/20 text-pink-400 border-pink-500/30",
    border: "border-pink-500/20",
    hoverBorder: "hover:border-pink-500/50",
    dot: "bg-pink-400",
    tag: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  },
};

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div className="absolute left-1/4 bottom-1/4 w-96 h-96 bg-cyan/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-cyan uppercase tracking-[0.2em] mb-3 block">
            Portfolio
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-white">
            Featured{" "}
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            AI systems and ML pipelines built for real-world production environments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((proj, i) => (
            <TiltCard key={proj.title} project={proj} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TiltCard({ project, delay }: { project: typeof PROJECTS[0]; delay: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-12deg", "12deg"]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => { x.set(0); y.set(0); };

  const Icon = project.icon;
  const c = colorConfig[project.color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className="relative [perspective:1200px] h-full"
    >
      {project.featured && (
        <div className="absolute -top-3 left-6 z-10">
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${c.badge}`}>
            ⭐ Featured
          </span>
        </div>
      )}

      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`glass rounded-2xl p-6 border ${c.border} ${c.hoverBorder} transition-all duration-300 h-full flex flex-col`}
      >
        {/* Icon + title */}
        <div style={{ transform: "translateZ(25px)" }} className="mb-5">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${c.badge}`}>
            <Icon size={22} />
          </div>
          <h3 className="font-heading font-bold text-lg text-white leading-snug mb-1">
            {project.title}
          </h3>
          <p className="text-xs text-white/40 font-medium">{project.subtitle}</p>
        </div>

        {/* Description */}
        <p className="text-sm text-white/60 leading-relaxed mb-5">{project.description}</p>

        {/* Highlights */}
        <ul className="space-y-2 mb-6 flex-1">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-xs text-white/55">
              <span className={`w-1.5 h-1.5 rounded-full ${c.dot} mt-1 shrink-0`} />
              {h}
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((t) => (
            <span key={t} className={`px-2.5 py-1 rounded-full text-xs border ${c.tag}`}>
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div style={{ transform: "translateZ(35px)" }} className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold glass text-white/70 hover:text-white hover:bg-white/5 transition-all"
          >
            <GithubSVG />
            Code
          </a>
          <a
            href={project.demo}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}
          >
            <ExternalLink size={15} />
            Demo
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GithubSVG() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
