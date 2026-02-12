'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  BookOpen,
  PlusCircle,
  Users,
  FileText,
  Star,
  DollarSign,
  CreditCard,
  MessageSquare,
  User,
  LogOut,
  GraduationCap,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    href: '/instructor',
  },
  {
    title: 'My Courses',
    icon: BookOpen,
    href: '/instructor/courses',
  },
  {
    title: 'Create Course',
    icon: PlusCircle,
    href: '/instructor/courses/create',
  },
  {
    title: 'Students',
    icon: Users,
    href: '/instructor/students',
  },
  {
    title: 'Assignments',
    icon: FileText,
    href: '/instructor/assignments',
  },
  {
    title: 'Reviews',
    icon: Star,
    href: '/instructor/reviews',
  },
  {
    title: 'Earnings',
    icon: DollarSign,
    href: '/instructor/earnings',
  },
  {
    title: 'Payouts',
    icon: CreditCard,
    href: '/instructor/payouts',
  },
  {
    title: 'Messages',
    icon: MessageSquare,
    href: '/instructor/messages',
  },
  {
    title: 'Profile',
    icon: User,
    href: '/instructor/profile',
  },
]

export function InstructorSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/instructor">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <GraduationCap className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">EduSphere</span>
                  <span className="truncate text-xs text-sidebar-foreground/70">Instructor Portal</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href || (item.href !== '/instructor' && pathname?.startsWith(item.href))}
                    tooltip={item.title}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Logout">
              <button className="w-full">
                <LogOut />
                <span>Logout</span>
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
