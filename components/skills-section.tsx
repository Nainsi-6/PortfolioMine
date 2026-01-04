"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Code,
  Database,
  Cpu,
  Wrench,
  Brain,
  Globe,
  Palette,
  Server,
  GitBranch,
  Terminal,
  FileCode,
  Layers,
  Zap,
} from "lucide-react"

export function SkillsSection() {
const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    skills: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "FastAPI", "REST APIs"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    title: "Languages",
    icon: Terminal,
    skills: ["Python", "JavaScript", "C++"],
  },
  {
    title: "ML / Data",
    icon: Brain,
    skills: ["NumPy", "Pandas", "Scikit-learn", "NLP", "LLMs", "LangChain", "Seaborn", "Matplotlib", "Tensorflow", "Keras"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["GitHub", "Git", "AWS", "Vercel", "Render", "VS Code"],
  },
]


  const certifications = [
  {
    name: "Oracle Cloud Infrastructure (OCI) 2025 Certified Generative AI Professional – Oracle University",
    link: "https://drive.google.com/file/d/1TvBrPp69pg8urOMJH4J_yfNf7nFc__kO/view?usp=sharing",
  },
  {
    name: "Oracle Cloud Infrastructure (OCI) 2025 Certified Data Science Professional – Oracle University",
    link: "https://drive.google.com/file/d/1BPTmK1ij0elWqRRXk7P70Q7SIzTbFCpV/view?usp=sharing",
  },
  {
    name: "Acquiring Data (AI Fundamentals) – Accenture / FutureSkills",
    link: "https://drive.google.com/file/d/1_9qKmawh6XC1fiojeaMddCRdNeYisRt1/view?usp=sharing",
  },
  {
    name: "Foundation of MERN Stack – SimpliLearn",
    link: "https://drive.google.com/file/d/1Q2qOW0HLDZ1TYPc3b63sJD6NdKF8EmIh/view?usp=sharing",
  },
  {
    name: "Bits and Bytes of Networking – Coursera",
    link: "https://drive.google.com/file/d/1x6js3i9zYf-yOX7h1YF2nlP0rtdAjmVM/view?usp=sharing",
  },
];

  return (
    <section id="skills" className="py-16 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 gradient-text">Skills & Expertise</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto text-pretty">
            Technical skills and tools I use to build innovative solutions
          </p>
        </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
  {skillCategories.map((category) => {
    const Icon = category.icon
    return (
      <div
        key={category.title}
        className="p-6 rounded-xl border border-white/10 bg-background/40"
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <Icon className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold tracking-wide">
            {category.title}
          </h3>
        </div>

        {/* Skills */}
        <div className="grid grid-cols-3 gap-3 text-sm text-muted-foreground">
          {category.skills.map((skill) => (
            <span key={skill} className="opacity-90">
              {skill}
            </span>
          ))}
        </div>
      </div>
    )
  })}
</div>



        {/* Certifications */}
        <div className="text-center mt-12">
  <h3 className="text-xl font-semibold mb-6">Certifications</h3>
  <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
    {certifications.map((cert, index) => (
      <a
        key={cert.name}
        href={cert.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Badge
          variant="outline"
          className="px-3 py-1.5 text-xs animate-fadeInUp cursor-pointer hover:bg-accent"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {cert.name}
        </Badge>
      </a>
    ))}
  </div>
</div>
      </div>
    </section>
  )
}
