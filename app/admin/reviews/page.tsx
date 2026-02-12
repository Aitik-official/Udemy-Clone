"use client"

import { Star, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { reviews } from "@/lib/admin-data"

export default function ReviewsPage() {
  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reviews</h1>
        <p className="text-sm text-muted-foreground">Monitor and manage course reviews</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border shadow-sm rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
              <Star className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">4.3</p>
              <p className="text-xs text-muted-foreground">Avg Rating</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
              <Star className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{reviews.length}</p>
              <p className="text-xs text-muted-foreground">Total Reviews</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <Star className="h-5 w-5 text-emerald-600 fill-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">
                {reviews.filter((r) => r.rating === 5).length}
              </p>
              <p className="text-xs text-muted-foreground">5-Star Reviews</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reviews List */}
      <Card className="border shadow-sm rounded-2xl">
        <CardHeader>
          <CardTitle className="text-base font-semibold">All Reviews</CardTitle>
          <CardDescription>Recent reviews from students</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex items-start justify-between gap-4 rounded-xl border p-4 transition-shadow hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <Avatar className="h-10 w-10 mt-0.5">
                    <AvatarFallback className="bg-accent text-accent-foreground text-xs font-semibold">
                      {review.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-foreground">{review.student}</p>
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "h-3.5 w-3.5",
                              i < review.rating
                                ? "fill-amber-400 text-amber-400"
                                : "fill-muted text-muted"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{review.course}</p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">{review.comment}</p>
                    <p className="mt-1.5 text-xs text-muted-foreground">{review.date}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 shrink-0 rounded-lg text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
