import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Music, Trophy } from "lucide-react"

const HobbiesSection = () => {
  const hobbies = [
    {
      name: "Reading",
      icon: BookOpen,
      description: "Exploring new worlds through books and staying updated with tech trends",
      color: "text-blue-500",
      bgColor: "bg-blue-500/20",
    },
    {
      name: "Singing",
      icon: Music,
      description: "Expressing creativity through music and vocal performances",
      color: "text-purple-500",
      bgColor: "bg-purple-500/20",
    },
    {
      name: "Basketball",
      icon: Trophy,
      description: "Staying active and building teamwork skills on the court",
      color: "text-orange-500",
      bgColor: "bg-orange-500/20",
    },
  ]

  return (
    <section id="hobbies" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Hobbies & Interests</h2>
          <p className="text-lg text-muted-foreground text-pretty">What I enjoy doing in my free time</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hobbies.map((hobby, index) => {
            const IconComponent = hobby.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 border-border/50 hover:border-primary/50 text-center"
              >
                <CardContent className="p-8">
                  <div className={`inline-flex p-4 rounded-full ${hobby.bgColor} mb-6`}>
                    <IconComponent className={`h-8 w-8 ${hobby.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {hobby.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{hobby.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HobbiesSection
