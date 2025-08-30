import { CheckCircle, Users, Heart, BookOpen } from "lucide-react"

export function About() {
  const features = [
    {
      icon: Users,
      title: "Dynamic Worship Experiences",
      description: "We provide engaging and spirit-filled worship services that connect hearts to God.",
    },
    {
      icon: BookOpen,
      title: "Leadership Development",
      description: "We equip individuals with leadership skills through workshops and comprehensive training programs.",
    },
    {
      icon: Heart,
      title: "Mentorship Programs",
      description: "We offer personalized mentorship to guide emerging leaders in their spiritual journey.",
    },
    {
      icon: CheckCircle,
      title: "Inclusive Community",
      description: "We embrace and celebrate diversity within our church family, welcoming all with open arms.",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            About <span className="text-primary">Us</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Welcome to God's Love Evangelical Church, a vibrant community dedicated to fostering spiritual growth and
            leadership development in the current generation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="/church-interior-worship-service-people-singing.png"
              alt="Church worship service"
              className="rounded-lg shadow-lg w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-primary/10 rounded-lg" />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-balance">
              A church with a purpose, raising leaders in this generation
            </h3>
            <p className="text-muted-foreground mb-8 text-pretty">
              Our mission is to create an environment where individuals can grow spiritually, develop their God-given
              talents, and become effective leaders in their communities. We believe in the transformative power of
              God's love and the importance of building strong, lasting relationships.
            </p>

            <div className="grid gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <feature.icon className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
