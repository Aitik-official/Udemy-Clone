'use client'

import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar'
import { InstructorSidebar } from '@/components/instructor-sidebar'
import { InstructorHeader } from '@/components/instructor-header'

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <InstructorSidebar />
      <SidebarInset>
        <InstructorHeader />
        <div className="flex flex-1 flex-col gap-4 p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
