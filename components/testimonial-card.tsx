import Image from "next/image"
import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Testimonial } from "@/lib/data"
import { cn } from "@/lib/utils"

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="rounded-2xl glass-card-hover p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <Quote className="h-8 w-8 text-primary/20" />
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {testimonial.content}
      </p>
      <div className="mt-4 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-3.5 w-3.5",
              i < testimonial.rating
                ? "fill-amber-400 text-amber-400"
                : "fill-muted text-muted"
            )}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Avatar className="h-10 w-10">
          {testimonial.avatarImage ? (
            <AvatarImage src={testimonial.avatarImage} alt={testimonial.name} />
          ) : null}
          <AvatarFallback className="bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-700 text-xs font-semibold">
            {testimonial.avatar}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-semibold text-card-foreground">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
        </div>
      </div>
    </div>
  )
}
