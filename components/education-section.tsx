import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Calendar } from "lucide-react"

const EducationSection = () => {
  const education = [
    {
      degree: "B.Tech in Computer Science (AIML)",
      institution: "GLA University, Mathura",
      period: "2024 – 2028",
      grade: "CPI: 7.72",
      current: true,
    },
    {
      degree: "XII (CBSE)",
      institution: "Kanha Makhan Public School, Vrindavan",
      period: "2024",
      grade: "76.3%",
      current: false,
    },
    {
      degree: "X (CBSE)",
      institution: "Kanha Makhan Public School, Vrindavan",
      period: "2022",
      grade: "95.0%",
      current: false,
    },
  ]

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Education</h2>
          <p className="text-lg text-muted-foreground text-pretty">My academic journey and achievements</p>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border-border/50 hover:border-primary/50"
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div
                        className={`p-3 rounded-full ${edu.current ? "bg-primary/20 text-primary" : "bg-muted/20 text-muted-foreground"}`}
                      >
                        <GraduationCap className="h-6 w-6" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{edu.degree}</h3>
                      <p className="text-muted-foreground mb-2">{edu.institution}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        edu.current ? "bg-primary/20 text-primary" : "bg-muted/20 text-muted-foreground"
                      }`}
                    >
                      {edu.grade}
                    </div>
                    {edu.current && <p className="text-xs text-primary mt-1">Currently Pursuing</p>}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EducationSection
