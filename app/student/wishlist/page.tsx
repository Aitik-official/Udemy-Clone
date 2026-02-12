'use client'

import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Heart, Star, Clock, BookOpen, ShoppingCart } from 'lucide-react'
import { wishlistCourses } from '@/lib/student-data'

export default function WishlistPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
        <p className="text-muted-foreground">
          Courses you've saved for later
        </p>
      </div>

      {wishlistCourses.length === 0 ? (
        <Card className="p-12 text-center">
          <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
          <p className="text-muted-foreground mb-4">
            Start adding courses you're interested in!
          </p>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            Browse Courses
          </Button>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {wishlistCourses.map((course, index) => (
            <Card
              key={course.id}
              className="group transition-all hover:shadow-xl hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="h-20 w-20 text-indigo-300 group-hover:scale-110 transition-transform" />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white"
                >
                  <Heart className="h-5 w-5 fill-red-500 text-red-500" />
                </Button>
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs">{course.instructorAvatar}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm">{course.instructor}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{course.rating}</span>
                      <span className="text-muted-foreground">({course.reviews.toLocaleString()})</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-3 w-3" />
                      <span>{course.lessons} lessons</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <div>
                      <span className="text-2xl font-bold">${course.price}</span>
                      <span className="text-sm text-muted-foreground line-through ml-2">
                        ${course.originalPrice}
                      </span>
                    </div>
                    <Button className="bg-indigo-600 hover:bg-indigo-700" size="sm">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Enroll
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
