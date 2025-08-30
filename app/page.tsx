import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Sermons } from "@/components/sermons"
import { Events } from "@/components/events"
import { Ministries } from "@/components/ministries"
import { Announcements } from "@/components/announcements"
import { WeeklyReview } from "@/components/weekly-review"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <Sermons />
      <Events />
      <Ministries />
      <Announcements />
      <WeeklyReview />
      <Contact />
      <Footer />
    </main>
  )
}
