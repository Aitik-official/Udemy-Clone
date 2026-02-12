"use client"

import { useState } from "react"
import { FileText, Home, Info, Phone, LayoutGrid, Save, Eye } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

const pages = [
  { id: "homepage", label: "Homepage", icon: Home, status: "Published" },
  { id: "about", label: "About", icon: Info, status: "Published" },
  { id: "contact", label: "Contact", icon: Phone, status: "Published" },
  { id: "footer", label: "Footer", icon: LayoutGrid, status: "Published" },
]

export default function CMSPage() {
  const [activeTab, setActiveTab] = useState("homepage")

  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">CMS / Pages</h1>
        <p className="text-sm text-muted-foreground">Edit your website content and page sections</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="rounded-xl flex-wrap h-auto gap-1 p-1">
          {pages.map((page) => (
            <TabsTrigger key={page.id} value={page.id} className="rounded-lg gap-2">
              <page.icon className="h-4 w-4" />
              {page.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="homepage" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-semibold">Homepage</CardTitle>
                  <CardDescription>Edit hero section, stats, and featured content</CardDescription>
                </div>
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">Published</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div>
                <Label htmlFor="heroTitle">Hero Title</Label>
                <Input id="heroTitle" defaultValue="Upgrade Your Skills with World-Class Courses" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                <Textarea id="heroSubtitle" defaultValue="Master in-demand skills with expert-led courses. From web development to data science, advance your career with hands-on learning." rows={3} className="mt-1.5 resize-none" />
              </div>
              <div>
                <Label htmlFor="heroCta">CTA Button Text</Label>
                <Input id="heroCta" defaultValue="Explore Courses" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="trustedBy">Trusted By (comma separated)</Label>
                <Input id="trustedBy" defaultValue="Google, Microsoft, Amazon, Meta, Netflix, Spotify" className="mt-1.5" />
              </div>
              <div className="flex gap-3">
                <Button className="gap-2 rounded-xl"><Save className="h-4 w-4" />Save Changes</Button>
                <Button variant="outline" className="gap-2 rounded-xl"><Eye className="h-4 w-4" />Preview</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="about" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-semibold">About Page</CardTitle>
                  <CardDescription>Edit mission, vision, and team section</CardDescription>
                </div>
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">Published</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div>
                <Label htmlFor="aboutTitle">Page Title</Label>
                <Input id="aboutTitle" defaultValue="Empowering the Next Generation of Learners" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="mission">Mission Statement</Label>
                <Textarea id="mission" defaultValue="We are on a mission to democratize education and make world-class learning accessible to everyone, everywhere." rows={3} className="mt-1.5 resize-none" />
              </div>
              <div>
                <Label htmlFor="aboutDescription">Description</Label>
                <Textarea id="aboutDescription" defaultValue="EduSphere was born from a simple belief: that education is the most powerful tool for change." rows={4} className="mt-1.5 resize-none" />
              </div>
              <div className="flex gap-3">
                <Button className="gap-2 rounded-xl"><Save className="h-4 w-4" />Save Changes</Button>
                <Button variant="outline" className="gap-2 rounded-xl"><Eye className="h-4 w-4" />Preview</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-semibold">Contact Page</CardTitle>
                  <CardDescription>Edit contact information and form settings</CardDescription>
                </div>
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">Published</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="email">Support Email</Label>
                  <Input id="email" defaultValue="support@edusphere.com" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" defaultValue="+1 (555) 123-4567" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="address">Office Address</Label>
                  <Input id="address" defaultValue="123 Learning Lane, San Francisco, CA" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="hours">Business Hours</Label>
                  <Input id="hours" defaultValue="Mon-Fri, 9am-6pm EST" className="mt-1.5" />
                </div>
              </div>
              <div className="flex gap-3">
                <Button className="gap-2 rounded-xl"><Save className="h-4 w-4" />Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="footer" className="mt-4">
          <Card className="border shadow-sm rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base font-semibold">Footer</CardTitle>
                  <CardDescription>Edit footer content, links, and social media</CardDescription>
                </div>
                <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">Published</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div>
                <Label htmlFor="footerDescription">Footer Description</Label>
                <Textarea id="footerDescription" defaultValue="Empowering learners worldwide with expert-led courses and hands-on projects." rows={3} className="mt-1.5 resize-none" />
              </div>
              <div>
                <Label htmlFor="copyright">Copyright Text</Label>
                <Input id="copyright" defaultValue="2026 EduSphere. All rights reserved." className="mt-1.5" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="twitter">Twitter URL</Label>
                  <Input id="twitter" defaultValue="https://twitter.com/edusphere" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="linkedin">LinkedIn URL</Label>
                  <Input id="linkedin" defaultValue="https://linkedin.com/company/edusphere" className="mt-1.5" />
                </div>
              </div>
              <div className="flex gap-3">
                <Button className="gap-2 rounded-xl"><Save className="h-4 w-4" />Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
