import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Hand as Hands, Gift, Sparkles } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Hands,
      title: "Prayer",
      description:
        "May our prayers be the key that unlocks the doors of blessings and grace. In the quiet moments of communion with the Divine, may we find solace, strength, and guidance. Let our collective prayers weave a tapestry of faith, uniting us as a community dedicated to seeking the presence and wisdom of God.",
      image: "/people-praying-together-church-prayer-circle.png",
    },
    {
      icon: Gift,
      title: "Offerings",
      description:
        "Embracing the spirit of cheerful giving, our offerings become a powerful expression of love, faith, and commitment to God's work. Each contribution, no matter the size, plays a vital role in supporting our mission to spread the message of hope, extend acts of compassion, and foster a community of love.",
      image: "/church-offering-basket-giving-donation-community.png",
    },
    {
      icon: Sparkles,
      title: "Blessings",
      description:
        "As we seek the blessings of the Almighty, may His grace shine upon us like the morning sun, bringing warmth, illumination, and renewed hope. In this sacred space, may you find comfort in His peace, strength in His love, and joy in His presence. May the blessings of God be a constant companion on your journey.",
      image: "/church-blessing-hands-raised-worship-spiritual-lig.png",
    },
  ]

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover the meaningful ways we serve our community and honor God through worship, giving, and spiritual
            fellowship.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/30 transition-colors duration-300" />
                <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-full">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
