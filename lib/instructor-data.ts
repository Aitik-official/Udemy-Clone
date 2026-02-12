import { Course } from './data'

export interface InstructorCourse extends Course {
  status: 'published' | 'draft' | 'archived'
  totalRevenue: number
  monthlyRevenue: number
  enrollments: number
  completionRate: number
  averageRating: number
  totalReviews: number
}

export interface Student {
  id: string
  name: string
  email: string
  avatar: string
  enrolledDate: string
  progress: number
  lastActivity: string
  courseId: string
  courseTitle: string
}

export interface Review {
  id: string
  studentName: string
  studentAvatar: string
  courseTitle: string
  rating: number
  comment: string
  date: string
  helpful: number
}

export interface EarningsData {
  month: string
  revenue: number
  students: number
}

export interface Payout {
  id: string
  amount: number
  status: 'pending' | 'completed' | 'failed'
  date: string
  method: string
  description: string
}

export interface InstructorStats {
  totalStudents: number
  totalRevenue: number
  activeCourses: number
  averageRating: number
  monthlyRevenue: number
  monthlyGrowth: number
}

export const instructorStats: InstructorStats = {
  totalStudents: 12450,
  totalRevenue: 187500,
  activeCourses: 8,
  averageRating: 4.8,
  monthlyRevenue: 24500,
  monthlyGrowth: 12.5,
}

export const instructorCourses: InstructorCourse[] = [
  {
    id: "1",
    title: "Complete Piano Mastery: From Beginner to Advanced",
    slug: "complete-piano-mastery",
    instructor: "Prof. Sarah Mitchell",
    instructorAvatar: "SM",
    rating: 4.9,
    reviews: 12450,
    price: 19.99,
    originalPrice: 99.99,
    thumbnail: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&h=450&fit=crop",
    category: "Piano",
    level: "Beginner",
    students: 45230,
    duration: "45 hours",
    lessons: 320,
    description: "Master the piano from scratch! Learn proper technique, music theory, sight-reading, and play beautiful pieces.",
    bestseller: true,
    status: 'published',
    totalRevenue: 678450,
    monthlyRevenue: 45230,
    enrollments: 45230,
    completionRate: 68,
    averageRating: 4.9,
    totalReviews: 12450,
  },
  {
    id: "2",
    title: "Guitar Fundamentals: Acoustic & Electric",
    slug: "guitar-fundamentals",
    instructor: "James Taylor",
    instructorAvatar: "JT",
    rating: 4.8,
    reviews: 8920,
    price: 17.99,
    originalPrice: 89.99,
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop",
    category: "Guitar",
    level: "Beginner",
    students: 32180,
    duration: "38 hours",
    lessons: 285,
    description: "Learn to play guitar like a pro! Master chords, strumming patterns, fingerpicking, and play your favorite songs.",
    bestseller: true,
    status: 'published',
    totalRevenue: 546340,
    monthlyRevenue: 32180,
    enrollments: 32180,
    completionRate: 72,
    averageRating: 4.8,
    totalReviews: 8920,
  },
  {
    id: "3",
    title: "Advanced Piano Techniques: Classical & Jazz",
    slug: "advanced-piano-techniques",
    instructor: "Prof. Sarah Mitchell",
    instructorAvatar: "SM",
    rating: 4.9,
    reviews: 3420,
    price: 24.99,
    originalPrice: 119.99,
    thumbnail: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&h=450&fit=crop",
    category: "Piano",
    level: "Advanced",
    students: 12890,
    duration: "38 hours",
    lessons: 285,
    description: "Master advanced piano techniques including classical interpretation, jazz improvisation, and performance skills.",
    status: 'published',
    totalRevenue: 257680,
    monthlyRevenue: 12890,
    enrollments: 12890,
    completionRate: 75,
    averageRating: 4.9,
    totalReviews: 3420,
  },
  {
    id: "4",
    title: "Electric Guitar Mastery: Rock & Blues",
    slug: "electric-guitar-mastery",
    instructor: "James Taylor",
    instructorAvatar: "JT",
    rating: 4.7,
    reviews: 5670,
    price: 19.99,
    originalPrice: 94.99,
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop",
    category: "Guitar",
    level: "Intermediate",
    students: 18920,
    duration: "35 hours",
    lessons: 298,
    description: "Master electric guitar techniques: solos, riffs, bends, and play like your favorite rock and blues legends.",
    status: 'draft',
    totalRevenue: 340560,
    monthlyRevenue: 18920,
    enrollments: 18920,
    completionRate: 65,
    averageRating: 4.7,
    totalReviews: 5670,
  },
]

export const students: Student[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "JD",
    enrolledDate: "2024-01-15",
    progress: 65,
    lastActivity: "2 hours ago",
    courseId: "1",
    courseTitle: "Complete Web Development Bootcamp 2026",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    avatar: "SJ",
    enrolledDate: "2024-02-20",
    progress: 88,
    lastActivity: "1 hour ago",
    courseId: "1",
    courseTitle: "Complete Web Development Bootcamp 2026",
  },
  {
    id: "3",
    name: "Michael Chen",
    email: "michael.c@example.com",
    avatar: "MC",
    enrolledDate: "2024-01-10",
    progress: 42,
    lastActivity: "1 day ago",
    courseId: "2",
    courseTitle: "Machine Learning A-Z: AI, Python & R",
  },
  {
    id: "4",
    name: "Emma Williams",
    email: "emma.w@example.com",
    avatar: "EW",
    enrolledDate: "2024-03-05",
    progress: 100,
    lastActivity: "3 days ago",
    courseId: "3",
    courseTitle: "Advanced React Patterns & Best Practices",
  },
]

export const reviews: Review[] = [
  {
    id: "1",
    studentName: "John Doe",
    studentAvatar: "JD",
    courseTitle: "Complete Piano Mastery: From Beginner to Advanced",
    rating: 5,
    comment: "Excellent course! Prof. Mitchell explains everything clearly and the practice exercises are very helpful. I can now play beautiful pieces!",
    date: "2024-03-10",
    helpful: 24,
  },
  {
    id: "2",
    studentName: "Sarah Johnson",
    studentAvatar: "SJ",
    courseTitle: "Complete Piano Mastery: From Beginner to Advanced",
    rating: 5,
    comment: "This course changed my musical life. The content is comprehensive and the instructor is amazing. Worth every penny!",
    date: "2024-03-08",
    helpful: 18,
  },
  {
    id: "3",
    studentName: "Michael Chen",
    studentAvatar: "MC",
    courseTitle: "Guitar Fundamentals: Acoustic & Electric",
    rating: 5,
    comment: "Great course! James Taylor is an excellent teacher. I learned so much and can now play my favorite songs on guitar.",
    date: "2024-03-05",
    helpful: 12,
  },
  {
    id: "4",
    studentName: "Emma Williams",
    studentAvatar: "EW",
    courseTitle: "Vocal Training: Sing with Confidence",
    rating: 5,
    comment: "Perfect for anyone who wants to improve their singing. The vocal exercises and techniques are fantastic. My voice has improved so much!",
    date: "2024-03-01",
    helpful: 31,
  },
]

export const earningsData: EarningsData[] = [
  { month: "Jan", revenue: 18500, students: 1240 },
  { month: "Feb", revenue: 21200, students: 1420 },
  { month: "Mar", revenue: 19800, students: 1320 },
  { month: "Apr", revenue: 22400, students: 1500 },
  { month: "May", revenue: 23100, students: 1540 },
  { month: "Jun", revenue: 24500, students: 1630 },
]

export const payouts: Payout[] = [
  {
    id: "1",
    amount: 24500,
    status: "completed",
    date: "2024-06-01",
    method: "Bank Transfer",
    description: "Monthly payout for May 2024",
  },
  {
    id: "2",
    amount: 23100,
    status: "completed",
    date: "2024-05-01",
    method: "Bank Transfer",
    description: "Monthly payout for April 2024",
  },
  {
    id: "3",
    amount: 22400,
    status: "completed",
    date: "2024-04-01",
    method: "Bank Transfer",
    description: "Monthly payout for March 2024",
  },
  {
    id: "4",
    amount: 24500,
    status: "pending",
    date: "2024-07-01",
    method: "Bank Transfer",
    description: "Monthly payout for June 2024",
  },
]
