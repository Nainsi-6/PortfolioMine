"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center gradient-bg relative overflow-hidden">
      {/* Background Animation Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-6">
          <Avatar className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 mx-auto mb-4 ring-4 ring-primary/20 animate-float glow-effect">
            <AvatarImage
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OUSdvuKFfpLGY1TAiMOlx6DAYBLBuc.png"
              // src = ".nainsi-profile.jpg" 
              alt="Nainsi Gupta"
            />
            <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">NG</AvatarFallback>
          </Avatar>
        </div>

        {/* Main Content */}
        <div className="animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 text-balance">
            Hi, I'm <span className="gradient-text typewriter">Nainsi Gupta</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-6 text-balance">
            Full-Stack Developer | Data Scientist | Problem Solver
          </p>

          <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Full-Stack SDE proficient in the MERN stack, certified in Generative AI, and experienced in developing scalable solutions that merge web technology with Data Science and NLP.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
  asChild
  size="lg"
  className="text-base px-6 py-3"
>
  <a href="#projects">
    View My Work
    <ArrowDown className="w-4 h-4 ml-2" />
  </a>
</Button>
            <Button variant="outline" size="lg" className="text-base px-6 py-3 bg-transparent">
              <Mail className="w-4 h-4 mr-2" />
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <Button variant="ghost" size="sm" asChild>
              <a href="https://github.com/Nainsi-6" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="https://www.linkedin.com/in/nainsi-gupta-2015a0250/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href="mailto:nainsigupta438@gmail.com">
                <Mail className="w-5 h-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  )
}
