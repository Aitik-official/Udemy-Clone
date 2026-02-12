import Link from "next/link"
import Image from "next/image"
import { Search, ArrowRight, BookOpen, Award, Users, Globe, Play, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CourseCard } from "@/components/course-card"
import { CategoryCard } from "@/components/category-card"
import { TestimonialCard } from "@/components/testimonial-card"
import { SectionHeading } from "@/components/section-heading"
import { PublicLayout } from "@/components/public-layout"
import { courses, categories, testimonials } from "@/lib/data"

const stats = [
  { label: "Music Students", value: "250K+", icon: Users },
  { label: "Expert Musicians", value: "500+", icon: Award },
  { label: "Music Courses", value: "1,200+", icon: BookOpen },
  { label: "Countries Reached", value: "120+", icon: Globe },
]

const trustedBy = [
  "Berkeley",
  "Juilliard",
  "Berklee",
  "Curtis",
  "Manhattan",
  "Eastman",
  "New England",
  "Peabody",
]

const features = [
  {
    title: "Professional Musicians",
    description: "Learn from world-class musicians and music educators with years of performance and teaching experience.",
    icon: Award,
  },
  {
    title: "Lifetime Access",
    description: "Buy once, access forever. All course updates and new lessons included at no extra cost.",
    icon: Play,
  },
  {
    title: "Certificate of Completion",
    description: "Earn recognized music certificates to showcase your musical achievements and skills.",
    icon: CheckCircle,
  },
  {
    title: "Global Music Community",
    description: "Join a vibrant community of musicians and music lovers from over 120 countries worldwide.",
    icon: Globe,
  },
]

export default function HomePage() {
  return (
    <PublicLayout>
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="absolute inset-0 -z-10 mesh-gradient" />
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-gradient-to-br from-indigo-400/20 to-violet-400/20 blur-3xl floating-blob" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 blur-3xl floating-blob animation-delay-400" />
          <div className="absolute top-1/2 left-1/2 h-64 w-64 rounded-full bg-gradient-to-br from-cyan-400/15 to-blue-400/15 blur-3xl floating-blob animation-delay-200" />
        </div>
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <span className="animate-fade-up mb-4 inline-flex items-center rounded-full border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
              Trusted by 250,000+ music students worldwide
            </span>
            <h1 className="animate-fade-up animation-delay-200 max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Master Your{" "}
              <span className="gradient-text">Musical Journey</span>
            </h1>
            <p className="animate-fade-up animation-delay-400 mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Learn piano, guitar, drums, vocals, and more from world-class musicians. From beginner to advanced, unlock your musical potential with expert-led courses.
            </p>

            <div className="animate-fade-up animation-delay-600 mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search for courses..."
                  className="h-12 pl-10 pr-4 glass-card shadow-lg border-white/30"
                />
              </div>
              <Link href="/courses">
                <Button size="lg" className="h-12 px-8 w-full sm:w-auto">
                  Explore Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="animate-fade-up animation-delay-600 mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                30-day money back guarantee
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                Lifetime access
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-primary" />
                Certificate included
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/20 bg-white/40 backdrop-blur-sm py-10">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <stat.icon className="mb-2 h-6 w-6 text-primary" />
                <p className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="overflow-hidden py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="mb-8 text-center text-sm font-medium text-muted-foreground">
            Trusted by professionals from leading companies
          </p>
          <div className="relative">
            <div className="flex animate-scroll-x gap-12">
              {[...trustedBy, ...trustedBy].map((company, i) => (
                <div
                  key={`${company}-${i}`}
                  className="flex shrink-0 items-center justify-center"
                >
                  <span className="text-xl font-bold text-muted-foreground/40 transition-colors hover:text-muted-foreground/60">
                    {company}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Categories */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            label="Instruments"
            title="Explore Music Instruments"
            description="Choose your instrument and start your musical journey. From piano to guitar, drums to vocals, we have courses for every musician."
          />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-gradient-to-b from-white/50 to-indigo-50/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <SectionHeading
              label="Featured"
              title="Featured Music Courses"
              description="Hand-picked music courses recommended by our team of professional musicians."
              align="left"
              className="mb-0"
            />
            <Link href="/courses" className="hidden md:inline-flex">
              <Button variant="outline" className="gap-2">
                View All Courses
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.slice(0, 4).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="mt-8 flex justify-center md:hidden">
            <Link href="/courses">
              <Button variant="outline" className="gap-2">
                View All Courses
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            label="Why EduSphere"
            title="Why Choose EduSphere Music?"
            description="We provide the best music learning experience with features that help you master your instrument."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl glass-card-hover p-6 transition-all duration-300"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-100 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                  <feature.icon className="h-6 w-6 bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent" />
                </div>
                <h3 className="text-base font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-b from-purple-50/30 via-violet-50/20 to-indigo-50/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            label="Testimonials"
            title="What Our Music Students Say"
            description="Join thousands of successful musicians who achieved their musical goals with EduSphere."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-600 px-8 py-16 text-center md:px-16 md:py-20 shadow-2xl">
            <div className="absolute inset-0 -z-0">
              <div className="absolute top-0 left-0 h-64 w-64 rounded-full bg-white/10 blur-3xl floating-blob" />
              <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-white/5 blur-3xl floating-blob animation-delay-400" />
            </div>
            <div className="relative z-10">
              <h2 className="text-balance text-3xl font-bold text-white md:text-4xl">
                Start Your Musical Journey Today
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-pretty text-white/90">
                Join over 250,000 music students and get unlimited access to
                world-class music courses. Your musical dreams start here.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/courses">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-white text-indigo-600 hover:bg-white/90 shadow-xl hover:scale-105"
                  >
                    Browse Music Courses
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 bg-transparent backdrop-blur-sm"
                  >
                    Become a Music Instructor
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
    </PublicLayout>
  )
}
