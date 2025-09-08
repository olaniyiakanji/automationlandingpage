import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <img src="/logo.png" alt="Ad-dawwaamuun Logo" className="h-28 w-28" />
            </Link>
            <p className="text-gray-300 mb-4">
              Your Gateway to Personalized Online Qur'an & Arabic Learning. Providing high-quality Islamic education
              with flexible scheduling and expert instructors.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#hero" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-gray-300 hover:text-blue-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#courses" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="#mission" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Mission & Vision
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p>Email: addawwamuun@gmail.com</p>
              <p>Phone: +234 905 540 0192</p>
              <p>WhatsApp: +234 905 540 0192</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">© {currentYear} Ad-Dawwaamuun. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
