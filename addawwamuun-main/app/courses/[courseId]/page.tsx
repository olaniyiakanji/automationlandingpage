"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { courses } from "@/lib/courses-data"
import { ArrowLeft, BookOpen, Clock, DollarSign } from "lucide-react"

export default function CourseOverviewPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const course = courses[courseId]

  const [isNigeria, setIsNigeria] = useState(false)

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

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Course Not Found</h1>
        <p className="text-lg text-gray-600 mb-8">The course you are looking for does not exist.</p>
        <Link href="/" passHref>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
            <ArrowLeft className="mr-2 h-5 w-5" /> Back to Home
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Home Button */}
        <div className="mb-8">
          <Link href="/" passHref>
            <Button variant="ghost" className="text-blue-600 hover:text-blue-800 transition-colors duration-300 group">
              <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" /> Back to Home
            </Button>
          </Link>
        </div>

        {/* Course Hero Section */}
        <div className="bg-white rounded-xl shadow-xl overflow-hidden mb-12 transform transition-all duration-500 hover:scale-[1.01]">
          <div className="relative h-64 md:h-80 overflow-hidden">
            <img
              src={course.image || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h1 className="text-3xl md:text-5xl font-extrabold mb-2 drop-shadow-lg">{course.title}</h1>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">{course.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center space-x-3 bg-blue-50 p-4 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:bg-blue-100">
                <Clock className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Duration</p>
                  <p className="text-lg font-semibold text-gray-900">{course.duration}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-purple-50 p-4 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:bg-purple-100">
                <DollarSign className="h-6 w-6 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Price (per month)</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {isNigeria ? course.basePriceNigeria : course.basePriceInternational}
                  </p>
                  {course.priceNote && <p className="text-xs text-gray-500 italic">{course.priceNote}</p>}
                </div>
              </div>
            </div>

            {/* Tuition Plans Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Available Tuition Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.tuitionPlans.map((plan) => (
                  <Card
                    key={plan.id}
                    className="bg-gray-50 hover:bg-gray-100 transition-colors duration-300 transform hover:-translate-y-1 shadow-sm hover:shadow-md"
                  >
                    <CardContent className="p-4 flex items-center space-x-4">
                      <BookOpen className="h-6 w-6 text-green-600 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-800">{plan.label}</p>
                        {plan.priceNigeria && (
                          <p className="text-sm text-gray-600">
                            {isNigeria ? plan.priceNigeria : plan.priceInternational} per month
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-8">
              <Link href={`/register/${course.id}`} passHref>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Proceed to Register
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
