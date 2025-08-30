import Link from "next/link"
import { Church, Facebook, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Sermons", href: "#sermons" },
    { name: "Events", href: "#events" },
    { name: "Ministries", href: "#ministries" },
    { name: "Contact", href: "#contact" },
  ]

  const ministries = [
    { name: "Youth Ministry", href: "#ministries" },
    { name: "Children's Ministry", href: "#ministries" },
    { name: "Women's Ministry", href: "#ministries" },
    { name: "Men's Ministry", href: "#ministries" },
    { name: "Worship Ministry", href: "#ministries" },
    { name: "Outreach Ministry", href: "#ministries" },
  ]

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Church Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Church className="h-8 w-8 text-primary" />
              <div>
                <div className="font-bold text-lg">God's Love</div>
                <div className="text-sm text-gray-300">Evangelical Church</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 text-pretty">
              Leading People Assembly - A vibrant community dedicated to fostering spiritual growth and leadership
              development in this generation.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Temidire Community, Ilorin</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>0806 423 7122</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>leadingpeopleassembly@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ministries */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Ministries</h3>
            <ul className="space-y-3">
              {ministries.map((ministry) => (
                <li key={ministry.name}>
                  <Link href={ministry.href} className="text-gray-300 hover:text-primary transition-colors text-sm">
                    {ministry.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Service Times</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-primary">Sunday Service</h4>
                <p className="text-sm text-gray-300">9:00 AM</p>
                <p className="text-xs text-gray-400">Supernatural Encounter Service</p>
              </div>
              <div>
                <h4 className="font-medium text-primary">Midweek Service</h4>
                <p className="text-sm text-gray-300">Wednesday 6:00 PM</p>
                <p className="text-xs text-gray-400">Physical & Spiritual Growth</p>
              </div>
              <div>
                <h4 className="font-medium text-primary">Power Night</h4>
                <p className="text-sm text-gray-300">Last Friday 9:00 PM</p>
                <p className="text-xs text-gray-400">Monthly Prayer Service</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-300">
              <p>&copy; 2024 Leading People Assembly - God's Love Evangelical Church</p>
              <p className="text-xs mt-1">Created by NanoEdgeCoders | For more websites: 09084380531</p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="https://web.facebook.com/glec001"
                className="text-gray-300 hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="mailto:leadingpeopleassembly@gmail.com"
                className="text-gray-300 hover:text-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
