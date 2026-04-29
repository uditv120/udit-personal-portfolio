"use client";

import { motion } from "framer-motion";

const SKILL_CATEGORIES = [
  {
    title: "Generative AI & NLP",
    color: "violet",
    skills: [
      { name: "LLMs & GPT APIs", level: 90 },
      { name: "LangChain", level: 85 },
      { name: "Prompt Engineering", level: 92 },
      { name: "Hugging Face", level: 80 },
      { name: "Stable Diffusion", level: 72 },
    ],
  },
  {
    title: "Machine Learning",
    color: "cyan",
    skills: [
      { name: "Scikit-Learn", level: 88 },
      { name: "XGBoost / CatBoost", level: 82 },
      { name: "Time Series Forecasting", level: 78 },
      { name: "Model Evaluation & Tuning", level: 85 },
      { name: "Feature Engineering", level: 87 },
    ],
  },
  {
    title: "Programming & MLOps",
    color: "pink",
    skills: [
      { name: "Python (Pandas, NumPy)", level: 95 },
      { name: "SQL", level: 82 },
      { name: "FastAPI / Flask", level: 80 },
      { name: "Streamlit", level: 85 },
      { name: "MLOps Pipelines", level: 78 },
    ],
  },
  {
    title: "Cloud & Deployment",
    color: "emerald",
    skills: [
      { name: "AWS", level: 75 },
      { name: "Google Cloud (GCP)", level: 72 },
      { name: "Azure (Certified)", level: 85 },
      { name: "Docker / CI-CD", level: 70 },
      { name: "Production Deployment", level: 80 },
    ],
  },
];

const TECH_TAGS = [
  "Python", "TypeScript", "SQL", "FastAPI", "Flask", "Streamlit",
  "LangChain", "OpenAI API", "Hugging Face", "Stable Diffusion",
  "AWS", "GCP", "Azure", "Docker", "Scikit-Learn", "XGBoost",
  "Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Tableau",
  "MLOps", "CI/CD", "n8n", "Make", "GitHub Actions", "Replit",
];

const colorMap: Record<string, string> = {
  violet: "from-violet to-violet-light",
  cyan: "from-cyan to-cyan-light",
  pink: "from-pink-500 to-pink-400",
  emerald: "from-emerald to-emerald-400",
};

const bgMap: Record<string, string> = {
  violet: "border-violet/30 bg-violet/5",
  cyan: "border-cyan/30 bg-cyan/5",
  pink: "border-pink-500/30 bg-pink-500/5",
  emerald: "border-emerald/30 bg-emerald/5",
};

const textMap: Record<string, string> = {
  violet: "text-violet-light",
  cyan: "text-cyan",
  pink: "text-pink-400",
  emerald: "text-emerald",
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan/8 blur-[120px] rounded-full pointer-events-none" />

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
            Technical Arsenal
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-white">
            Skills &{" "}
            <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        {/* Skill categories grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className={`glass rounded-2xl p-6 border ${bgMap[cat.color]}`}
            >
              <h3 className={`font-heading font-bold text-lg mb-5 ${textMap[cat.color]}`}>
                {cat.title}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-white/80 font-medium">{skill.name}</span>
                      <span className={`text-xs font-bold ${textMap[cat.color]}`}>{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: si * 0.1 + ci * 0.05, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${colorMap[cat.color]}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-white/40 uppercase tracking-widest mb-6">Also proficient in</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {TECH_TAGS.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1.5 rounded-full text-xs font-semibold glass border border-white/8 text-white/60 hover:text-white hover:border-violet/40 cursor-default transition-all"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
