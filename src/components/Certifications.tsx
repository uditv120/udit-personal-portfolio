"use client";

import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

const CERTS = [
  {
    title: "Azure AI Engineer Associate",
    issuer: "Microsoft Certified",
    badge: "AZ-102",
    color: "violet",
    desc: "Designing and implementing Microsoft Azure AI solutions",
  },
  {
    title: "Fabric Analytics Engineer Associate",
    issuer: "Microsoft Certified",
    badge: "DP-600",
    color: "cyan",
    desc: "Data analytics and engineering with Microsoft Fabric",
  },
  {
    title: "Generative AI with LLMs",
    issuer: "DeepLearning.AI",
    badge: "DL.AI",
    color: "violet",
    desc: "Fine-tuning, RLHF, and scaling LLMs in production",
  },
  {
    title: "Prompt Engineering for LLMs",
    issuer: "DeepLearning.AI",
    badge: "DL.AI",
    color: "pink",
    desc: "Advanced prompting techniques and chain-of-thought reasoning",
  },
  {
    title: "Python for Data Science & ML",
    issuer: "Udemy",
    badge: "Udemy",
    color: "emerald",
    desc: "Comprehensive data science and machine learning with Python",
  },
];

const colorMap: Record<string, { border: string; badge: string; glow: string }> = {
  violet: {
    border: "border-violet/25 hover:border-violet/50",
    badge: "bg-violet/20 text-violet-light",
    glow: "group-hover:shadow-[0_0_30px_rgba(124,58,237,0.2)]",
  },
  cyan: {
    border: "border-cyan/25 hover:border-cyan/50",
    badge: "bg-cyan/20 text-cyan",
    glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]",
  },
  pink: {
    border: "border-pink-500/25 hover:border-pink-500/50",
    badge: "bg-pink-500/20 text-pink-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]",
  },
  emerald: {
    border: "border-emerald/25 hover:border-emerald/50",
    badge: "bg-emerald/20 text-emerald",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]",
  },
};

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad relative overflow-hidden">
      <div className="absolute right-1/4 top-1/3 w-72 h-72 bg-pink-500/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-pink-400 uppercase tracking-[0.2em] mb-3 block">
            Credentials
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-white">
            Certifications &{" "}
            <span className="text-gradient">Achievements</span>
          </h2>
        </motion.div>

        {/* Education callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-6 border border-violet/30 mb-10 flex flex-col md:flex-row items-center gap-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-violet/20 border border-violet/30 flex items-center justify-center shrink-0">
            <span className="font-heading font-black text-xl text-gradient">IIT</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="text-xs text-violet-light font-semibold uppercase tracking-widest mb-1">Education</div>
            <h3 className="font-heading font-bold text-xl text-white">
              Indian Institute of Technology Madras
            </h3>
            <p className="text-white/60 text-sm mt-1">
              Bachelor of Science in Data Science and Applications · 2025 · CGPA: 7.8
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-violet/10 border border-violet/20 text-violet-light text-sm font-bold">
            <BadgeCheck size={16} />
            CGPA 7.8
          </div>
        </motion.div>

        {/* Certs grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTS.map((cert, i) => {
            const c = colorMap[cert.color];
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className={`group glass rounded-xl p-5 border ${c.border} ${c.glow} transition-all duration-300`}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${c.badge}`}>
                    {cert.badge}
                  </span>
                  <BadgeCheck size={18} className={c.badge.split(" ").find((s) => s.startsWith("text-")) ?? "text-white/40"} />
                </div>
                <h4 className="font-heading font-bold text-white text-sm mb-1 leading-snug">
                  {cert.title}
                </h4>
                <p className="text-xs text-white/40 mb-2 font-medium">{cert.issuer}</p>
                <p className="text-xs text-white/50 leading-relaxed">{cert.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
