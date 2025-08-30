import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Music, Heart, BookOpen } from "lucide-react"

export default function Hymns() {
  const currentHymn = {
    title: "My Hope Is Built on Nothing Less",
    author: "Edward Mote",
    verses: [
      {
        type: "Verse 1",
        text: `My hope is built on nothing less
than Jesus' blood and righteousness;
I dare not trust the sweetest frame,
but wholly lean on Jesus' name.`,
      },
      {
        type: "Chorus",
        text: `On Christ, the solid Rock, I stand:
all other ground is sinking sand;
all other ground is sinking sand.`,
      },
      {
        type: "Verse 2",
        text: `When darkness veils his lovely face,
I rest on his unchanging grace;
in every high and stormy gale,
my anchor holds within the veil.`,
      },
      {
        type: "Chorus",
        text: `On Christ, the solid Rock, I stand:
all other ground is sinking sand;
all other ground is sinking sand.`,
      },
      {
        type: "Verse 3",
        text: `His oath, his covenant, his blood,
support me in the whelming flood;
when all around my soul gives way,
he then is all my hope and stay.`,
      },
      {
        type: "Chorus",
        text: `On Christ, the solid Rock, I stand:
all other ground is sinking sand;
all other ground is sinking sand.`,
      },
      {
        type: "Verse 4",
        text: `When he shall come with trumpet sound,
O may I then in him be found:
dressed in his righteousness alone,
faultless to stand before the throne.`,
      },
      {
        type: "Chorus",
        text: `On Christ, the solid Rock, I stand:
all other ground is sinking sand;
all other ground is sinking sand.`,
      },
    ],
  }

  const upcomingHymns = [
    {
      title: "Amazing Grace",
      author: "John Newton",
      week: "Next Week",
    },
    {
      title: "How Great Thou Art",
      author: "Carl Boberg",
      week: "Week of March 24",
    },
    {
      title: "It Is Well With My Soul",
      author: "Horatio Spafford",
      week: "Week of March 31",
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
              Weekly <span className="text-primary">Hymns</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Join us in worship through timeless hymns that have inspired generations of believers. Let these sacred
              songs lift your spirit and draw you closer to God.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Current Hymn */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden">
                <CardHeader className="bg-primary text-primary-foreground">
                  <div className="flex items-center gap-3">
                    <Music className="h-6 w-6" />
                    <div>
                      <CardTitle className="text-2xl text-balance">{currentHymn.title}</CardTitle>
                      <p className="text-primary-foreground/80">by {currentHymn.author}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-8">
                    {currentHymn.verses.map((verse, index) => (
                      <div key={index} className="space-y-3">
                        <h3 className="font-semibold text-lg text-primary flex items-center gap-2">
                          {verse.type === "Chorus" ? <Heart className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
                          {verse.type}
                        </h3>
                        <div className="bg-muted/30 p-6 rounded-lg">
                          <p className="text-lg leading-relaxed whitespace-pre-line font-serif">{verse.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Upcoming Hymns */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Music className="h-5 w-5 text-primary" />
                    Upcoming Hymns
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingHymns.map((hymn, index) => (
                      <div key={index} className="p-4 bg-muted/30 rounded-lg">
                        <h4 className="font-semibold text-balance">{hymn.title}</h4>
                        <p className="text-sm text-muted-foreground">by {hymn.author}</p>
                        <p className="text-xs text-primary font-medium mt-1">{hymn.week}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Hymn Request */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Request a Hymn</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 text-pretty">
                    Have a favorite hymn you'd like us to feature? Let us know and we'll consider it for an upcoming
                    week.
                  </p>
                  <Button className="w-full">Submit Request</Button>
                </CardContent>
              </Card>

              {/* Hymn History */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">About This Hymn</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-pretty">
                    "My Hope Is Built on Nothing Less" was written by Edward Mote in 1834. This powerful hymn reminds us
                    that our foundation must be built on Christ alone, as all other ground is unstable and temporary.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Join Us in Worship</h3>
                <p className="text-muted-foreground mb-6 text-pretty">
                  Experience the power of congregational singing. Join us every Sunday as we lift our voices together in
                  praise and worship.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg">Sunday Service 9:00 AM</Button>
                  <Button size="lg" variant="outline">
                    View All Hymns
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
