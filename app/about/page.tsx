import Link from "next/link"
import {
  Users,
  BookOpen,
  Globe,
  Award,
  ArrowRight,
  Target,
  Lightbulb,
  Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { SectionHeading } from "@/components/section-heading"
import { PublicLayout } from "@/components/public-layout"
import { teamMembers } from "@/lib/data"

const impactStats = [
  { label: "Music Students", value: "250,000+", icon: Users },
  { label: "Expert Musicians", value: "500+", icon: Award },
  { label: "Music Courses", value: "1,200+", icon: BookOpen },
  { label: "Countries", value: "120+", icon: Globe },
]

const values = [
  {
    title: "Accessible Music Education",
    description:
      "We believe quality music education should be available to everyone, regardless of their background or location.",
    icon: Globe,
  },
  {
    title: "Innovation First",
    description:
      "We continuously push the boundaries of online music learning with cutting-edge technology and teaching methods.",
    icon: Lightbulb,
  },
  {
    title: "Community Driven",
    description:
      "Our vibrant community of musicians and instructors creates a supportive environment for musical growth.",
    icon: Heart,
  },
  {
    title: "Results Oriented",
    description:
      "Every course is designed with clear learning outcomes to ensure measurable musical progress and achievement.",
    icon: Target,
  },
]

export default function AboutPage() {
  return (
    <PublicLayout>
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1 text-xs font-semibold text-accent-foreground">
              About EduSphere
            </span>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Empowering the{" "}
              <span className="text-primary">Next Generation</span> of Musicians
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              We are on a mission to democratize music education and make world-class
              music learning accessible to everyone, everywhere. Founded in 2020,
              EduSphere Music has grown into a global platform trusted by thousands of musicians.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="border-y bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="mb-2 inline-block rounded-full bg-accent px-4 py-1 text-xs font-semibold text-accent-foreground">
                Our Mission
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Who We Are
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                EduSphere Music was born from a simple belief: that music education is the
                most powerful tool for personal growth and expression. We connect passionate musicians with
                expert instructors from around the world, creating an ecosystem
                where musical knowledge flows freely.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Our platform hosts over 1,200 music courses across all major
                instruments, from piano and guitar to drums, vocals, and music theory.
                Every course is crafted with care by professional musicians to
                deliver real, practical musical skills.
              </p>
              <Link href="/courses" className="mt-6 inline-flex">
                <Button className="gap-2">
                  Explore Music Courses
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl bg-primary/10 p-8 flex items-center justify-center aspect-square">
                    <BookOpen className="h-16 w-16 text-primary" />
                  </div>
                  <div className="rounded-2xl bg-accent p-8 flex items-center justify-center">
                    <Globe className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <div className="flex flex-col gap-4 pt-8">
                  <div className="rounded-2xl bg-accent p-8 flex items-center justify-center">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <div className="rounded-2xl bg-primary/10 p-8 flex items-center justify-center aspect-square">
                    <Award className="h-16 w-16 text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            label="Our Impact"
            title="Making a Difference Worldwide"
            description="Our numbers speak for themselves. Here is how EduSphere Music is transforming music education globally."
          />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {impactStats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent group-hover:bg-primary/10 transition-colors">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-2xl font-bold text-card-foreground md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            label="Our Values"
            title="What Drives Us Forward"
            description="Our core values shape everything we do and how we serve our community."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="group rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent group-hover:bg-primary/10 transition-colors">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-base font-semibold text-card-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            label="Our Team"
            title="Meet the People Behind EduSphere Music"
            description="A passionate team of musicians and educators dedicated to transforming online music education."
          />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="group flex flex-col items-center rounded-2xl border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
                <h3 className="mt-4 text-base font-semibold text-card-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center md:px-16 md:py-20">
            <div className="absolute inset-0 -z-0">
              <div className="absolute top-0 left-0 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
              <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary-foreground/5 blur-3xl" />
            </div>
            <div className="relative z-10">
              <h2 className="text-balance text-3xl font-bold text-primary-foreground md:text-4xl">
                Want to Become a Music Instructor?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-pretty text-primary-foreground/80">
                Share your musical expertise with thousands of students worldwide. Join
                our community of music instructors and start making an impact today.
              </p>
              <div className="mt-8">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-lg"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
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
