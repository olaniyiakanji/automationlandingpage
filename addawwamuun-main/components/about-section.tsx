export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About Ad-Dawwamuun
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Our Legacy */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Our Legacy
            </h3>
            <div className="prose prose-lg text-gray-700">
              Ad-Dawwamuun means the consistent people, consistency isn't just
              what we do. It's who we are and what we stand for. We are The
              Consistent Ones, guiding hearts to the Quran and Arabic through
              steady, patient steps. From inquisitive teenagers to learning
              adults who are perfecting Tajweed, we journey with each student
              until recitation becomes second nature and love for the Quran
              becomes a lifestyle. Our legacy is built on students who recite
              beautifully, families who live by the Quran, and hearts anchored
              in Allah's words. True change comes through consistent effort, and
              at Ad-Dawwamuun, we ensure your journey with the Quran is
              consistent, supported, and transformative. Join us. Let your Quran
              journey become your legacy.
            </div>
          </div>

          {/* Right side - Video */}
          <div className="flex justify-center w-full">
            {/* Container with 16:9 aspect ratio */}
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg shadow-lg"
                src="https://www.youtube.com/embed/_Q-VWZ9ofcA?si=yLSlFETgOv-dTrOT?autoplay=0&rel=0&modestbranding=1"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}