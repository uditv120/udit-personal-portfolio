"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Mail, Download } from "lucide-react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const ROLES = ["AI & ML Engineer", "Data Scientist", "MLOps Specialist", "Automation Architect"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      <HeroCanvas />

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(124,58,237,0.18),transparent)]" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_50%_40%_at_50%_110%,rgba(6,182,212,0.12),transparent)]" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center text-center pt-24 pb-20">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-8 border border-emerald-500/30"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-sm font-medium text-emerald-400">Open to Work — Available Immediately</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-4"
        >
          Udit{" "}
          <span className="text-gradient">Verma</span>
        </motion.h1>

        {/* Role Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <RoleCycler roles={ROLES} />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed"
        >
          IIT Madras alumnus building{" "}
          <span className="text-violet-light font-medium">autonomous AI agents</span>,{" "}
          <span className="text-cyan font-medium">production ML systems</span>, and{" "}
          <span className="text-white/80 font-medium">data-driven solutions</span> that actually ship.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap gap-4 items-center justify-center mb-12"
        >
          <a
            href="#projects"
            className="group relative px-8 py-4 rounded-xl font-bold text-white text-base overflow-hidden shadow-lg transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
          <a
            href="mailto:uditv120@gmail.com"
            className="px-8 py-4 rounded-xl font-bold text-white/90 text-base glass border border-white/10 hover:border-violet/50 hover:bg-white/5 transition-all hover:scale-105 flex items-center gap-2"
          >
            <Download size={18} />
            Hire Me
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-6"
        >
          {[
            { svg: <GithubIcon />, href: "https://github.com/uditv120", label: "GitHub" },
            { svg: <LinkedinIcon />, href: "https://linkedin.com/in/uditverma23", label: "LinkedIn" },
            { svg: <Mail size={20} />, href: "mailto:uditv120@gmail.com", label: "Email" },
          ].map(({ svg, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white/50 hover:text-violet-light hover:border-violet/40 transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]"
            >
              {svg}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-bg to-transparent z-[2] pointer-events-none" />
    </section>
  );
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function RoleCycler({ roles }: { roles: string[] }) {
  return (
    <div className="flex items-center justify-center gap-3 flex-wrap">
      {roles.map((role, i) => (
        <motion.span
          key={role}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
          className={`text-sm md:text-base font-semibold px-3 py-1 rounded-full border ${
            i % 2 === 0
              ? "text-violet-light border-violet/30 bg-violet/10"
              : "text-cyan border-cyan/30 bg-cyan/10"
          }`}
        >
          {role}
        </motion.span>
      ))}
    </div>
  );
}
