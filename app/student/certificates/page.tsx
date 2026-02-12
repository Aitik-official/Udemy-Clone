'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Award, Download, Calendar } from 'lucide-react'
import { certificates } from '@/lib/student-data'

export default function CertificatesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Certificates</h1>
        <p className="text-muted-foreground">
          Download your course completion certificates
        </p>
      </div>

      {certificates.length === 0 ? (
        <Card className="p-12 text-center">
          <Award className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">No certificates yet</h3>
          <p className="text-muted-foreground mb-4">
            Complete courses to earn certificates!
          </p>
          <Button className="bg-indigo-600 hover:bg-indigo-700">
            Browse Courses
          </Button>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <Card
              key={certificate.id}
              className="group transition-all hover:shadow-xl hover:-translate-y-2 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 p-8 text-white">
                <div className="absolute top-4 right-4">
                  <Award className="h-16 w-16 opacity-20" />
                </div>
                <div className="relative z-10">
                  <Award className="h-12 w-12 mb-4" />
                  <h3 className="text-xl font-bold mb-2 line-clamp-2">
                    Certificate of Completion
                  </h3>
                  <p className="text-indigo-100 text-sm line-clamp-2">
                    {certificate.courseTitle}
                  </p>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-2">{certificate.courseTitle}</CardTitle>
                <CardDescription>
                  Instructor: {certificate.instructor}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Completed on {new Date(certificate.completedDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  <Button
                    className="w-full bg-indigo-600 hover:bg-indigo-700"
                    onClick={() => {
                      // In a real app, this would download the certificate
                      alert('Certificate download would start here')
                    }}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Certificate
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
