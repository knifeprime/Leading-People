import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, Calendar, Clock, Users } from "lucide-react"

export function Announcements() {
  const announcements = [
    {
      text: "Join us every Sunday for our supernatural encounter service 9:00 AM.",
      icon: Calendar,
      priority: "high",
    },
    {
      text: "Join us for our Midweek service every Wednesday for our physical and spiritual growth service 6:00 PM.",
      icon: Clock,
      priority: "medium",
    },
    {
      text: "All workers should be around for a meeting every Tuesday 5pm-6pm.",
      icon: Users,
      priority: "medium",
    },
    {
      text: "Join us for our power night every last Friday of the month 9:00 PM.",
      icon: Bell,
      priority: "high",
    },
  ]

  const upcomingEvents = [
    {
      date: "15TH-16TH",
      month: "MARCH",
      event: "Youth Weekend",
      description: "Special weekend for our youth ministry",
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Announ<span className="text-primary">cements</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Stay updated with the latest news and upcoming events in our church community.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Announcements */}
          <Card className="h-fit">
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Latest Announcements
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-80 overflow-y-auto">
                <div className="space-y-1">
                  {announcements.map((announcement, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors border-b last:border-b-0"
                    >
                      <div className="flex-shrink-0 mt-1">
                        <announcement.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm leading-relaxed">{announcement.text}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <img src="/images/latest-news-blink-img.gif" alt="New" className="h-4 w-auto" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="h-fit">
            <CardHeader className="bg-accent text-accent-foreground">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
                    <div className="bg-primary text-primary-foreground text-center p-3 rounded-lg min-w-[80px]">
                      <div className="text-lg font-bold leading-none">{event.date}</div>
                      <div className="text-xs mt-1">{event.month}</div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{event.event}</h4>
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                ))}

                {/* Placeholder for more events */}
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">More events coming soon!</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
