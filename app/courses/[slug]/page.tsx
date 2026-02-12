"use client"

import { use } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Star,
  Clock,
  Users,
  BookOpen,
  BarChart3,
  Globe,
  Award,
  Play,
  Lock,
  CheckCircle,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { PublicLayout } from "@/components/public-layout"
import { courses, courseCurriculum } from "@/lib/data"
import { cn } from "@/lib/utils"

const learningPoints = [
  "Play beautiful pieces from classical to modern",
  "Master proper piano technique and posture",
  "Read and understand music notation",
  "Develop finger strength and dexterity",
  "Understand music theory and harmony",
  "Perform with confidence and expression",
]

const requirements = [
  "Access to a piano or keyboard (88 keys recommended)",
  "Dedication to practice regularly",
  "Willingness to learn and improve",
]

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = use(params)
  const course = courses.find((c) => c.slug === slug)

  if (!course) {
    notFound()
  }

  const discount = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  )

  const totalLessons = courseCurriculum.reduce(
    (acc, section) => acc + section.lessons.length,
    0
  )

  return (
    <PublicLayout>
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero Banner */}
      <div className="bg-foreground/[0.03] border-b">
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
          <Link
            href="/courses"
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Courses
          </Link>

          <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
            {/* Left Content */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="secondary" className="bg-accent text-accent-foreground">
                  {course.category}
                </Badge>
                {course.bestseller && (
                  <Badge className="bg-amber-500 text-white hover:bg-amber-500 border-0">
                    Bestseller
                  </Badge>
                )}
                <Badge variant="outline">{course.level}</Badge>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl">
                {course.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {course.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-amber-500">{course.rating}</span>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-4 w-4",
                          i < Math.floor(course.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "fill-muted text-muted"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({course.reviews.toLocaleString()} reviews)
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {course.students.toLocaleString()} students
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                    {course.instructorAvatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Created by{" "}
                    <span className="font-medium text-foreground">
                      {course.instructor}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {course.duration} total
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  {course.lessons} lessons
                </span>
                <span className="flex items-center gap-1.5">
                  <BarChart3 className="h-4 w-4" />
                  {course.level}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4" />
                  English
                </span>
              </div>
            </div>

            {/* Right Sticky Card */}
            <div className="w-full lg:w-[380px] shrink-0">
              <div className="sticky top-24 rounded-2xl border bg-card p-6 shadow-lg">
                <div className="relative aspect-video rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-100">
                  {course.thumbnail ? (
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      fill
                      className="object-cover"
                      sizes="380px"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <Play className="h-8 w-8 text-primary ml-1" />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/10 transition-colors cursor-pointer">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm hover:scale-110 transition-transform">
                      <Play className="h-8 w-8 text-primary ml-1" />
                    </div>
                  </div>
                </div>

                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-bold text-card-foreground">
                    ${course.price}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    ${course.originalPrice}
                  </span>
                  <Badge className="bg-accent text-accent-foreground border-0">
                    {discount}% off
                  </Badge>
                </div>

                <p className="mb-4 text-xs text-destructive font-medium">
                  Sale ends in 2 days!
                </p>

                <div className="flex flex-col gap-3">
                  <Link href={`/checkout?course=${course.slug}`}>
                    <Button size="lg" className="w-full text-base">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Buy Now
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" className="w-full">
                    Add to Cart
                  </Button>
                </div>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  30-day money-back guarantee
                </p>

                <Separator className="my-4" />

                <div className="flex flex-col gap-2 text-sm">
                  <p className="font-semibold text-card-foreground">This course includes:</p>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Play className="h-4 w-4 text-primary" />
                    {course.duration} on-demand video
                  </span>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <BookOpen className="h-4 w-4 text-primary" />
                    {course.lessons} downloadable resources
                  </span>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="h-4 w-4 text-primary" />
                    Full lifetime access
                  </span>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Award className="h-4 w-4 text-primary" />
                    Certificate of completion
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="max-w-3xl">
          {/* What you'll learn */}
          <section className="mb-12">
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              What you will learn
            </h2>
            <div className="rounded-2xl border bg-card p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {learningPoints.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm text-card-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Requirements */}
          <section className="mb-12">
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              Requirements
            </h2>
            <ul className="flex flex-col gap-2">
              {requirements.map((req) => (
                <li key={req} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {req}
                </li>
              ))}
            </ul>
          </section>

          {/* Curriculum */}
          <section className="mb-12">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                Course Curriculum
              </h2>
              <span className="text-sm text-muted-foreground">
                {courseCurriculum.length} sections &middot; {totalLessons} lessons
              </span>
            </div>
            <Accordion type="multiple" defaultValue={["section-0"]} className="rounded-2xl border bg-card overflow-hidden">
              {courseCurriculum.map((section, sIndex) => (
                <AccordionItem key={sIndex} value={`section-${sIndex}`} className="border-b last:border-b-0">
                  <AccordionTrigger className="px-6 py-4 text-sm font-semibold text-card-foreground hover:no-underline hover:bg-muted/50">
                    <div className="flex items-center gap-3 text-left">
                      <span>{section.section}</span>
                      <span className="text-xs font-normal text-muted-foreground">
                        {section.lessons.length} lessons
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-0">
                    {section.lessons.map((lesson, lIndex) => (
                      <div
                        key={lIndex}
                        className="flex items-center justify-between border-t px-6 py-3"
                      >
                        <div className="flex items-center gap-3">
                          {lesson.free ? (
                            <Play className="h-4 w-4 text-primary" />
                          ) : (
                            <Lock className="h-4 w-4 text-muted-foreground" />
                          )}
                          <span className="text-sm text-card-foreground">
                            {lesson.title}
                          </span>
                          {lesson.free && (
                            <Badge variant="secondary" className="text-xs bg-accent text-accent-foreground">
                              Preview
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {lesson.duration}
                        </span>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Instructor */}
          <section>
            <h2 className="mb-6 text-2xl font-bold text-foreground">
              About the Instructor
            </h2>
            <div className="rounded-2xl border bg-card p-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                    {course.instructorAvatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground">
                    {course.instructor}
                  </h3>
                  <p className="text-sm text-muted-foreground">Senior Instructor</p>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-amber-400" />
                      4.7 Instructor Rating
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {(course.students * 3).toLocaleString()} Students
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      12 Courses
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    A passionate educator with years of industry experience.
                    Dedicated to making complex topics accessible and
                    enjoyable for students of all levels.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
    </PublicLayout>
  )
}
