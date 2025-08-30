import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, MapPin, Users } from "lucide-react"

export function Events() {
  const upcomingEvents = [
    {
      title: "Youth Weekend",
      date: "March 15-16, 2024",
      time: "6:00 PM - 9:00 PM",
      location: "Church Main Hall",
      description: "A special weekend dedicated to our youth with worship, games, and fellowship.",
      attendees: "50+ expected",
      image: "/church-youth-group-young-people-worship-fellowship.png",
    },
    {
      title: "Power Night",
      date: "March 29, 2024",
      time: "9:00 PM - 12:00 AM",
      location: "Church Sanctuary",
      description: "Monthly power night service with intensive prayer and worship.",
      attendees: "100+ expected",
      image: "/church-night-service-prayer-worship-candles.png",
    },
    {
      title: "Community Outreach",
      date: "April 6, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Temidire Community",
      description: "Serving our local community with food distribution and health checkups.",
      attendees: "Volunteers needed",
      image: "/community-outreach-volunteers-helping-people-food-.png",
    },
  ]

  const regularSchedule = [
    {
      title: "Sunday Service",
      time: "9:00 AM",
      description: "Supernatural Encounter Service",
    },
    {
      title: "Midweek Service",
      time: "Wednesday 6:00 PM",
      description: "Physical and Spiritual Growth Service",
    },
    {
      title: "Workers Meeting",
      time: "Tuesday 5:00 PM",
      description: "All church workers meeting",
    },
  ]

  return (
    <section id="events" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Upcoming <span className="text-primary">Events</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join us for special events and regular services. Be part of our growing community and experience God's love
            in fellowship.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {upcomingEvents.map((event, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-48 object-cover" />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {event.date.split(",")[0]}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-balance">{event.title}</CardTitle>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {event.attendees}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{event.description}</p>
                <Button className="w-full">Register Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Regular Schedule */}
        <div className="bg-muted/30 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Regular Schedule</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {regularSchedule.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8" />
                </div>
                <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-primary font-medium mb-1">{item.time}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
