import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Music, Heart, BookOpen, Baby, Handshake } from "lucide-react"

export function Ministries() {
  const ministries = [
    {
      icon: Music,
      title: "Worship Ministry",
      description: "Leading the congregation in spirit-filled worship through music and song.",
      image: "/church-choir-worship-team-singing-instruments.png",
      members: "25+ members",
    },
    {
      icon: Users,
      title: "Youth Ministry",
      description: "Empowering young people to grow in faith and become future leaders.",
      image: "/church-youth-ministry-teenagers-bible-study.png",
      members: "40+ members",
    },
    {
      icon: Baby,
      title: "Children's Ministry",
      description: "Nurturing children in their faith journey through age-appropriate programs.",
      image: "/children-sunday-school-kids-learning-bible-stories.png",
      members: "30+ children",
    },
    {
      icon: Heart,
      title: "Women's Ministry",
      description: "Supporting women in their spiritual growth and community service.",
      image: "/women-bible-study-prayer-group-fellowship.png",
      members: "35+ members",
    },
    {
      icon: BookOpen,
      title: "Men's Ministry",
      description: "Building strong Christian men through fellowship and discipleship.",
      image: "/men-bible-study-prayer-group-christian-fellowship.png",
      members: "20+ members",
    },
    {
      icon: Handshake,
      title: "Outreach Ministry",
      description: "Serving our community through various outreach programs and missions.",
      image: "/community-service-volunteers-helping-outreach-miss.png",
      members: "All welcome",
    },
  ]

  return (
    <section id="ministries" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Our <span className="text-primary">Ministries</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover ways to get involved and serve in our various ministries. Find your place in our church family and
            use your gifts to serve God and others.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ministries.map((ministry, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={ministry.image || "/placeholder.svg"}
                  alt={ministry.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/30 transition-colors duration-300" />
                <div className="absolute top-4 left-4 bg-white/90 p-3 rounded-full">
                  <ministry.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium text-primary">
                  {ministry.members}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-balance">{ministry.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{ministry.description}</p>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Get Involved Today
          </Button>
        </div>
      </div>
    </section>
  )
}
