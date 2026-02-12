import Link from "next/link"
import { GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  Platform: [
    { name: "Browse Courses", href: "/courses" },
    { name: "Become an Instructor", href: "/about" },
    { name: "Pricing", href: "/courses" },
    { name: "Blog", href: "#" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "#" },
    { name: "Contact", href: "/contact" },
    { name: "Press", href: "#" },
  ],
  Support: [
    { name: "Help Center", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-gradient-to-br from-indigo-950 via-violet-950 to-purple-950 text-white/90">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400 via-violet-400 to-purple-400 shadow-lg">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                EduSphere
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Empowering musicians worldwide with accessible, high-quality
              music education. Learn today, lead tomorrow.
            </p>
            <div className="mt-6">
              <p className="mb-2 text-sm font-medium text-white">
                Subscribe to our newsletter
              </p>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter your email"
                  type="email"
                  className="max-w-[240px] bg-white/10 border-white/20 text-white placeholder:text-white/50 backdrop-blur-sm"
                />
                <Button size="default" className="bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600">Subscribe</Button>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-sm font-semibold text-white">
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-white/60">
            2026 EduSphere. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              Twitter
            </Link>
            <Link
              href="#"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              LinkedIn
            </Link>
            <Link
              href="#"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              YouTube
            </Link>
            <Link
              href="#"
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              GitHub
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
