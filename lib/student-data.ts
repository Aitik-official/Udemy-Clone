import { Course } from './data'

export interface EnrolledCourse extends Course {
  progress: number
  lastAccessed: string
  currentLesson: string
}

export interface Certificate {
  id: string
  courseTitle: string
  instructor: string
  completedDate: string
  certificateUrl: string
}

export interface Message {
  id: string
  sender: string
  senderAvatar: string
  subject: string
  content: string
  timestamp: string
  read: boolean
}

export interface StudentStats {
  coursesEnrolled: number
  hoursLearned: number
  certificates: number
}

export const studentStats: StudentStats = {
  coursesEnrolled: 12,
  hoursLearned: 156,
  certificates: 3,
}

export const enrolledCourses: EnrolledCourse[] = [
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
    progress: 65,
    lastAccessed: "2 hours ago",
    currentLesson: "Scales & Arpeggios Practice",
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
    progress: 42,
    lastAccessed: "1 day ago",
    currentLesson: "Barre Chords & Power Chords",
  },
  {
    id: "3",
    title: "Vocal Training: Sing with Confidence",
    slug: "vocal-training",
    instructor: "Emma Williams",
    instructorAvatar: "EW",
    rating: 4.9,
    reviews: 6540,
    price: 18.99,
    originalPrice: 94.99,
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop",
    category: "Vocals",
    level: "Beginner",
    students: 28450,
    duration: "28 hours",
    lessons: 198,
    description: "Develop your voice with professional vocal techniques. Learn breathing, pitch control, range expansion.",
    progress: 88,
    lastAccessed: "5 hours ago",
    currentLesson: "Vibrato & Vocal Runs",
  },
  {
    id: "4",
    title: "Rock & Pop Drums: Complete Course",
    slug: "rock-pop-drums",
    instructor: "Mike Johnson",
    instructorAvatar: "MJ",
    rating: 4.7,
    reviews: 9870,
    price: 16.99,
    originalPrice: 79.99,
    thumbnail: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&h=450&fit=crop",
    category: "Drums",
    level: "All Levels",
    students: 38920,
    duration: "32 hours",
    lessons: 240,
    description: "Master drumming techniques, fills, grooves, and play along with your favorite rock and pop songs.",
    bestseller: true,
    progress: 23,
    lastAccessed: "3 days ago",
    currentLesson: "Basic Rock Beat Patterns",
  },
  {
    id: "6",
    title: "Music Theory Complete: Harmony & Composition",
    slug: "music-theory-complete",
    instructor: "Prof. David Park",
    instructorAvatar: "DP",
    rating: 4.7,
    reviews: 5680,
    price: 15.99,
    originalPrice: 84.99,
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop",
    category: "Music Theory",
    level: "Beginner",
    students: 22340,
    duration: "35 hours",
    lessons: 245,
    description: "Master music theory fundamentals: scales, chords, harmony, rhythm, and learn to compose your own music.",
    progress: 100,
    lastAccessed: "1 week ago",
    currentLesson: "Course Completed",
  },
  {
    id: "7",
    title: "Classical Violin: Foundation to Mastery",
    slug: "classical-violin",
    instructor: "Dr. Maria Chen",
    instructorAvatar: "MC",
    rating: 4.8,
    reviews: 7890,
    price: 21.99,
    originalPrice: 109.99,
    thumbnail: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=800&h=450&fit=crop",
    category: "Violin",
    level: "Intermediate",
    students: 29870,
    duration: "42 hours",
    lessons: 312,
    description: "Learn classical violin technique, bowing, vibrato, and masterpieces from Bach to modern composers.",
    progress: 71,
    lastAccessed: "6 hours ago",
    currentLesson: "Advanced Bowing Techniques",
  },
]

export const wishlistCourses: Course[] = [
  {
    id: "5",
    title: "Bass Guitar Essentials: Groove & Technique",
    slug: "bass-guitar-essentials",
    instructor: "Alex Rodriguez",
    instructorAvatar: "AR",
    rating: 4.6,
    reviews: 4320,
    price: 14.99,
    originalPrice: 74.99,
    thumbnail: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=800&h=450&fit=crop",
    category: "Bass Guitar",
    level: "Intermediate",
    students: 15670,
    duration: "26 hours",
    lessons: 180,
    description: "Learn bass guitar fundamentals: fingerstyle, slap technique, groove patterns, and play with any band.",
  },
  {
    id: "8",
    title: "Jazz Saxophone: From Basics to Improvisation",
    slug: "jazz-saxophone",
    instructor: "John Davis",
    instructorAvatar: "JD",
    rating: 4.8,
    reviews: 3450,
    price: 20.99,
    originalPrice: 89.99,
    thumbnail: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=800&h=450&fit=crop",
    category: "Saxophone",
    level: "All Levels",
    students: 18920,
    duration: "40 hours",
    lessons: 298,
    description: "Master the saxophone! Learn embouchure, scales, jazz improvisation, and play like a professional.",
  },
]

export const certificates: Certificate[] = [
  {
    id: "1",
    courseTitle: "Music Theory Complete: Harmony & Composition",
    instructor: "Prof. David Park",
    completedDate: "2024-01-15",
    certificateUrl: "/certificates/music-theory.pdf",
  },
  {
    id: "2",
    courseTitle: "Vocal Training: Sing with Confidence",
    instructor: "Emma Williams",
    completedDate: "2024-02-20",
    certificateUrl: "/certificates/vocal-training.pdf",
  },
  {
    id: "3",
    courseTitle: "Complete Piano Mastery: From Beginner to Advanced",
    instructor: "Prof. Sarah Mitchell",
    completedDate: "2024-03-10",
    certificateUrl: "/certificates/piano-mastery.pdf",
  },
]

export const messages: Message[] = [
  {
    id: "1",
    sender: "Prof. Sarah Mitchell",
    senderAvatar: "SM",
    subject: "Welcome to Piano Mastery!",
    content: "Hi! Welcome to the Complete Piano Mastery course. I'm excited to guide you on your musical journey. Let me know if you have any questions about technique or practice.",
    timestamp: "2024-03-15T10:30:00",
    read: true,
  },
  {
    id: "2",
    sender: "Support Team",
    senderAvatar: "ST",
    subject: "Your Music Certificate is Ready",
    content: "Congratulations! Your certificate for Music Theory Complete is now available for download.",
    timestamp: "2024-03-14T14:20:00",
    read: false,
  },
  {
    id: "3",
    sender: "James Taylor",
    senderAvatar: "JT",
    subject: "New Guitar Lessons Added",
    content: "I've just added a new section on Fingerpicking Techniques to the Guitar Fundamentals course. Check it out!",
    timestamp: "2024-03-13T09:15:00",
    read: true,
  },
]

export const courseLessons = [
  {
    id: "1",
    section: "Getting Started",
    lessons: [
      { id: "l1", title: "Course Introduction", duration: "5:30", completed: true },
      { id: "l2", title: "Piano Setup & Posture", duration: "12:45", completed: true },
      { id: "l3", title: "Understanding the Keyboard", duration: "18:20", completed: true },
    ],
  },
  {
    id: "2",
    section: "Core Fundamentals",
    lessons: [
      { id: "l4", title: "Reading Music Notation", duration: "22:15", completed: true },
      { id: "l5", title: "Basic Finger Exercises", duration: "19:40", completed: true },
      { id: "l6", title: "Major & Minor Scales", duration: "25:10", completed: true },
      { id: "l7", title: "Playing Your First Song", duration: "28:35", completed: false },
    ],
  },
  {
    id: "3",
    section: "Intermediate Techniques",
    lessons: [
      { id: "l8", title: "Chords & Harmony", duration: "30:20", completed: false },
      { id: "l9", title: "Arpeggios & Broken Chords", duration: "26:45", completed: false },
      { id: "l10", title: "Scales & Arpeggios Practice", duration: "20:15", completed: false, current: true },
    ],
  },
]
