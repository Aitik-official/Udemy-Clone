'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Play, CheckCircle2, Circle, Clock, Download, MessageSquare, FileText, Star } from 'lucide-react'
import { courseLessons } from '@/lib/student-data'

export default function CoursePlayerPage({ params }: { params: { slug: string } }) {
  const [selectedLesson, setSelectedLesson] = useState('l10')
  const [completedLessons, setCompletedLessons] = useState<string[]>(['l1', 'l2', 'l3', 'l4', 'l5', 'l6'])

  const toggleLessonComplete = (lessonId: string) => {
    setCompletedLessons(prev =>
      prev.includes(lessonId)
        ? prev.filter(id => id !== lessonId)
        : [...prev, lessonId]
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Video Player Area */}
      <Card className="overflow-hidden">
        <div className="relative aspect-video w-full bg-gradient-to-br from-indigo-900 via-violet-900 to-purple-900">
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              size="lg"
              className="h-20 w-20 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-2 border-white/30"
            >
              <Play className="h-10 w-10" />
            </Button>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center justify-between text-white mb-2">
              <h2 className="text-xl font-semibold">Scales & Arpeggios Practice</h2>
              <Badge variant="secondary" className="bg-white/20 text-white">
                Lesson 10
              </Badge>
            </div>
            <Progress value={65} className="h-2" />
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Info */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">Complete Piano Mastery: From Beginner to Advanced</CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">SM</AvatarFallback>
                      </Avatar>
                      <span>Prof. Sarah Mitchell</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">4.9</span>
                      <span className="text-muted-foreground">(12,450)</span>
                    </div>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge>Piano</Badge>
                <Badge variant="outline">Beginner</Badge>
                <Badge variant="outline">45 hours</Badge>
                <Badge variant="outline">320 lessons</Badge>
              </div>
              <p className="text-muted-foreground">
                Master the piano from scratch! Learn proper technique, music theory, sight-reading, and play beautiful pieces from classical to modern.
              </p>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="qa">Q&A</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>About this course</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    This comprehensive course will take you from a complete beginner to a confident pianist.
                    You'll learn proper piano technique, music theory, and play beautiful pieces from classical to modern.
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold">What you'll learn:</h4>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      <li>Master proper piano technique and posture</li>
                      <li>Read and understand music notation</li>
                      <li>Play scales, chords, and arpeggios</li>
                      <li>Perform classical and modern pieces</li>
                      <li>Develop sight-reading and performance skills</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="qa" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Questions & Answers</CardTitle>
                  <CardDescription>Ask questions and get help from instructors and peers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-start gap-3 mb-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm">John Doe</span>
                            <span className="text-xs text-muted-foreground">2 hours ago</span>
                          </div>
                          <p className="text-sm mb-2">
                            How do I improve my finger dexterity for faster playing?
                          </p>
                          <Button variant="ghost" size="sm">
                            <MessageSquare className="mr-2 h-3 w-3" />
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-start gap-3 mb-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>SM</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm">Prof. Sarah Mitchell</span>
                            <span className="text-xs text-muted-foreground">1 hour ago</span>
                          </div>
                          <p className="text-sm mb-2">
                            Great question! Finger dexterity comes with consistent practice. I recommend daily finger exercises and scales.
                            We'll cover advanced finger techniques in the Intermediate Techniques section.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <textarea
                      placeholder="Ask a question..."
                      className="w-full min-h-[100px] p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <Button className="mt-2 bg-indigo-600 hover:bg-indigo-700">
                      Post Question
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="resources" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Course Resources</CardTitle>
                  <CardDescription>Downloadable materials and resources</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: 'Music Notation Guide', type: 'PDF', size: '3.2 MB' },
                      { name: 'Piano Scales Practice Sheet', type: 'PDF', size: '2.1 MB' },
                      { name: 'Finger Exercises Guide', type: 'PDF', size: '1.5 MB' },
                    ].map((resource, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">{resource.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {resource.type} • {resource.size}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Playlist Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="text-lg">Course Content</CardTitle>
              <CardDescription>
                <div className="flex items-center justify-between mt-2">
                  <span>65% Complete</span>
                  <span className="text-xs">6 of 9 lessons</span>
                </div>
                <Progress value={65} className="mt-2 h-2" />
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-[600px] overflow-y-auto">
                {courseLessons.map((section, sectionIndex) => (
                  <div key={section.id} className="border-b last:border-b-0">
                    <div className="px-4 py-3 bg-muted/50 font-semibold text-sm">
                      {section.section}
                    </div>
                    <div className="divide-y">
                      {section.lessons.map((lesson) => {
                        const isCompleted = completedLessons.includes(lesson.id)
                        const isCurrent = lesson.id === selectedLesson
                        return (
                          <div
                            key={lesson.id}
                            className={`px-4 py-3 cursor-pointer transition-colors hover:bg-muted/50 ${
                              isCurrent ? 'bg-indigo-50 dark:bg-indigo-950/20 border-l-2 border-indigo-600' : ''
                            }`}
                            onClick={() => setSelectedLesson(lesson.id)}
                          >
                            <div className="flex items-start gap-3">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  toggleLessonComplete(lesson.id)
                                }}
                                className="mt-0.5"
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                                ) : (
                                  <Circle className="h-5 w-5 text-muted-foreground" />
                                )}
                              </button>
                              <div className="flex-1 min-w-0">
                                <p className={`text-sm ${isCurrent ? 'font-semibold' : ''} ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
                                  {lesson.title}
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Clock className="h-3 w-3 text-muted-foreground" />
                                  <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                                </div>
                              </div>
                              {isCurrent && (
                                <Play className="h-4 w-4 text-indigo-600 flex-shrink-0" />
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
