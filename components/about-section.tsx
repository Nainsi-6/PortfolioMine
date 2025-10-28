"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 gradient-text">About Me</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto text-pretty">
            Get to know more about my journey, education, and passion for technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-center">
          <div className="animate-slideInLeft">
            <h3 className="text-xl font-semibold mb-4">Hello! I'm Nainsi</h3>
            <div className="space-y-3 text-muted-foreground text-sm sm:text-base">
              <p className="text-pretty">
                Full Stack Developer specializing in MERN stack and Machine Learning. I build scalable web applications
                that solve real-world problems and serve 1000+ users.
              </p>
              <p className="text-pretty">
                Passionate about turning innovative ideas into impactful digital experiences with modern technologies.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="text-center p-3 bg-card rounded-lg border">
                <div className="text-xl font-bold text-primary">500+</div>
                <div className="text-xs text-muted-foreground">DSA Problems Solved</div>
              </div>
              <div className="text-center p-3 bg-card rounded-lg border">
                <div className="text-xl font-bold text-primary">8.47</div>
                <div className="text-xs text-muted-foreground">CGPA</div>
              </div>
            </div>
          </div>

          {/* Education & Info Cards */}
          <div className="space-y-4 animate-slideInRight">
            <Card className="border-border bg-card gradient-card">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">Education</h4>
                    <p className="text-sm text-muted-foreground mb-1">B.Tech in Computer Science and Engineering</p>
                    <p className="text-sm text-muted-foreground mb-2">Vellore Institute of Technology, Bhopal</p>
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        2022 - 2026
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        CGPA: 8.47/10
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

           <Card className="border-border bg-card gradient-card">
    <CardContent className="p-4 sm:p-6">
        <h4 className="font-semibold mb-3">Specializations</h4>
        <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">
                MERN Stack Development
            </Badge>
            <Badge variant="secondary" className="text-xs">
                AI/Machine Learning
            </Badge>
            <Badge variant="secondary" className="text-xs">
                Generative AI/Deep Learning
            </Badge>
            <Badge variant="secondary" className="text-xs">
                Full-Stack Web (Next.js/React.js)
            </Badge>
            <Badge variant="secondary" className="text-xs">
                Data Science/Analytics
            </Badge>
            <Badge variant="secondary" className="text-xs">
                API Development (REST/Node.js)
            </Badge>
        </div>
    </CardContent>
</Card>
          </div>
        </div>
      </div>
    </section>
  )
}
