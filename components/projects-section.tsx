import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Brain, Heart, Eye } from "lucide-react"

const ProjectsSection = () => {
  const projects = [
    {
      title: "AI Sentiment-Analysis",
      description:
        "A multilingual AI-powered sentiment analysis platform that interprets emotions from text in multiple languages and visualizes results through interactive charts.",
      tech: ["APIs", "Node.js", "CSS", "Tailwind", "React.js", "JavaScript"],
      liveUrl: "https://sentiment-analysis-ten-psi.vercel.app/",
      codeUrl: "https://github.com/Riddhima06/sentiment-analysis",
      icon: Brain,
      gradient: "from-blue-500 to-purple-600",
    },
    {
      title: "AI Healthcare-Checker",
      description:
        "An AI-driven healthcare checker that analyzes patient symptoms, identifies potential health issues, and flags critical cases where consulting a doctor is necessary.",
      tech: ["Node.js", "React.js", "APIs", "JavaScript"],
      liveUrl: "https://healthcare-checker-khaki.vercel.app/",
      codeUrl: "https://github.com/Riddhima06/Healthcare-Checker",
      icon: Heart,
      gradient: "from-green-500 to-teal-600",
    },
    {
      title: "MindScope",
      description:
        "A visual web app that lets users describe a topic, and the AI generates and visualizes different mental models (first-principles, second-order thinking, inversion, etc.) for deeper exploration.",
      tech: ["Node.js", "Firebase", "Next.js", "React.js", "Vercel"],
      liveUrl: "#",
      codeUrl: "#",
      icon: Eye,
      gradient: "from-purple-500 to-pink-600",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Academic Projects</h2>
          <p className="text-lg text-muted-foreground text-pretty">Innovative AI-powered solutions I've built</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-xl hover:shadow-primary/20 transition-all duration-500 border-border/50 hover:border-primary/50 hover:-translate-y-2"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${project.gradient} text-white`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" asChild>
                        <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="ghost" size="sm" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
