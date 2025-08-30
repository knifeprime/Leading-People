import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Heart, Users, Star } from "lucide-react"

export function WeeklyReview() {
  return (
    <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=400')] bg-repeat opacity-20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Weekly Review</h2>
            <p className="text-lg opacity-90 text-pretty">
              Reflecting on God's goodness and the wonderful fellowship we shared this week
            </p>
          </div>

          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-2">
                <BookOpen className="h-6 w-6" />
                "Chronos and Kairos" Service Reflection
              </CardTitle>
            </CardHeader>
            <CardContent className="text-white/90 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-accent" />
                    Service Highlights
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Soul-stirring worship that connected hearts to eternity</li>
                    <li>• Profound sermon on divine timing by Pastor A.M. Adegoke</li>
                    <li>• Interactive reflections on Chronos and Kairos moments</li>
                    <li>• Meaningful fellowship and community bonding</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-accent" />
                    Community Impact
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>• Members shared personal testimonies of God's timing</li>
                    <li>• Visual displays enhanced the worship experience</li>
                    <li>• Unity strengthened through shared understanding</li>
                    <li>• Hearts prepared for the week ahead</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white/10 rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <Star className="h-5 w-5 text-accent" />
                  Pastor's Message Summary
                </h3>
                <p className="text-sm leading-relaxed text-pretty">
                  Pastor A.M. Adegoke delivered an enlightening message on the dual nature of time - Chronos (sequential
                  moments) and Kairos (divine moments). The congregation was encouraged to embrace both the ticking
                  clock of daily life and the eternal embrace of God's grace, finding significance in every moment of
                  their spiritual journey.
                </p>
              </div>

              <div className="text-center">
                <p className="text-sm mb-4 opacity-90">
                  In unity and love,
                  <br />
                  <span className="font-semibold">God's Love Evangelical Communications Team</span>
                </p>
                <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                  Read Full Review
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Bank Information */}
          <Card className="mt-8 bg-white/5 backdrop-blur border-white/10">
            <CardContent className="p-6 text-center">
              <h3 className="font-semibold text-lg mb-4 text-white">Support Our Ministry</h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="opacity-75">Bank:</p>
                  <p className="font-semibold">Keystone Bank</p>
                </div>
                <div>
                  <p className="opacity-75">Account Name:</p>
                  <p className="font-semibold">God's Love Evangelical Church</p>
                </div>
                <div>
                  <p className="opacity-75">Account Number:</p>
                  <p className="font-semibold">1005458089</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
