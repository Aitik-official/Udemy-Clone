import Link from "next/link"
import {
  Code,
  BarChart3,
  Briefcase,
  Palette,
  Megaphone,
  Camera,
  Music,
  Heart,
} from "lucide-react"
import type { Category } from "@/lib/data"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Code,
  BarChart3,
  Briefcase,
  Palette,
  Megaphone,
  Camera,
  Music,
  Heart,
}

export function CategoryCard({ category }: { category: Category }) {
  const Icon = iconMap[category.icon] || Code

  return (
    <Link href={`/courses?category=${encodeURIComponent(category.name)}`}>
      <div className="group flex flex-col items-center gap-3 rounded-2xl glass-card-hover p-6 text-center transition-all duration-300">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-100 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
          <Icon className="h-7 w-7 bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-card-foreground">{category.name}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{category.courses} courses</p>
        </div>
      </div>
    </Link>
  )
}
