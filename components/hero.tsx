import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, MapPin } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/church-community-worship-people-praying-together-w.png')`,
        }}
      >
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl md:text-2xl font-light mb-4 text-balance">Leading People Assembly</h3>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
            God's Love Evangelical <span className="text-accent">Church</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-pretty">
            A church with a purpose, raising leaders in this generation. Join our vibrant community dedicated to
            fostering spiritual growth and leadership development.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Join Us This Sunday
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Watch Online Service
            </Button>
          </div>

          {/* Service Times */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
              <Calendar className="h-6 w-6 text-accent" />
              <div className="text-left">
                <div className="font-semibold">Sunday Service</div>
                <div className="text-sm opacity-90">9:00 AM</div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur rounded-lg p-4">
              <MapPin className="h-6 w-6 text-accent" />
              <div className="text-left">
                <div className="font-semibold">Temidire Community</div>
                <div className="text-sm opacity-90">Ilorin, Kwara State</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
