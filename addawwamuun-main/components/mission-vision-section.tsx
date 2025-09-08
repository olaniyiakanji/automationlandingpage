import background from "@/public/mission.svg"
import Image from "next/image"
// import { eye } from "lucide-react"
import pin from "@/public/pin.svg"
import eye from "@/public/eye.svg"


export default function MissionVisionSection() {
  return (
    <section id="mission" className="py-20 bg-gray-50 relative overflow-hidden"style={{
        backgroundImage: "url('/mission.svg')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right",
        backgroundSize: "cover",
      }}>
      {/* Background SVG - Placeholder */}
      <div className="absolute inset-0 opacity-10">
        <Image src={background} alt="background"/>
        {/* <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <path
            d="M20 20 Q50 10 80 20 Q90 50 80 80 Q50 90 20 80 Q10 50 20 20"
            fill="currentColor"
            className="text-blue-200"
          />
        </svg> */}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Mission and Vision</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Octagonal Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div
                className="md:w-[28rem] md:h-[28rem] w-80 h-80 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/abbout.png')",
                  clipPath: "circle(50% at 50% 50%)",
                  // borderRadius: "200px",
                }}
              />
            </div>
          </div>

          {/* Right side - Mission and Vision */}
          <div className="space-y-8">
            <div id="mission-content" className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg"><Image src={pin} alt="pin"/></span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Mission</h3>
                  <p className="text-gray-700 leading-relaxed">
                    To provide high-quality, one-on-one online Islamic education for students of all ages and levels, focusing on Qur’an recitation, memorization, tajweed, and Islamic sciences. We are committed to excellence in teaching, employing knowledgeable instructors, and applying effective teaching methods to ensure every student gains meaningful knowledge and spiritual growth.
                  </p>
                </div>
              </div>
            </div>

            <div id="vision" className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg"><Image src={eye} alt="eye"/></span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Vision</h3>
                  <p className="text-gray-700 leading-relaxed">
                    To be a leading global platform in online Islamic learning, nurturing a generation of Muslims who are deeply connected to the Qur’an and grounded in authentic Islamic knowledge. Entering as seekers and leaving as empowered, informed individuals ready to live and spread the light of Islam.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
