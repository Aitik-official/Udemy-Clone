"use client"

import { useState } from "react"
import { Search, Check, X, DollarSign, BookOpen, Star, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { adminUsers } from "@/lib/admin-data"

const instructors = adminUsers.filter((u) => u.role === "Instructor")
const pendingInstructors = instructors.filter((u) => u.status === "Pending")
const activeInstructors = instructors.filter((u) => u.status === "Active")

export default function InstructorsPage() {
  const [search, setSearch] = useState("")

  const filteredActive = activeInstructors.filter(
    (i) => search === "" || i.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Instructors</h1>
        <p className="text-sm text-muted-foreground">Manage instructors and review applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card className="border shadow-sm rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{instructors.length}</p>
              <p className="text-xs text-muted-foreground">Total Instructors</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
              <Star className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">4.7</p>
              <p className="text-xs text-muted-foreground">Avg Rating</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <DollarSign className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">$96.2K</p>
              <p className="text-xs text-muted-foreground">Total Earnings</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm rounded-2xl">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">25</p>
              <p className="text-xs text-muted-foreground">Total Courses</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="rounded-xl">
          <TabsTrigger value="active" className="rounded-lg">
            Active ({activeInstructors.length})
          </TabsTrigger>
          <TabsTrigger value="pending" className="rounded-lg">
            Pending ({pendingInstructors.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader className="pb-4">
              <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search instructors..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 rounded-xl bg-muted/50 border-0"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredActive.map((instructor) => (
                  <div
                    key={instructor.id}
                    className="flex flex-col gap-4 rounded-xl border p-5 transition-shadow hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-11 w-11">
                        <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                          {instructor.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{instructor.name}</p>
                        <p className="text-xs text-muted-foreground">{instructor.email}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="rounded-lg bg-muted/50 p-2.5">
                        <p className="text-lg font-bold text-foreground">{instructor.courses}</p>
                        <p className="text-[11px] text-muted-foreground">Courses</p>
                      </div>
                      <div className="rounded-lg bg-muted/50 p-2.5">
                        <p className="text-lg font-bold text-foreground">
                          ${(instructor.earnings ?? 0).toLocaleString()}
                        </p>
                        <p className="text-[11px] text-muted-foreground">Earnings</p>
                      </div>
                    </div>
                    <div>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Performance</span>
                        <span className="font-medium text-foreground">
                          {Math.min(100, Math.round(((instructor.earnings ?? 0) / 50000) * 100))}%
                        </span>
                      </div>
                      <Progress
                        value={Math.min(100, Math.round(((instructor.earnings ?? 0) / 50000) * 100))}
                        className="h-1.5"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pending" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Pending Applications</CardTitle>
              <CardDescription>Review and approve new instructor requests</CardDescription>
            </CardHeader>
            <CardContent>
              {pendingInstructors.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {pendingInstructors.map((instructor) => (
                    <div
                      key={instructor.id}
                      className="flex items-center justify-between rounded-xl border p-4"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-amber-50 text-amber-700 text-xs font-semibold">
                            {instructor.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{instructor.name}</p>
                          <p className="text-xs text-muted-foreground">{instructor.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" className="gap-1.5 rounded-lg h-8">
                          <Check className="h-3.5 w-3.5" />
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="gap-1.5 rounded-lg h-8 text-destructive hover:text-destructive">
                          <X className="h-3.5 w-3.5" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No pending applications
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
