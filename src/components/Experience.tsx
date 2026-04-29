"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, TrendingUp } from "lucide-react";

const EXPERIENCES = [
  {
    role: "Associate Consultant",
    company: "Qualitech Management Services",
    period: "2025 – Present",
    type: "Full-Time",
    color: "violet",
    bullets: [
      "Engineered and maintained robust data pipelines, collecting, cleaning, and integrating large datasets to generate actionable insights for client projects.",
      "Delivered data-driven strategic recommendations by performing rigorous analytical investigations, contributing to a 15% improvement in efficiency for clients.",
      "Spearheaded project management by developing structured plans and monitoring progress, consistently ensuring 95% on-time delivery of key deliverables.",
      "Boosted client adoption of analytical tools by designing and leading training sessions and workshops for 50+ clients/employees.",
    ],
    metrics: ["15% efficiency boost", "95% on-time delivery", "50+ trained"],
  },
  {
    role: "Research Intern",
    company: "Replit",
    period: "June 2025 – August 2025",
    type: "Internship",
    color: "cyan",
    bullets: [
      "Optimized AI model training pipelines, resulting in a 20% improvement in training efficiency and model accuracy.",
      "Managed large-scale data annotation and quality control processes for 1 million-row ML datasets, ensuring data integrity for production models.",
      "Automated end-to-end MLOps workflows, streamlining the process from data ingestion to seamless model deployment in a production environment.",
    ],
    metrics: ["20% training efficiency", "1M+ row datasets", "E2E MLOps automation"],
  },
];

const colorMap: Record<string, { badge: string; dot: string; border: string; metric: string }> = {
  violet: {
    badge: "bg-violet/15 text-violet-light border-violet/30",
    dot: "bg-violet",
    border: "border-violet/30",
    metric: "text-violet-light bg-violet/10 border-violet/20",
  },
  cyan: {
    badge: "bg-cyan/15 text-cyan border-cyan/30",
    dot: "bg-cyan",
    border: "border-cyan/30",
    metric: "text-cyan bg-cyan/10 border-cyan/20",
  },
};

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative overflow-hidden">
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-violet/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-violet-light uppercase tracking-[0.2em] mb-3 block">
            Work History
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-white">
            Professional{" "}
            <span className="text-gradient-violet">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet/60 via-cyan/40 to-transparent hidden md:block" />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, i) => {
              const c = colorMap[exp.color];
              return (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  className="md:pl-16 relative"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-4 top-6 w-4 h-4 rounded-full ${c.dot} hidden md:flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)]`}>
                    <div className="w-2 h-2 rounded-full bg-white/80" />
                  </div>

                  <div className={`glass rounded-2xl p-7 border ${c.border} hover:border-opacity-60 transition-all group`}>
                    {/* Top row */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                      <div>
                        <h3 className="font-heading font-bold text-xl text-white mb-1">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-white/50 text-sm">
                          <Building2 size={14} />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${c.badge}`}>
                          <Calendar size={11} />
                          {exp.period}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${c.badge} opacity-70`}>
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul className="space-y-2.5 mb-6">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-white/65 text-sm leading-relaxed">
                          <span className={`w-1.5 h-1.5 rounded-full ${c.dot} mt-1.5 shrink-0`} />
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Metrics chips */}
                    <div className="flex flex-wrap gap-2">
                      {exp.metrics.map((m) => (
                        <span
                          key={m}
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${c.metric}`}
                        >
                          <TrendingUp size={10} />
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
