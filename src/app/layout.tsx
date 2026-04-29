import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Udit Verma | AI & Data Science Engineer",
  description:
    "Portfolio of Udit Verma — AI/ML Engineer, Data Scientist, and Automation Specialist. IIT Madras alumnus with expertise in LLMs, MLOps, and scalable AI systems.",
  keywords: [
    "Udit Verma",
    "AI Engineer",
    "Machine Learning",
    "Data Science",
    "LLM",
    "MLOps",
    "Python",
    "IIT Madras",
    "Generative AI",
  ],
  authors: [{ name: "Udit Verma" }],
  openGraph: {
    title: "Udit Verma | AI & Data Science Engineer",
    description:
      "AI/ML Engineer specializing in LLMs, autonomous agents, and scalable ML systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="noise bg-bg text-fg antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
