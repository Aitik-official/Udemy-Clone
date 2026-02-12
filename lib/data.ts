export interface Course {
  id: string
  title: string
  slug: string
  instructor: string
  instructorAvatar: string
  rating: number
  reviews: number
  price: number
  originalPrice: number
  thumbnail: string
  category: string
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  students: number
  duration: string
  lessons: number
  description: string
  bestseller?: boolean
}

export interface Category {
  id: string
  name: string
  icon: string
  courses: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  avatar: string
  content: string
  rating: number
}

export interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
}

export const categories: Category[] = [
  { id: "1", name: "Piano", icon: "Music", courses: 128 },
  { id: "2", name: "Guitar", icon: "Music", courses: 156 },
  { id: "3", name: "Drums", icon: "Music", courses: 89 },
  { id: "4", name: "Vocals", icon: "Music", courses: 142 },
  { id: "5", name: "Violin", icon: "Music", courses: 98 },
  { id: "6", name: "Music Theory", icon: "Music", courses: 76 },
  { id: "7", name: "Bass Guitar", icon: "Music", courses: 64 },
  { id: "8", name: "Saxophone", icon: "Music", courses: 52 },
]

export const courses: Course[] = [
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
    description: "Master the piano from scratch! Learn proper technique, music theory, sight-reading, and play beautiful pieces from classical to modern.",
    bestseller: true,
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
  },
  {
    id: "3",
    title: "Rock & Pop Drums: Complete Course",
    slug: "rock-pop-drums",
    instructor: "Mike Johnson",
    instructorAvatar: "MJ",
    rating: 4.7,
    reviews: 6540,
    price: 16.99,
    originalPrice: 79.99,
    thumbnail: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&h=450&fit=crop",
    category: "Drums",
    level: "All Levels",
    students: 28450,
    duration: "32 hours",
    lessons: 240,
    description: "Master drumming techniques, fills, grooves, and play along with your favorite rock and pop songs.",
  },
  {
    id: "4",
    title: "Vocal Training: Sing with Confidence",
    slug: "vocal-training",
    instructor: "Emma Williams",
    instructorAvatar: "EW",
    rating: 4.9,
    reviews: 9870,
    price: 18.99,
    originalPrice: 94.99,
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop",
    category: "Vocals",
    level: "Beginner",
    students: 38920,
    duration: "28 hours",
    lessons: 198,
    description: "Develop your voice with professional vocal techniques. Learn breathing, pitch control, range expansion, and performance skills.",
    bestseller: true,
  },
  {
    id: "5",
    title: "Classical Violin: Foundation to Mastery",
    slug: "classical-violin",
    instructor: "Dr. Maria Chen",
    instructorAvatar: "MC",
    rating: 4.8,
    reviews: 4320,
    price: 21.99,
    originalPrice: 109.99,
    thumbnail: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=800&h=450&fit=crop",
    category: "Violin",
    level: "Intermediate",
    students: 15670,
    duration: "42 hours",
    lessons: 312,
    description: "Learn classical violin technique, bowing, vibrato, and masterpieces from Bach to modern composers.",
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
  },
  {
    id: "7",
    title: "Bass Guitar Essentials: Groove & Technique",
    slug: "bass-guitar-essentials",
    instructor: "Alex Rodriguez",
    instructorAvatar: "AR",
    rating: 4.6,
    reviews: 7890,
    price: 14.99,
    originalPrice: 74.99,
    thumbnail: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=800&h=450&fit=crop",
    category: "Bass Guitar",
    level: "Intermediate",
    students: 29870,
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

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Piano Student",
    avatar: "SJ",
    avatarImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    content: "EduSphere's piano course is incredible! I went from never touching a piano to playing beautiful pieces in just 3 months. The step-by-step lessons are perfect for beginners.",
    rating: 5,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Guitar Enthusiast",
    avatar: "MC",
    avatarImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content: "The guitar fundamentals course taught me everything I needed. Now I can play all my favorite songs and even write my own music. Highly recommended!",
    rating: 5,
  },
  {
    id: "3",
    name: "Emma Williams",
    role: "Vocal Student",
    avatar: "EW",
    avatarImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content: "I always wanted to sing but was too shy. The vocal training course gave me confidence and technique. I can now sing in front of people without fear!",
    rating: 5,
  },
  {
    id: "4",
    name: "David Park",
    role: "Drummer",
    avatar: "DP",
    avatarImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content: "The drums course is amazing! I learned proper technique, fills, and can now play along with my favorite rock songs. The instructor is fantastic.",
    rating: 5,
  },
]

export const teamMembers: TeamMember[] = [
  { id: "1", name: "James Mitchell", role: "CEO & Founder", avatar: "JM" },
  { id: "2", name: "Sarah Kim", role: "CTO", avatar: "SK" },
  { id: "3", name: "Alex Rivera", role: "Head of Content", avatar: "AR" },
  { id: "4", name: "Priya Patel", role: "Head of Design", avatar: "PP" },
]

export const courseCurriculum = [
  {
    section: "Getting Started",
    lessons: [
      { title: "Course Introduction", duration: "5:30", free: true },
      { title: "Piano Setup & Posture", duration: "12:45", free: true },
      { title: "Understanding the Keyboard", duration: "18:20", free: false },
    ],
  },
  {
    section: "Core Fundamentals",
    lessons: [
      { title: "Reading Music Notation", duration: "22:15", free: false },
      { title: "Basic Finger Exercises", duration: "19:40", free: false },
      { title: "Major & Minor Scales", duration: "25:10", free: false },
      { title: "Playing Your First Song", duration: "28:35", free: false },
    ],
  },
  {
    section: "Intermediate Techniques",
    lessons: [
      { title: "Chords & Harmony", duration: "30:20", free: false },
      { title: "Arpeggios & Broken Chords", duration: "26:45", free: false },
      { title: "Pedal Technique", duration: "20:15", free: false },
    ],
  },
  {
    section: "Classical Pieces",
    lessons: [
      { title: "Beethoven: Moonlight Sonata (1st Movement)", duration: "45:30", free: false },
      { title: "Chopin: Prelude in E Minor", duration: "32:15", free: false },
      { title: "Bach: Minuet in G Major", duration: "25:40", free: false },
    ],
  },
  {
    section: "Performance & Beyond",
    lessons: [
      { title: "Performance Techniques", duration: "18:50", free: false },
      { title: "Sight-Reading Practice", duration: "22:30", free: false },
      { title: "Course Wrap-up & Next Steps", duration: "10:15", free: false },
    ],
  },
]
