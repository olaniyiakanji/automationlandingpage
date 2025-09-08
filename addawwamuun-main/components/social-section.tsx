"use client"

import { Instagram, Youtube, Linkedin } from "lucide-react"
import { Music } from "lucide-react"
import { useEffect, useRef } from "react"
import whatsapp from "@/public/whatsapp.svg"
import x from "@/public/X.svg"
import Image from "next/image"
import tiktok from "@/public/tiktok.svg"
export default function SocialSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const icons = Array.from(container.children) as HTMLElement[]
    let animationFrame: number
    let angle = 0
    const radius = 8 // The radius of the circular motion in pixels
    const speed = 0.005 // Speed of animation

    const animate = () => {
      angle += speed
      icons.forEach((icon, index) => {
        // Calculate position in a circular motion
        const offsetAngle = angle + (index * (2 * Math.PI / icons.length))
        const y = Math.sin(offsetAngle) * radius
        icon.style.transform = `translateY(${y}px) scale(1.1)`
      })
      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <section id="social" className="py-16 bg-gradient-to-r from-blue-500 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-4 px-4">
          Feel free to reach out to us through our social media channels for any inquiries or clarifications. We're here
          to help!
        </h2>

        <div 
          ref={containerRef}
          className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8 px-4"
        >
          {/* Instagram */}
          <a
            href="https://www.instagram.com/ad_dawwamuun_foundation?igsh=MWl2d3Y0cXRsZnhkbA%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
            aria-label="Instagram"
          >
            <Instagram className="h-6 w-6 text-white" />
          </a>

          {/* YouTube */}
          <a
            href="https://youtube.com/@ad-dawwamuun?si=wyk_0gRSxgQMlexz"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
            aria-label="YouTube"
          >
            <Youtube className="h-6 w-6 text-white" />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/message/ALHSM7JFT46ZG1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
            aria-label="WhatsApp"
          >
            <Image src={whatsapp} alt="whatsapp logo" className="h-6 w-6 text-white"/>
          </a>

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@addawamunfoundation?_t=ZM-8yKD6MwwnI8&_r=1"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
            aria-label="TikTok"
          >
            <Image src={tiktok} alt="whatsapp logo" className="h-6 w-6 text-white"/>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/company/ad-dawwamuun-islamic-foundation/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-6 w-6 text-white" />
          </a>

          {/* X (Twitter) */}
          <a
            href="https://x.com/uafinstitute?s=21&t=fJcLx4feVpoF7q2Eewrv8g"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
            aria-label="X (Twitter)"
          >
            <Image src={x} alt="whatsapp logo" className="h-6 w-6 text-white"/>
          </a>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) scale(1.1);
          }
          50% {
            transform: translateY(-8px) scale(1.1);
          }
        }
        
        @media (max-width: 640px) {
          .flex-wrap {
            gap: 1rem;
          }
        }
      `}</style>
    </section>
  )
}