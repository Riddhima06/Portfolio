import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, ExternalLink } from "lucide-react"

const CertificationsSection = () => {
  const certifications = [
    {
      title: "AZ – 900 | Microsoft Certified: Azure Fundamentals",
      provider: "Microsoft",
      type: "Cloud Computing",
      url: "#",
      color: "bg-blue-500",
    },
    {
      title: "Complete Web Development Course",
      provider: "Udemy",
      type: "Web Development",
      url: "#",
      color: "bg-purple-500",
    },
    {
      title: "The Complete Python Bootcamp",
      provider: "Udemy",
      type: "Programming",
      url: "#",
      color: "bg-green-500",
    },
    {
      title: "HTML5 | CSS3 | JavaScript",
      provider: "Infosys",
      type: "Web Technologies",
      url: "#",
      color: "bg-orange-500",
    },
    {
      title: "Problem Solving (Beginner & Intermediate)",
      provider: "HackerRank",
      type: "Algorithms",
      url: "#",
      color: "bg-teal-500",
    },
  ]

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Certifications</h2>
          <p className="text-lg text-muted-foreground text-pretty">Professional certifications and achievements</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border-border/50 hover:border-primary/50 cursor-pointer"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${cert.color} text-white flex-shrink-0`}>
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm mb-2 group-hover:text-primary transition-colors leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-3">{cert.provider}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {cert.type}
                      </Badge>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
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

export default CertificationsSection
