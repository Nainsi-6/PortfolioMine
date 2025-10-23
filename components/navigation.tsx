"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Download, Home, User, Code, Briefcase, Mail, Award } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "#home", label: "Home", icon: <Home className="w-4 h-4" /> },
    { href: "#about", label: "About", icon: <User className="w-4 h-4" /> },
    { href: "#skills", label: "Skills", icon: <Award className="w-4 h-4" /> },
    { href: "#projects", label: "Projects", icon: <Code className="w-4 h-4" /> },
    { href: "#experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
    { href: "#contact", label: "Contact", icon: <Mail className="w-4 h-4" /> },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-lg sm:text-xl font-bold gradient-text">Nainsi Gupta</div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-slate-300 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-cyan-400 hover:bg-clip-text transition-all duration-300 text-sm lg:text-base font-medium"
              >
                {item.label}
              </a>
            ))}
            <a
  href="https://drive.google.com/file/d/1Ruyi7fVyOaQXdWIo6ZC-ehXTrgSt_sEY/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  className="ml-4 inline-flex items-center px-4 py-2 text-white text-sm font-medium rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-colors"
>
  <Download className="w-4 h-4 mr-2" />
  Resume
</a>

          </div>

          {/* Mobile Navigation Button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-card border border-border rounded-lg mt-2 p-4 animate-fadeInUp">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center space-x-3 py-3 text-foreground hover:text-primary transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
            <Button size="sm" className="mt-4 w-full">
                <a
    href="https://drive.google.com/file/d/1Ruyi7fVyOaQXdWIo6ZC-ehXTrgSt_sEY/view?usp=sharing" // 🔗 Replace with your resume link
    target="_blank"
    rel="noopener noreferrer"
  ></a>
              <Download className="w-4 h-4 mr-2" />
              Resume
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
