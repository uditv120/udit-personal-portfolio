"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Briefcase, Sparkles } from "lucide-react";

const STATS = [
  { value: "7.8", label: "CGPA at IIT Madras", suffix: "" },
  { value: "1M+", label: "ML Dataset Rows Managed", suffix: "" },
  { value: "20%", label: "Training Efficiency Boost", suffix: "" },
  { value: "50+", label: "Clients/Employees Trained", suffix: "" },
];

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-violet/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-violet-light uppercase tracking-[0.2em] mb-3 block">
            About Me
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-white">
            Turning Data Into{" "}
            <span className="text-gradient">Real-World Impact</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-5 text-white/70 text-lg leading-relaxed">
              <p>
                I&apos;m a <span className="text-white font-semibold">Data Science & AI/ML engineer</span> passionate
                about building smart, scalable systems that solve real problems. From autonomous AI agents
                to production-grade MLOps pipelines — I bridge the gap between research and deployment.
              </p>
              <p>
                With a <span className="text-violet-light font-medium">BS in Data Science from IIT Madras</span> and
                hands-on experience as a Research Intern at <span className="text-white font-medium">Replit</span>{" "}
                and Associate Consultant at{" "}
                <span className="text-white font-medium">Qualitech Management Services</span>, I&apos;ve managed
                million-row datasets, optimized training pipelines, and led workshops for 50+ clients.
              </p>
              <p>
                I specialize in <span className="text-cyan font-medium">Generative AI, LLMs, and autonomous agents</span>{" "}
                — building systems that don&apos;t just process data, but reason, act, and adapt.
              </p>
            </div>

            {/* Info chips */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                { icon: GraduationCap, text: "IIT Madras — BS Data Science" },
                { icon: MapPin, text: "Kanpur · Remote OK" },
                { icon: Briefcase, text: "Open to Full-Time Roles" },
                { icon: Sparkles, text: "MS Azure AI Certified" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/8 text-sm text-white/70"
                >
                  <Icon size={14} className="text-violet-light shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-violet/30 transition-colors text-center group"
              >
                <div className="font-heading text-4xl font-extrabold text-gradient mb-2">
                  {stat.value}
                  <span className="text-violet-light">{stat.suffix}</span>
                </div>
                <div className="text-sm text-white/50 leading-tight">{stat.label}</div>
              </motion.div>
            ))}

            {/* Terminal card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="col-span-2 glass rounded-2xl p-5 border border-violet/20 font-mono text-sm"
            >
              <div className="flex items-center gap-1.5 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-400/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                <span className="w-3 h-3 rounded-full bg-green-400/80" />
                <span className="ml-2 text-xs text-white/30">~/udit/profile.py</span>
              </div>
              <div className="space-y-1.5 text-white/60">
                <div><span className="text-violet-light">class</span> <span className="text-cyan">UditVerma</span>:</div>
                <div className="pl-4"><span className="text-white/40">"""AI & ML Engineer, IIT Madras"""</span></div>
                <div className="pl-4"><span className="text-violet-light">focus</span> = [<span className="text-emerald-400">&quot;LLMs&quot;</span>, <span className="text-emerald-400">&quot;MLOps&quot;</span>, <span className="text-emerald-400">&quot;Agents&quot;</span>]</div>
                <div className="pl-4"><span className="text-violet-light">status</span> = <span className="text-emerald-400 animate-pulse">&quot;Open to Work ✓&quot;</span></div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
