"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Award, Code, Trophy } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
     {
      title: "Software Development Engineer Intern",
      company: "Bluestock Fintech",
      location: "Remote",
      duration: "Jan 2025 - Feb 2025",
      type: "Internship",
      description:
        "Developed a full-stack admin dashboard to manage 500+ upcoming IPOs, reducing manual data entry errors by 40%.",
      achievements: [
        "Built React.js and Node.js application serving 1,000+ users",
        "Collaborated on production-level IPO web application and REST API",
        "Utilized GitHub for version control and enforced code review compliance",
        "Maintained industry-standard quality throughout development process",
      ],
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "GitHub"],
    },
     {
  title: "Data & Systems Engineering Intern",
  company: "Indian Space Lab",
  location: "Remote",
  duration: "Dec 2024 - Jan 2025",
  type: "Internship",
  description:
    "Worked on automated quality control systems for satellite data pipelines to improve reliability of downstream analytics.",
  achievements: [
    "Developed a framework to detect 1,000+ anomalies per month across 10GB+ satellite data streams",
    "Improved anomaly detection accuracy by 25% using rule-based and statistical validation",
    "Ensured higher data integrity for mission-critical and research applications",
  ],
  tech: ["Python", "Data Validation", "Anomaly Detection", "Satellite Data", "Analytics"],
},

    {
      title: "Frontend Developer Intern",
      company: "Unified Mentor",
      location: "Remote",
      duration: "Dec 2024 - Jan 2025",
      type: "Internship",
      description:
        "This internship provided me with an amazing opportunity to learn, grow, and apply my skills in real-world projects.",
      achievements: [
        "Designed and developed a fully responsive blog website with engaging UI/UX features",
        "Built personal portfolio website with responsive design and smooth animations",
        "Strengthened technical skills in web development and improved problem-solving abilities",
        "Enhanced time management and collaboration skills through project-based work",
      ],
      tech: ["React.js", "CSS3", "JavaScript", "Responsive Design"],
    },
   
   
  ]

  const achievements = [
    {
      title: "Providence Leap Ideathon",
      description:
        "Cleared the first round and was recognized as a 'Next-Gen Thinker' for proposing a web app solution with SaaS/voice-enabled healthcare access.",
      icon: <Trophy className="w-5 h-5" />,
      date: "2024",
    },
    {
      title: "Algorithmic Solutions",
      description:
        "Developed 700+ problems on GeeksforGeeks and LeetCode, specializing in Data Structures and Algorithms (DSA) using C++ and Python.",
      icon: <Code className="w-5 h-5" />,
      date: "Ongoing",
    },
    {
  title: "HP Power Lab 2.0 – Prototype Round (Ongoing)",
  description:
     "Cleared Round 2 of HP Power Lab 2.0 and currently working on an AI + IoT–based oil traceability prototype focused on data standardization and EPR compliance.",
  icon: <Award className="w-5 h-5" />,
  date: "Nov 2025 – Present",
},
  ]

  return (
    <section id="experience" className="py-20 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Experience & Achievements</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            My professional journey and key accomplishments in software development
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <Card
              key={exp.title}
              className="border-border bg-card animate-slideInLeft"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl mb-2">{exp.title}</CardTitle>
                    <div className="flex items-center space-x-4 text-muted-foreground">
                      <span className="font-medium text-primary">{exp.company}</span>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-2">
                    <Badge variant="secondary" className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {exp.duration}
                    </Badge>
                    <Badge variant="outline">{exp.type}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>

                <div className="space-y-2 mb-4">
                  {exp.achievements.map((achievement, i) => (
                    <div key={i} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-muted-foreground text-pretty">{achievement}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievements Grid */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Key Achievements</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={achievement.title}
                className="border-border bg-card text-center animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full text-primary">{achievement.icon}</div>
                  </div>
                  <h4 className="font-semibold mb-2">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3 text-pretty">{achievement.description}</p>
                  <Badge variant="secondary" className="text-xs">
                    {achievement.date}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
