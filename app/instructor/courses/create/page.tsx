'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Plus, X, Upload, Play, Check } from 'lucide-react'

const steps = [
  { id: 1, title: 'Basic Info', description: 'Course title and details' },
  { id: 2, title: 'Curriculum', description: 'Add sections and lectures' },
  { id: 3, title: 'Preview', description: 'Review and publish' },
]

export default function CreateCoursePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [sections, setSections] = useState([
    { id: 1, title: 'Introduction', lectures: [] },
  ])

  const addSection = () => {
    setSections([...sections, { id: sections.length + 1, title: '', lectures: [] }])
  }

  const addLecture = (sectionId: number) => {
    setSections(sections.map(section =>
      section.id === sectionId
        ? { ...section, lectures: [...section.lectures, { id: Date.now(), title: '', duration: '' }] }
        : section
    ))
  }

  const progress = (currentStep / steps.length) * 100

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Create New Course</h1>
        <p className="text-muted-foreground">
          Build your course step by step
        </p>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      currentStep >= step.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`text-sm font-medium ${currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 transition-all ${
                      currentStep > step.id ? 'bg-indigo-600' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Step 1: Basic Info */}
      {currentStep === 1 && (
        <Card className="animate-slide-in">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Provide essential details about your course</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Course Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Complete Web Development Bootcamp"
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subtitle">Subtitle *</Label>
              <Input
                id="subtitle"
                placeholder="A brief description of what students will learn"
                className="h-11"
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select>
                  <SelectTrigger id="category" className="h-11">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Web Development</SelectItem>
                    <SelectItem value="data">Data Science</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                    <SelectItem value="design">Design</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="level">Level *</Label>
                <Select>
                  <SelectTrigger id="level" className="h-11">
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                    <SelectItem value="all">All Levels</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="language">Language *</Label>
                <Select>
                  <SelectTrigger id="language" className="h-11">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (USD) *</Label>
                <Input
                  id="price"
                  type="number"
                  placeholder="19.99"
                  className="h-11"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Course Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe what students will learn in this course..."
                className="min-h-[120px]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                onClick={() => setCurrentStep(2)}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                Next: Curriculum
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Curriculum */}
      {currentStep === 2 && (
        <Card className="animate-slide-in">
          <CardHeader>
            <CardTitle>Course Curriculum</CardTitle>
            <CardDescription>Organize your course into sections and lectures</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {sections.map((section, sectionIndex) => (
              <Card key={section.id} className="border-2">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Section title (e.g., Introduction)"
                      defaultValue={section.title}
                      className="flex-1"
                    />
                    {sections.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSections(sections.filter(s => s.id !== section.id))}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {section.lectures.map((lecture) => (
                    <div key={lecture.id} className="flex items-center gap-2 p-3 border rounded-lg">
                      <Play className="h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Lecture title"
                        defaultValue={lecture.title}
                        className="flex-1"
                      />
                      <Input
                        type="text"
                        placeholder="Duration (e.g., 10:30)"
                        defaultValue={lecture.duration}
                        className="w-32"
                      />
                      <div className="border-2 border-dashed rounded-lg p-4 flex items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors">
                        <Upload className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          setSections(sections.map(s =>
                            s.id === section.id
                              ? { ...s, lectures: s.lectures.filter(l => l.id !== lecture.id) }
                              : s
                          ))
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    onClick={() => addLecture(section.id)}
                    className="w-full"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Lecture
                  </Button>
                </CardContent>
              </Card>
            ))}
            <Button
              variant="outline"
              onClick={addSection}
              className="w-full"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Section
            </Button>
            <div className="flex justify-between gap-2 pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(1)}
              >
                Previous
              </Button>
              <Button
                onClick={() => setCurrentStep(3)}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                Next: Preview
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Preview */}
      {currentStep === 3 && (
        <Card className="animate-slide-in">
          <CardHeader>
            <CardTitle>Course Preview</CardTitle>
            <CardDescription>Review your course before publishing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-6 border-2 border-dashed rounded-lg text-center">
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-2">
                Upload course thumbnail image
              </p>
              <Button variant="outline">Choose File</Button>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Course Summary</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">Sections:</span> {sections.length}</p>
                  <p><span className="text-muted-foreground">Total Lectures:</span> {sections.reduce((acc, s) => acc + s.lectures.length, 0)}</p>
                </div>
              </div>
            </div>
            <div className="flex justify-between gap-2 pt-4 border-t">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(2)}
              >
                Previous
              </Button>
              <Button
                className="bg-indigo-600 hover:bg-indigo-700"
                onClick={() => alert('Course created successfully!')}
              >
                Publish Course
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
