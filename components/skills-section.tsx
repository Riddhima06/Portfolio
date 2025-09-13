import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, Globe, Cpu } from "lucide-react"

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "MERN Stack",
      icon: Globe,
      skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
      color: "text-green-500",
      bgColor: "bg-green-500/20",
    },
    {
      title: "Frontend Technologies",
      icon: Code,
      skills: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
      color: "text-blue-500",
      bgColor: "bg-blue-500/20",
    },
    {
      title: "Programming Languages",
      icon: Cpu,
      skills: ["Python", "C Language", "JavaScript"],
      color: "text-purple-500",
      bgColor: "bg-purple-500/20",
    },
    {
      title: "Tools & Platforms",
      icon: Database,
      skills: ["Firebase", "Vercel", "Git", "APIs"],
      color: "text-orange-500",
      bgColor: "bg-orange-500/20",
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground text-pretty">Technologies I work with</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border-border/50 hover:border-primary/50"
              >
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex p-3 rounded-full ${category.bgColor} mb-4`}>
                    <IconComponent className={`h-6 w-6 ${category.color}`} />
                  </div>
                  <h3 className="font-semibold mb-4 group-hover:text-primary transition-colors">{category.title}</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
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

export default SkillsSection
