import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, Calendar, Clock, User } from "lucide-react"

export function Sermons() {
  const featuredSermon = {
    title: "Chronos and Kairos: Understanding God's Timing",
    pastor: "Pastor A.M. Adegoke",
    date: "March 10, 2024",
    duration: "45 min",
    description:
      "An enlightening sermon exploring the dual nature of time - the sequential moments (Chronos) and the divine moments (Kairos). Discover how to embrace both the ticking clock and the eternal embrace of God's grace.",
    thumbnail: "/pastor-preaching-church-pulpit-sermon-bible.png",
  }

  const recentSermons = [
    {
      title: "Walking in Faith",
      pastor: "Pastor A.M. Adegoke",
      date: "March 3, 2024",
      duration: "38 min",
    },
    {
      title: "The Power of Prayer",
      pastor: "Pastor A.M. Adegoke",
      date: "February 25, 2024",
      duration: "42 min",
    },
    {
      title: "Love in Action",
      pastor: "Pastor A.M. Adegoke",
      date: "February 18, 2024",
      duration: "35 min",
    },
  ]

  return (
    <section id="sermons" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Latest <span className="text-primary">Sermons</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Be inspired by God's word through our weekly messages. Watch or listen to our latest sermons and grow in
            your faith journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Featured Sermon */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="relative">
                <img
                  src={featuredSermon.thumbnail || "/placeholder.svg"}
                  alt={featuredSermon.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Button size="lg" className="bg-white/20 hover:bg-white/30 backdrop-blur">
                    <Play className="h-6 w-6 mr-2" />
                    Watch Sermon
                  </Button>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-balance">{featuredSermon.title}</CardTitle>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {featuredSermon.pastor}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {featuredSermon.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {featuredSermon.duration}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty">{featuredSermon.description}</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Sermons */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Recent Sermons</h3>
            <div className="space-y-4">
              {recentSermons.map((sermon, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-2 text-balance">{sermon.title}</h4>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {sermon.pastor}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {sermon.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {sermon.duration}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6 bg-transparent">
              View All Sermons
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
