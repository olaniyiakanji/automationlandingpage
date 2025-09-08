"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface Course {
  id: string
  title: string
  description: string
  duration: string
  priceNigeria: string
  priceInternational: string
  image: string
}

const courses: Course[] = [
  {
    id: "quran-basics",
    title: "From Zero to Qari (Learn to read with tajweed)",
    description:
      "Learn to read Qur'an with tajweed from scratch. Perfect for beginners who want to master the fundamentals.",
    duration: "6 months",
    priceNigeria: "₦35,000",
    priceInternational: "€50",
    image: "/zero.svg",
  },
  {
    id: "personalized-learning",
    title: "Personalized Learning, Flexible timing.",
    description: "Personalized learning. One-on-one sessions. Flexible scheduling to fit your lifestyle.",
    duration: "Start Anytime",
    priceNigeria: "₦40,000",
    priceInternational: "€55",
    image: "/personal.svg",
  },
  {
    id: "arabic-fluency",
    title: "Learn to Speak Arabic from beginner to fluent in 1 year.",
    description: "Comprehensive Arabic language course. From basic conversation to advanced fluency in just one year.",
    duration: "1 year",
    priceNigeria: "₦70,000",
    priceInternational: "€100",
    image: "/arabic.svg",
  },
]

export default function CoursesSection() {
  const [isNigeria, setIsNigeria] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  useEffect(() => {
    const detectLocation = async () => {
      try {
        const response = await fetch("https://ipwho.is/")
        const data = await response.json()
        setIsNigeria(data.country_code === "NG")
      } catch (error) {
        console.error("Error detecting location:", error)
        setIsNigeria(false)
      }
    }

    detectLocation()
  }, [])

  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Our Courses</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`group relative transition-all duration-500 ease-in-out transform ${
                hoveredCard === null
                  ? "scale-100"
                  : hoveredCard === course.id
                    ? "scale-105 z-20"
                    : "scale-95 opacity-75"
              }`}
              onMouseEnter={() => setHoveredCard(course.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Animated border wrapper */}
              <div
                className={`absolute -inset-1 rounded-xl transition-all duration-500 ${
                  hoveredCard === course.id
                    ? "bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 opacity-100 animate-pulse"
                    : "opacity-0"
                }`}
              />

              <Card className="relative bg-white shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                {/* Glow effect */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    hoveredCard === course.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-blue-400/10" />
                </div>

                <CardHeader className="p-0 relative overflow-hidden">
                  <div
                    className={`h-48 bg-cover bg-center transition-transform duration-500 ${
                      hoveredCard === course.id ? "scale-110" : "scale-100"
                    }`}
                    style={{ backgroundImage: `url('${course.image}')` }}
                  />
                  {/* Image overlay */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      hoveredCard === course.id
                        ? "bg-gradient-to-t from-blue-600/20 to-transparent opacity-100"
                        : "opacity-0"
                    }`}
                  />
                </CardHeader>

                <CardContent className="p-6 relative z-10">
                  <CardTitle
                    className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                      hoveredCard === course.id ? "text-blue-700" : "text-gray-900"
                    }`}
                  >
                    {course.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 mb-4 leading-relaxed">{course.description}</CardDescription>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-500">
                      <span className="font-semibold">Duration:</span> {course.duration}
                    </p>
                    <p
                      className={`text-lg font-bold transition-colors duration-300 ${
                        hoveredCard === course.id ? "text-blue-700" : "text-blue-600"
                      }`}
                    >
                      {isNigeria ? course.priceNigeria : course.priceInternational} per month
                    </p>
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0 relative z-10">
                  <Link href={`/courses/${course.id}`} className="w-full">
                    <Button
                      className={`w-full transition-all duration-300 transform relative overflow-hidden ${
                        hoveredCard === course.id
                          ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 scale-105 shadow-xl"
                          : "bg-blue-600 hover:bg-blue-700"
                      } text-white`}
                    >
                      <span className="relative z-10">Enroll Now</span>
                      {hoveredCard === course.id && <div className="absolute inset-0 bg-white/20 animate-pulse" />}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
