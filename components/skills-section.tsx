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
      title: "Frontend Development",
      icon: <Code className="w-5 h-5" />,
      skills: [
        { name: "React.js", level: 90, icon: <Code className="w-4 h-4 text-blue-500" /> },
        { name: "JavaScript", level: 85, icon: <FileCode className="w-4 h-4 text-yellow-500" /> },
        { name: "HTML/CSS", level: 90, icon: <Globe className="w-4 h-4 text-orange-500" /> },
        { name: "Tailwind CSS", level: 85, icon: <Palette className="w-4 h-4 text-cyan-500" /> },
        { name: "Next.js", level: 80, icon: <Layers className="w-4 h-4 text-gray-300" /> },
      ],
    },
    {
      title: "Backend Development",
      icon: <Database className="w-5 h-5" />,
      skills: [
        { name: "Node.js", level: 80, icon: <Server className="w-4 h-4 text-green-500" /> },
        { name: "Express.js", level: 75, icon: <Zap className="w-4 h-4 text-gray-400" /> },
        { name: "MongoDB", level: 80, icon: <Database className="w-4 h-4 text-green-600" /> },
        { name: "MySQL", level: 75, icon: <Database className="w-4 h-4 text-blue-600" /> },
        { name: "REST APIs", level: 85, icon: <Globe className="w-4 h-4 text-purple-500" /> },
      ],
    },
    {
      title: "Programming Languages",
      icon: <Cpu className="w-5 h-5" />,
      skills: [
        { name: "Python", level: 85, icon: <Cpu className="w-4 h-4 text-blue-400" /> },
        { name: "C++", level: 80, icon: <Terminal className="w-4 h-4 text-blue-700" /> },
        { name: "JavaScript", level: 85, icon: <FileCode className="w-4 h-4 text-yellow-500" /> },
        { name: "SQL", level: 75, icon: <Database className="w-4 h-4 text-orange-600" /> },
      ],
    },
    {
      title: "Machine Learning & AI",
      icon: <Brain className="w-5 h-5" />,
      skills: [
        { name: "TensorFlow", level: 75, icon: <Brain className="w-4 h-4 text-orange-500" /> },
        { name: "OpenCV", level: 80, icon: <Brain className="w-4 h-4 text-green-500" /> },
        { name: "NumPy", level: 85, icon: <Brain className="w-4 h-4 text-blue-600" /> },
        { name: "Pandas", level: 80, icon: <Brain className="w-4 h-4 text-purple-600" /> },
        { name: "NLP", level: 70, icon: <Brain className="w-4 h-4 text-pink-500" /> },
      ],
    },
    {
      title: "Tools & Technologies",
      icon: <Wrench className="w-5 h-5" />,
      skills: [
        { name: "Git/GitHub", level: 85, icon: <GitBranch className="w-4 h-4 text-orange-600" /> },
        { name: "VS Code", level: 90, icon: <Code className="w-4 h-4 text-blue-500" /> },
        { name: "Figma", level: 70, icon: <Palette className="w-4 h-4 text-purple-500" /> },
        { name: "Supabase", level: 75, icon: <Database className="w-4 h-4 text-green-500" /> },
        { name: "Vercel", level: 80, icon: <Globe className="w-4 h-4 text-gray-300" /> },
      ],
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className="border-border bg-card animate-fadeInUp gradient-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center space-x-2 mb-4">
                  {category.icon}
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          {skill.icon}
                          <span className="text-sm font-medium">{skill.name}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-1.5" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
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
