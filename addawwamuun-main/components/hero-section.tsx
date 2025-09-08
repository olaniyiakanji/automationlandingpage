"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const scrollToCourses = () => {
    const element = document.getElementById("courses")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Ensure video plays and loops properly
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Autoplay prevented:", error)
        // Fallback: Show play button or mute automatically
      })
    }
  }, [])

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/poster.png" // Fallback image
        >
          <source src="/quran.mp4" type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60" />

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Welcome to Ad-Dawwaamuun</h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Your Gateway to Personalized Online Qur'an & Arabic Learning
        </p>
        <Button
          onClick={scrollToCourses}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg rounded-full transition-all duration-300 transform hover:scale-105"
        >
          Browse Courses
        </Button>
      </div>
    </section>
  )
}