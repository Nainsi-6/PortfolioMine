"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Calendar, Database, Brain, Users, MapPin, BarChart3, ShoppingCart, Network, Leaf, Car } from "lucide-react"
// import { Database, MapPin, Users, Brain, BarChart3, ShoppingCart, Network, Leaf } from "lucide-react";


export function ProjectsSection() {
  const projects = [
    {
      title: "CollabCampus - Campus Connect",
      description:
        "Engineered a full-stack social networking platform connecting students, alumni, and faculty with features like connection requests, follows/unfollows, and real-time chat.",
      longDescription:
        "Deployed 10+ interactive modules including post sharing, commenting, reactions, and media uploads. Integrated job-scraping and NLP engine processing 10,000+ job listings weekly with 85% accuracy.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Web Scraping", "NLP"],
      date: "Jan 2025",
      github: "https://github.com/Nainsi-6/CollegeConnectWebsite", // Replace with actual GitHub link
      demo: "https://collegeconnectt.onrender.com/", // Replace with actual demo link
      icon: <Users className="w-5 h-5" />,
      featured: true,
    },
    {
      
      title: "FreshTrack - Predictive Food Waste & Donation Assistant",
      description:
        "Architected a role-based MERN stack platform processing 3,000+ perishable food items daily, achieving 95% spoilage prediction accuracy with real-time color-coded alerts.",
      longDescription:
        "Developed an API-driven donation system to automatically connect soon-to-expire food with nearby NGOs, reducing waste and streamlining redistribution. Implemented predictive analytics and rule-based NLP on 1,000+ feedback records.",
      tech: ["MERN Stack", "NLP", "Analytics", "Machine Learning", "MongoDB"],
      date: "Jul 2025",
      github: "https://github.com/Nainsi-6/Fresh-Track", // Replace with actual GitHub link
      demo: "https://freshtrackfrontend.onrender.com", // Replace with actual demo link
      icon: <Database className="w-5 h-5" />,
      featured: true,
    },
    {
  title: "TravelSync - Smart Carpooling Platform",
  description:
    "Developed a Next.js + TypeScript platform that intelligently matches users for carpools based on route, time, budget, and gender preferences, optimizing daily commute efficiency.",
  longDescription:
    "Engineered a full-stack carpooling system using Prisma ORM and PostgreSQL for real-time route matching and secure trip management. Implemented Context API for seamless global state handling and shadcn/ui for a refined user interface, achieving smooth ride scheduling and 40% faster response times.",
  tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "shadcn/ui", "Context API"],
  date: "Apr 2025",
  github: "https://github.com/Nainsi-6/TravelSync---Your-Smart-Ride-Matching-Companion", // Replace with actual GitHub link
  demo: "https://find-ride-partner-igqy.vercel.app/auth", // Replace with actual demo link
  icon: <Car className="w-5 h-5" />,
  featured: true,
},

    {
      title: "NagarTrack - Governance & Issue Tracking Platform",
      description:
        "Built a MERN stack platform with 1000+ users to register, choose wards, and file civic complaints with real-time status tracking and Google OAuth integration.",
      longDescription:
        "Streamlined submissions via QR code-based access, reducing reporting time by 60%. Leveraged ML models to analyze complaint patterns and forecast high-risk areas with 30% improved resolution accuracy.",
      tech: ["MERN Stack", "Google OAuth", "Machine Learning", "QR Code", "Analytics"],
      date: "Apr 2025",
      github: "https://github.com/Nainsi-6/NagarTrack--", // Replace with actual GitHub link
      demo: "https://nagartrack-fronntend.onrender.com/", // Replace with actual demo link
      icon: <MapPin className="w-5 h-5" />,
      featured: true,
    },
    
    {
      title: "Pothole Detection using Deep Learning",
      description:
        "Built a real-time pothole detection system by integrating a trained CNN model (.h5) with OpenCV for live webcam/video stream analysis.",
      longDescription:
        "Implemented preprocessing (resizing, grayscale conversion, normalization) and frame-by-frame inference for pothole vs. non-pothole classification with confidence scores displayed on video frames.",
      tech: ["Python", "TensorFlow", "OpenCV", "NumPy", "Deep Learning"],
      date: "May 2024",
      github: "https://github.com/Nainsi-6/Pythole-Detection-Using-ML/tree/master", // Replace with actual GitHub link
      demo: "#", // Replace with actual demo link
      icon: <Brain className="w-5 h-5" />,
      featured: true,
    },
    {
  title: "Xeno CRM - Smart Customer Management Platform",
  description:
    "Designed an intelligent MERN-based CRM system enabling customer segmentation, campaign automation, and real-time analytics for targeted marketing.",
  longDescription:
    "Developed a full-stack CRM system with dynamic segmentation, real-time analytics, and AI-assisted message generation. Integrated Google OAuth, automated campaign scheduling, and predictive insights to improve marketing efficiency by 35%.",
  tech: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Chart.js",
    "Google OAuth",
    "AI Automation"
  ],
  date: "Feb 2025",
  github: "https://github.com/Nainsi-6/CRM---Smart-Customer-Management-Platform", // Replace with actual link
  demo: "https://xeno-project-alpha.vercel.app/", // Replace with actual demo link
  icon: <BarChart3 className="w-5 h-5" />,
  featured: true,
},

{
  title: "Crop Yield Forecasting & Recommendation Model",
  description:
    "Engineered a data-driven machine learning pipeline to predict agricultural yields and recommend optimal crops based on soil and climate conditions.",
  longDescription:
    "Developed supervised ML models (Random Forest, Gradient Boosting) to analyze multi-dimensional agricultural datasets and forecast crop yields with an R² score of 0.9851. Integrated a separate recommendation system leveraging NPK ratios, temperature, humidity, and rainfall to suggest ideal crops for cultivation. Designed data visualizations using Matplotlib and Seaborn to interpret environmental dependencies for better decision-making.",
  tech: [
    "Python",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Machine Learning"
  ],
  date: "Jun 2024",
  github: "https://github.com/Nainsi-6/Crop-Yield-Forecasting-Model-",
  demo: "#",
  icon: <Leaf className="w-5 h-5" />,
  featured: true,
},

{
  title: "E-commerce Product Recommender",
  description:
    "Built an AI-powered product recommendation system combining collaborative, content-based, and popularity models with LLM-generated natural-language explanations.",
  longDescription:
    "Developed a hybrid recommendation engine using FastAPI, MongoDB, and Google Gemini API to deliver personalized product suggestions and AI-generated explanations. Implemented a weighted ensemble combining collaborative filtering, content-based filtering, and popularity models for robust predictions. Designed a Streamlit-based dashboard for real-time recommendations, product browsing, and system analytics",
  tech: [
    "FastAPI",
    "Python",
    "MongoDB",
    "Streamlit",
    "Google Gemini API",
    "Machine Learning",
    "Collaborative Filtering",
    "Content-Based Filtering"
  ],
  date: "Aug 2025",
  github: "https://github.com/Nainsi-6/E-commerce-Product-Recommender", // Replace with actual repo once created
  demo: "#", // Replace with actual Streamlit demo link
  icon: <ShoppingCart className="w-5 h-5" />,
  featured: true,
},


{
  title: "Traffic Forecasting using Graph Convolution - LSTM Model",
  description:
    "Developed a hybrid deep learning model combining Graph Convolution Networks and LSTMs to predict real-time traffic flow with high spatial-temporal accuracy.",
  longDescription:
    "Engineered a GCN–LSTM model on 1M+ traffic records to forecast speed, volume, and congestion trends across multiple city routes. Integrated feature engineering and normalization pipelines in PyTorch and TensorFlow, improving accuracy by 18% over baseline models. Visualized results through dynamic matplotlib dashboards for route-level insights.",
  tech: [
    "Python",
    "PyTorch",
    "TensorFlow",
    "LSTM",
    "Graph Convolution Networks",
    "NumPy",
    "Matplotlib"
  ],
  date: "Mar 2025",
  github: "https://github.com/Nainsi-6/Traffic-Forecasting-using-Graph-Convolution---LSTM-Model",
  demo: "#", // Add demo link if available
  icon: <Network className="w-5 h-5" />,
  featured: true,
},



  ]

  return (
    <section id="projects" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 gradient-text">Featured Projects</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto text-pretty">
            A showcase of my recent work solving real-world problems with modern technologies
          </p>
        </div>

        <div className="grid gap-6 md:gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="border-border bg-card hover:shadow-lg transition-all duration-300 animate-fadeInUp gradient-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`grid ${project.featured ? "lg:grid-cols-2" : ""} gap-4 p-4 sm:p-6`}>
                {/* Project Image Placeholder */}
                <div className="relative overflow-hidden rounded-lg bg-gradient-border p-[1px]">
                  <div className="bg-card rounded-lg p-8 flex items-center justify-center h-32 sm:h-40">
                    {project.icon}
                    <span className="ml-2 text-sm text-muted-foreground">Project Preview</span>
                  </div>
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs">
                      <Calendar className="w-3 h-3 mr-1" />
                      {project.date}
                    </Badge>
                  </div>
                </div>

                {/* Project Content */}
                <div className="space-y-3">
                  <CardHeader className="p-0">
                    <CardTitle className="text-lg sm:text-xl mb-2 text-balance">{project.title}</CardTitle>
                    <p className="text-muted-foreground text-sm mb-2 text-pretty">{project.description}</p>
                    {project.featured && (
                      <p className="text-muted-foreground text-xs text-pretty">
                        {project.longDescription}
                      </p>
                    )}
                  </CardHeader>

                  <CardContent className="p-0">
                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((tech, idx) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className={`text-xs px-2 py-1 ${idx >= 3 ? "hidden sm:inline-flex" : ""}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.tech.length > 3 && (
                        <Badge variant="outline" className="text-xs px-2 py-1 sm:hidden">
                          +{project.tech.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-2">
  {/* Show Live Demo only if available */}
  {project.demo && project.demo !== "#" && (
    <Button size="sm" className="text-xs" asChild>
      <a href={project.demo} target="_blank" rel="noopener noreferrer">
        <ExternalLink className="w-3 h-3 mr-2" />
        Live Demo
      </a>
    </Button>
  )}

  {/* Always show GitHub Code button */}
  {project.github && (
    <Button
      variant="outline"
      size="sm"
      className="text-xs bg-transparent"
      asChild
    >
      <a href={project.github} target="_blank" rel="noopener noreferrer">
        <Github className="w-3 h-3 mr-2" />
        Code
      </a>
    </Button>
  )}
</div>

                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View More Projects */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/Nainsi-6" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              View All Projects on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
