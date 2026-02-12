export interface AdminUser {
  id: string
  name: string
  email: string
  role: "Admin" | "Instructor" | "Student"
  status: "Active" | "Suspended" | "Pending"
  joinedDate: string
  avatar: string
  courses?: number
  earnings?: number
  enrolled?: number
}

export interface AdminCourse {
  id: string
  title: string
  instructor: string
  price: number
  status: "Published" | "Draft" | "Under Review"
  students: number
  rating: number
  revenue: number
  thumbnail: string
  category: string
  createdDate: string
}

export interface Transaction {
  id: string
  orderId: string
  student: string
  course: string
  amount: number
  status: "Completed" | "Pending" | "Refunded" | "Failed"
  date: string
  paymentMethod: string
}

export interface Review {
  id: string
  student: string
  course: string
  rating: number
  comment: string
  date: string
  avatar: string
}

export interface Coupon {
  id: string
  code: string
  discount: number
  type: "percentage" | "fixed"
  usageCount: number
  usageLimit: number
  expiryDate: string
  status: "Active" | "Expired" | "Disabled"
}

export interface ActivityItem {
  id: string
  type: "enrollment" | "payment" | "review" | "course" | "user"
  message: string
  time: string
}

// Revenue data for charts
export const revenueData = [
  { month: "Jan", revenue: 12400, enrollments: 320 },
  { month: "Feb", revenue: 15800, enrollments: 410 },
  { month: "Mar", revenue: 18200, enrollments: 480 },
  { month: "Apr", revenue: 16900, enrollments: 390 },
  { month: "May", revenue: 21500, enrollments: 520 },
  { month: "Jun", revenue: 24800, enrollments: 610 },
  { month: "Jul", revenue: 22300, enrollments: 560 },
  { month: "Aug", revenue: 26100, enrollments: 640 },
  { month: "Sep", revenue: 28900, enrollments: 720 },
  { month: "Oct", revenue: 31200, enrollments: 780 },
  { month: "Nov", revenue: 29400, enrollments: 710 },
  { month: "Dec", revenue: 34500, enrollments: 850 },
]

export const topSellingCourses = [
  { name: "Web Dev Bootcamp", revenue: 45230, students: 3200 },
  { name: "ML A-Z", revenue: 38900, students: 2800 },
  { name: "iOS Dev", revenue: 32100, students: 2200 },
  { name: "UX/UI Design", revenue: 28700, students: 1900 },
  { name: "Data Science", revenue: 24500, students: 1600 },
]

export const enrollmentsByCategory = [
  { category: "Web Development", count: 4520, fill: "hsl(var(--chart-1))" },
  { category: "Data Science", count: 3180, fill: "hsl(var(--chart-2))" },
  { category: "Business", count: 2450, fill: "hsl(var(--chart-3))" },
  { category: "Design", count: 2230, fill: "hsl(var(--chart-4))" },
  { category: "Marketing", count: 1890, fill: "hsl(var(--chart-5))" },
]

export const adminUsers: AdminUser[] = [
  { id: "1", name: "Sarah Johnson", email: "sarah@example.com", role: "Instructor", status: "Active", joinedDate: "2024-01-15", avatar: "SJ", courses: 12, earnings: 45230 },
  { id: "2", name: "Michael Chen", email: "michael@example.com", role: "Student", status: "Active", joinedDate: "2024-02-20", avatar: "MC", enrolled: 8 },
  { id: "3", name: "Emma Williams", email: "emma@example.com", role: "Instructor", status: "Active", joinedDate: "2024-03-10", avatar: "EW", courses: 8, earnings: 32100 },
  { id: "4", name: "David Park", email: "david@example.com", role: "Student", status: "Suspended", joinedDate: "2024-04-05", avatar: "DP", enrolled: 5 },
  { id: "5", name: "Lisa Anderson", email: "lisa@example.com", role: "Instructor", status: "Pending", joinedDate: "2024-05-18", avatar: "LA", courses: 0, earnings: 0 },
  { id: "6", name: "James Wilson", email: "james@example.com", role: "Student", status: "Active", joinedDate: "2024-06-22", avatar: "JW", enrolled: 12 },
  { id: "7", name: "Priya Patel", email: "priya@example.com", role: "Admin", status: "Active", joinedDate: "2023-11-01", avatar: "PP" },
  { id: "8", name: "Robert Kim", email: "robert@example.com", role: "Instructor", status: "Active", joinedDate: "2024-07-14", avatar: "RK", courses: 5, earnings: 18900 },
  { id: "9", name: "Anna Martinez", email: "anna@example.com", role: "Student", status: "Active", joinedDate: "2024-08-02", avatar: "AM", enrolled: 3 },
  { id: "10", name: "Chris Taylor", email: "chris@example.com", role: "Student", status: "Active", joinedDate: "2024-09-11", avatar: "CT", enrolled: 6 },
]

export const adminCourses: AdminCourse[] = [
  { id: "1", title: "Complete Web Development Bootcamp 2026", instructor: "Sarah Johnson", price: 14.99, status: "Published", students: 45230, rating: 4.8, revenue: 678100, thumbnail: "/placeholder.svg", category: "Web Development", createdDate: "2024-01-20" },
  { id: "2", title: "Machine Learning A-Z: AI, Python & R", instructor: "Emma Williams", price: 16.99, status: "Published", students: 32180, rating: 4.7, revenue: 546700, thumbnail: "/placeholder.svg", category: "Data Science", createdDate: "2024-02-15" },
  { id: "3", title: "The Complete Digital Marketing Course", instructor: "Robert Kim", price: 12.99, status: "Published", students: 28450, rating: 4.6, revenue: 369600, thumbnail: "/placeholder.svg", category: "Marketing", createdDate: "2024-03-10" },
  { id: "4", title: "iOS & Swift Development Masterclass", instructor: "Sarah Johnson", price: 14.99, status: "Published", students: 38920, rating: 4.8, revenue: 583400, thumbnail: "/placeholder.svg", category: "Web Development", createdDate: "2024-04-05" },
  { id: "5", title: "Financial Analysis and Modeling", instructor: "Emma Williams", price: 18.99, status: "Draft", students: 0, rating: 0, revenue: 0, thumbnail: "/placeholder.svg", category: "Business", createdDate: "2025-01-08" },
  { id: "6", title: "UX/UI Design from Scratch", instructor: "Robert Kim", price: 13.99, status: "Published", students: 22340, rating: 4.7, revenue: 312500, thumbnail: "/placeholder.svg", category: "Design", createdDate: "2024-05-20" },
  { id: "7", title: "Advanced Python Programming", instructor: "Sarah Johnson", price: 15.99, status: "Under Review", students: 0, rating: 0, revenue: 0, thumbnail: "/placeholder.svg", category: "Web Development", createdDate: "2025-02-01" },
  { id: "8", title: "Photography Masterclass", instructor: "Robert Kim", price: 11.99, status: "Published", students: 18920, rating: 4.5, revenue: 226800, thumbnail: "/placeholder.svg", category: "Photography", createdDate: "2024-06-15" },
]

export const transactions: Transaction[] = [
  { id: "1", orderId: "ORD-2026-001", student: "Michael Chen", course: "Web Dev Bootcamp", amount: 14.99, status: "Completed", date: "2026-02-12", paymentMethod: "Credit Card" },
  { id: "2", orderId: "ORD-2026-002", student: "David Park", course: "ML A-Z", amount: 16.99, status: "Completed", date: "2026-02-11", paymentMethod: "PayPal" },
  { id: "3", orderId: "ORD-2026-003", student: "James Wilson", course: "iOS Dev", amount: 14.99, status: "Pending", date: "2026-02-11", paymentMethod: "Credit Card" },
  { id: "4", orderId: "ORD-2026-004", student: "Anna Martinez", course: "UX/UI Design", amount: 13.99, status: "Completed", date: "2026-02-10", paymentMethod: "Stripe" },
  { id: "5", orderId: "ORD-2026-005", student: "Chris Taylor", course: "Marketing Course", amount: 12.99, status: "Refunded", date: "2026-02-10", paymentMethod: "Credit Card" },
  { id: "6", orderId: "ORD-2026-006", student: "Lisa Anderson", course: "Web Dev Bootcamp", amount: 14.99, status: "Completed", date: "2026-02-09", paymentMethod: "PayPal" },
  { id: "7", orderId: "ORD-2026-007", student: "Robert Kim", course: "Data Science", amount: 15.99, status: "Failed", date: "2026-02-09", paymentMethod: "Credit Card" },
  { id: "8", orderId: "ORD-2026-008", student: "Priya Patel", course: "Photography", amount: 11.99, status: "Completed", date: "2026-02-08", paymentMethod: "Stripe" },
]

export const reviews: Review[] = [
  { id: "1", student: "Michael Chen", course: "Web Dev Bootcamp", rating: 5, comment: "Absolutely incredible course! Changed my career trajectory completely.", date: "2026-02-12", avatar: "MC" },
  { id: "2", student: "David Park", course: "ML A-Z", rating: 4, comment: "Great content but some sections could use more real-world examples.", date: "2026-02-11", avatar: "DP" },
  { id: "3", student: "James Wilson", course: "iOS Dev", rating: 5, comment: "Best iOS course on the platform. The instructor explains everything clearly.", date: "2026-02-10", avatar: "JW" },
  { id: "4", student: "Anna Martinez", course: "UX/UI Design", rating: 4, comment: "Very thorough course. Loved the hands-on Figma projects.", date: "2026-02-09", avatar: "AM" },
  { id: "5", student: "Chris Taylor", course: "Marketing Course", rating: 3, comment: "Decent course but needs updating with newer marketing trends.", date: "2026-02-08", avatar: "CT" },
  { id: "6", student: "Lisa Anderson", course: "Photography", rating: 5, comment: "My photography has improved dramatically. Highly recommend!", date: "2026-02-07", avatar: "LA" },
]

export const coupons: Coupon[] = [
  { id: "1", code: "WELCOME20", discount: 20, type: "percentage", usageCount: 1420, usageLimit: 5000, expiryDate: "2026-06-30", status: "Active" },
  { id: "2", code: "NEWYEAR50", discount: 50, type: "percentage", usageCount: 3200, usageLimit: 3000, expiryDate: "2026-01-31", status: "Expired" },
  { id: "3", code: "FLAT10", discount: 10, type: "fixed", usageCount: 890, usageLimit: 2000, expiryDate: "2026-12-31", status: "Active" },
  { id: "4", code: "SUMMER25", discount: 25, type: "percentage", usageCount: 0, usageLimit: 1000, expiryDate: "2026-08-31", status: "Active" },
  { id: "5", code: "VIP40", discount: 40, type: "percentage", usageCount: 560, usageLimit: 500, expiryDate: "2026-03-15", status: "Disabled" },
]

export const recentActivity: ActivityItem[] = [
  { id: "1", type: "enrollment", message: "Michael Chen enrolled in Web Dev Bootcamp", time: "2 minutes ago" },
  { id: "2", type: "payment", message: "Payment of $14.99 received from David Park", time: "15 minutes ago" },
  { id: "3", type: "review", message: "New 5-star review on iOS Dev course", time: "32 minutes ago" },
  { id: "4", type: "course", message: "Sarah Johnson published 'Advanced Python'", time: "1 hour ago" },
  { id: "5", type: "user", message: "Lisa Anderson requested instructor access", time: "2 hours ago" },
  { id: "6", type: "payment", message: "Refund of $12.99 processed for Chris Taylor", time: "3 hours ago" },
  { id: "7", type: "enrollment", message: "Anna Martinez enrolled in UX/UI Design", time: "4 hours ago" },
  { id: "8", type: "review", message: "New 4-star review on ML A-Z course", time: "5 hours ago" },
]
