import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, ImageIcon } from "lucide-react"

export default function Gallery() {
  const galleryImages = [
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Church Community Worship",
      title: "Sunday Service",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Church Choir",
      title: "Worship Team",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Youth Fellowship",
      title: "Youth Ministry",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Pastor Preaching",
      title: "Pastor A.M. Adegoke",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Baptism Ceremony",
      title: "Baptism Service",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Children Ministry",
      title: "Children's Ministry",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Prayer Group",
      title: "Prayer Fellowship",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Community Outreach",
      title: "Community Service",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Wedding Ceremony",
      title: "Wedding Blessing",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Christmas Celebration",
      title: "Christmas Service",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Easter Celebration",
      title: "Easter Sunday",
    },
    {
      src: "/placeholder.svg?height=350&width=400",
      alt: "Church Conference",
      title: "Leadership Conference",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Link href="/">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
              Photo <span className="text-primary">Gallery</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Capturing precious moments of our church family's journey together in faith, fellowship, and service to
              God.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute top-4 left-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ImageIcon className="h-4 w-4 text-primary" />
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-center">{image.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Join Our Community</h3>
                <p className="text-muted-foreground mb-6 text-pretty">
                  Be part of these beautiful moments! Join us for worship, fellowship, and service as we grow together
                  in faith.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg">Visit Us This Sunday</Button>
                  <Button size="lg" variant="outline">
                    Contact Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
