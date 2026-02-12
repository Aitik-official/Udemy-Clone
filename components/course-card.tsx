import Link from "next/link"
import Image from "next/image"
import { Star, Clock, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Course } from "@/lib/data"
import { cn } from "@/lib/utils"

export function CourseCard({ course, className }: { course: Course; className?: string }) {
  const discount = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  )

  return (
    <Link href={`/courses/${course.slug}`} className={cn("group block", className)}>
      <div className="overflow-hidden rounded-2xl glass-card-hover transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.3)]">
        <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-100 group-hover:scale-105 transition-transform duration-500">
          {course.thumbnail ? (
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-500/20 via-violet-500/20 to-purple-500/20">
              <span className="text-sm font-medium text-indigo-700">{course.category}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {course.bestseller && (
            <Badge className="absolute left-3 top-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 border-0 shadow-lg z-10">
              Bestseller
            </Badge>
          )}
          <div className="absolute inset-0 flex items-end justify-center p-4 opacity-0 transition-all duration-300 group-hover:opacity-100">
            <Button size="sm" className="w-full translate-y-2 transition-transform duration-300 group-hover:translate-y-0 z-10">
              Preview Course
            </Button>
          </div>
        </div>

        <div className="p-4">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-card-foreground group-hover:text-primary transition-colors">
            {course.title}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">{course.instructor}</p>

          <div className="mt-2 flex items-center gap-1">
            <span className="text-sm font-bold text-amber-500">{course.rating}</span>
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < Math.floor(course.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-muted text-muted"
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              ({course.reviews.toLocaleString()})
            </span>
          </div>

          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {course.students.toLocaleString()}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="text-lg font-bold gradient-text">${course.price}</span>
            <span className="text-sm text-muted-foreground line-through">
              ${course.originalPrice}
            </span>
            <Badge variant="secondary" className="text-xs bg-gradient-to-r from-indigo-100 to-violet-100 text-indigo-700 border-0">
              {discount}% off
            </Badge>
          </div>
        </div>
      </div>
    </Link>
  )
}
