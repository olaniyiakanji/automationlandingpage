"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Combobox } from "@/components/ui/combobox"
import { Upload,Linkedin,Music, CheckCircle, Loader2, Instagram, MessageCircle, Mail, Youtube, Twitter } from "lucide-react"
import { countries, relationships } from "@/lib/countries-data"
import whatsapp from "@/public/whatsapp.svg"
import x from "@/public/X.svg"
import Image from "next/image"
import tiktok from "@/public/tiktok.svg"

interface TuitionPlan {
  id: string
  label: string
  priceNigeria?: string
  priceInternational?: string
  paystackLink?: string
}

interface Course {
  title: string
  description: string
  basePriceNigeria: string
  basePriceInternational: string
  basePaystackLink: string
  tuitionPlans: TuitionPlan[]
  planType: "schedule" | "frequency" | "timeslot"
}

const courses: Record<string, Course> = {
  "quran-basics": {
    title: "From Zero to Qari (Learn to read with tajweed)",
    description: "Learn to read Qur'an with tajweed from scratch",
    basePriceNigeria: "₦35,000",
    basePriceInternational: "€50",
    basePaystackLink: "https://paystack.shop/pay/14hap1kxpc",
    planType: "schedule",
    tuitionPlans: [
      {
        id: "mon-thu-sat-subh",
        label: "Mondays, Thursdays & Saturdays-(6am - 7am WAT)",
      },
      {
        id: "mon-thu-sat-maghrib",
        label: "Mondays, Thursdays & Saturdays-(7pm - 8pm WAT) Kids only",
      },
      {
        id: "mon-thu-sat-isha",
        label: "Mondays, Thursdays & Saturdays-(9pm - 10pm WAT)",
      },
      {
        id: "tue-fri-sun-subh",
        label: "Tuesdays, Fridays & Sundays -(6am - 7am WAT)",
      },
      {
        id: "tue-fri-sun-maghrib",
        label: "Tuesdays, Fridays & Sundays -(7pm - 8pm WAT) Kids only",
      },
      {
        id: "tue-fri-sun-isha",
        label: "Tuesdays, Fridays & Sundays -(9pm - 10pm WAT)",
      },
    ],
  },
  "personalized-learning": {
    title: "Personalized Learning, Flexible timing",
    description: "One-on-one personalized sessions with flexible scheduling",
    basePriceNigeria: "₦40,000",
    basePriceInternational: "€55",
    basePaystackLink: "https://paystack.shop/pay/brv035zgz-",
    planType: "frequency",
    tuitionPlans: [
      {
        id: "2-classes-week",
        label: "2 classes per week",
        priceNigeria: "₦30,000",
        priceInternational: "€45",
        paystackLink: "https://paystack.shop/pay/cdcgdz9fin",
      },
      {
        id: "3-classes-week",
        label: "3 classes per week",
        priceNigeria: "₦40,000",
        priceInternational: "€55",
        paystackLink: "https://paystack.shop/pay/brv035zgz-",
      },
      {
        id: "5-classes-week",
        label: "5 classes per week",
        priceNigeria: "₦50,000",
        priceInternational: "€70",
        paystackLink: "https://paystack.shop/pay/fp001poksw",
      },
    ],
  },
  "arabic-fluency": {
    title: "Learn to Speak Arabic from beginner to fluent in 1 year",
    description: "Comprehensive Arabic language course for fluency",
    basePriceNigeria: "₦70,000",
    basePriceInternational: "€100",
    basePaystackLink: "https://paystack.shop/pay/q7rnvwvkhm",
    planType: "timeslot",
    tuitionPlans: [
      {
        id: "subh-class",
        label: "Subh Class (6am - 7am WAT)",
      },
      {
        id: "maghrib-class",
        label: "Maghrib Class (7pm - 8pm WAT) Kids only",
      },
      {
        id: "isha-class",
        label: "After Isha Class (9pm - 10pm WAT)",
      },
    ],
  },
}

export default function RegisterPage() {
  const params = useParams()
  const courseId = params.courseId as string
  const course = courses[courseId as keyof typeof courses]
  const router = useRouter()

  const [isNigeria, setIsNigeria] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [receiptFile, setReceiptFile] = useState<File | null>(null)
  const [selectedCountry, setSelectedCountry] = useState("")
  const [selectedNationality, setSelectedNationality] = useState("")
  const [availableStates, setAvailableStates] = useState<string[]>([])
  const [phoneCountryCode, setPhoneCountryCode] = useState("")
  const [parentPhoneCountryCode, setParentPhoneCountryCode] = useState("")
  const [selectedTuitionPlan, setSelectedTuitionPlan] = useState<TuitionPlan | null>(null)
  const [currentPrice, setCurrentPrice] = useState({ nigeria: "", international: "" })
  const [currentPaystackLink, setCurrentPaystackLink] = useState("")

  // 1. Add error state for inline validation
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({})

  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    phoneCountryCode: "",
    gender: "",
    age: "",
    nationality: "",
    country: "",
    state: "",
    parentContact: "",
    parentPhoneCountryCode: "",
    parentRelationship: "",
    employmentStatus: "",
    tuitionPlan: "",
    tuitionPlanLabel: "",
    hearAbout: "",
    comments: "",
  })

  useEffect(() => {
    // Set initial pricing
    if (course) {
      setCurrentPrice({
        nigeria: course.basePriceNigeria,
        international: course.basePriceInternational,
      })
      setCurrentPaystackLink(course.basePaystackLink)
    }
  }, [course])

  useEffect(() => {
    // Detect location
    const detectLocation = async () => {
      try {
        const response = await fetch("https://ipwho.is/")
        const data = await response.json()
        setIsNigeria(data.country_code === "NG")

        // Auto-select country and nationality based on location
        const detectedCountry = countries.find((c) => c.code === data.country_code)
        if (detectedCountry) {
          setSelectedCountry(detectedCountry.name)
          setSelectedNationality(detectedCountry.name)
          setPhoneCountryCode(detectedCountry.dialCode)
          setParentPhoneCountryCode(detectedCountry.dialCode)
          setAvailableStates(detectedCountry.states || [])

          setFormData((prev) => ({
            ...prev,
            country: detectedCountry.name,
            nationality: detectedCountry.name,
            phoneCountryCode: detectedCountry.dialCode,
            parentPhoneCountryCode: detectedCountry.dialCode,
          }))
        }
      } catch (error) {
        console.error("Error detecting location:", error)
      }
    }

    detectLocation()
  }, [])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when input changes
    setFormErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const handleCountryChange = (countryName: string) => {
    const country = countries.find((c) => c.name === countryName)
    if (country) {
      setSelectedCountry(countryName)
      setAvailableStates(country.states || [])
      handleInputChange("country", countryName)
      handleInputChange("state", "") // Reset state when country changes
    }
  }

  const handleNationalityChange = (nationality: string) => {
    setSelectedNationality(nationality)
    handleInputChange("nationality", nationality)
  }

  const handlePhoneCountryCodeChange = (dialCode: string) => {
    setPhoneCountryCode(dialCode)
    handleInputChange("phoneCountryCode", dialCode)
  }

  const handleParentPhoneCountryCodeChange = (dialCode: string) => {
    setParentPhoneCountryCode(dialCode)
    handleInputChange("parentPhoneCountryCode", dialCode)
  }

  const handleTuitionPlanChange = (planId: string) => {
    const plan = course.tuitionPlans.find((p) => p.id === planId)
    if (plan) {
      setSelectedTuitionPlan(plan)
      handleInputChange("tuitionPlan", planId)
      handleInputChange("tuitionPlanLabel", plan.label)

      // Update pricing based on plan
      if (course.planType === "frequency" && plan.priceNigeria && plan.priceInternational) {
        setCurrentPrice({
          nigeria: plan.priceNigeria,
          international: plan.priceInternational,
        })
        setCurrentPaystackLink(plan.paystackLink || course.basePaystackLink)
      } else {
        setCurrentPrice({
          nigeria: course.basePriceNigeria,
          international: course.basePriceInternational,
        })
        setCurrentPaystackLink(course.basePaystackLink)
      }
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setReceiptFile(file)
    }
  }

  // 2. Update validateForm to set errors for each field
  const validateForm = () => {
    const required = [
      "firstName",
      "lastName",
      "email",
      "phoneNumber",
      "phoneCountryCode",
      "gender",
      "age",
      "nationality",
      "country",
      "state",
      "parentContact",
      "parentPhoneCountryCode",
      "parentRelationship",
      "employmentStatus",
      "tuitionPlan",
      "hearAbout",
    ]
    const errors: { [key: string]: string } = {}
    for (const field of required) {
      if (!formData[field as keyof typeof formData]) {
        errors[field] = "This field is required"
      }
    }
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      alert("Please fill in all required fields")
      return
    }

    setIsSubmitting(true)

    try {
      const submitData = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        submitData.append(key, value)
      })

      submitData.append("courseId", courseId)
      submitData.append("courseName", course.title)
      submitData.append("price", isNigeria ? currentPrice.nigeria : currentPrice.international)
      submitData.append("isNigeria", isNigeria.toString())
      submitData.append("paystackLink", currentPaystackLink)

      if (receiptFile) {
        submitData.append("receipt", receiptFile)
      }

      const response = await fetch("/api/submit-registration", {
        method: "POST",
        body: submitData,
      })

      if (response.ok) {
        setShowSuccess(true)
        setTimeout(() => {
          setShowSuccess(false)
          router.push("/")
        }, 20000)
      } else {
        throw new Error("Submission failed")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("Error submitting form. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!course) {
    return <div>Course not found</div>
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <Card className="max-w-lg w-full">
          <CardContent className="p-8 text-center">
            <div className="animate-bounce mb-6">
              <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Registration Successful!</h2>
            <p className="text-gray-600 mb-8">
              Thank you for registering. We will get back to you via email as soon as possible with further instructions.
            </p>

            <div className="border-t pt-6">
              <p className="text-lg font-semibold text-gray-800 mb-6">For more enquiries, reach out to us:</p>

              <div className="flex justify-center space-x-4">
                {/* Instagram */}
                          <a
                            href="https://www.instagram.com/ad_dawwamuun_foundation?igsh=MWl2d3Y0cXRsZnhkbA%3D%3D&utm_source=qr"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
                            aria-label="Instagram"
                          >
                            <Instagram className="h-6 w-6 text-blue-600" />
                          </a>
                
                          {/* YouTube */}
                          <a
                            href="https://youtube.com/@ad-dawwamuun?si=wyk_0gRSxgQMlexz"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
                            aria-label="YouTube"
                          >
                            <Youtube className="h-6 w-6 text-red-600" />
                          </a>
                
                          {/* WhatsApp */}
                          <a
                            href="https://wa.me/message/ALHSM7JFT46ZG1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
                            aria-label="WhatsApp"
                          >
                            <Image src={whatsapp} alt="whatsapp logo" className="h-6 w-6 text-green-600"/>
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
                            <Linkedin className="h-6 w-6 text-blue-700" />
                          </a>
                
                          {/* X (Twitter) */}
                          <a
                            href="https://x.com/uafinstitute?s=21&t=fJcLx4feVpoF7q2Eewrv8g"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white bg-opacity-20 hover:bg-opacity-30 p-3 rounded-full transition-all duration-300 hover:scale-125 flex-shrink-0"
                            aria-label="X (Twitter)"
                          >
                            <Image src={x} alt="whatsapp logo" className="h-6 w-6 text-black"/>
                          </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Prepare options for dropdowns
  const countryOptions = countries.map((country) => ({
    value: country.name,
    label: country.name,
  }))

  const stateOptions = availableStates.map((state) => ({
    value: state,
    label: state,
  }))

  const phoneCodeOptions = countries.map((country) => ({
    value: country.dialCode,
    label: `${country.name} (${country.dialCode})`,
  }))

  const relationshipOptions = relationships.map((rel) => ({
    value: rel,
    label: rel,
  }))

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Course Registration</CardTitle>
            <CardDescription className="text-center">{course.title}</CardDescription>
            <div className="text-center">
              <span className="text-lg font-semibold text-blue-600">
                {isNigeria ? currentPrice.nigeria : currentPrice.international} per month
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    required
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    aria-invalid={!!formErrors.firstName}
                    aria-describedby={formErrors.firstName ? "firstName-error" : undefined}
                  />
                  {formErrors.firstName && (
                    <p className="text-xs text-red-600 mt-1" id="firstName-error">{formErrors.firstName}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="middleName">Middle Name</Label>
                  <Input
                    id="middleName"
                    value={formData.middleName}
                    onChange={(e) => handleInputChange("middleName", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  required
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  aria-invalid={!!formErrors.lastName}
                  aria-describedby={formErrors.lastName ? "lastName-error" : undefined}
                />
                {formErrors.lastName && (
                  <p className="text-xs text-red-600 mt-1" id="lastName-error">{formErrors.lastName}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  aria-invalid={!!formErrors.email}
                  aria-describedby={formErrors.email ? "email-error" : undefined}
                />
                {formErrors.email && (
                  <p className="text-xs text-red-600 mt-1" id="email-error">{formErrors.email}</p>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label>Phone Country Code *</Label>
                  <Combobox
                    options={phoneCodeOptions}
                    value={phoneCountryCode}
                    onValueChange={handlePhoneCountryCodeChange}
                    placeholder="Select country code"
                    searchPlaceholder="Search countries..."
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="phoneNumber">Phone Number *</Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    required
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                    aria-invalid={!!formErrors.phoneNumber}
                    aria-describedby={formErrors.phoneNumber ? "phoneNumber-error" : undefined}
                  />
                  {formErrors.phoneNumber && (
                    <p className="text-xs text-red-600 mt-1" id="phoneNumber-error">{formErrors.phoneNumber}</p>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                  {formErrors.gender && (
                    <p className="text-xs text-red-600 mt-1">{formErrors.gender}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="age">Age *</Label>
                  <Input
                    id="age"
                    type="number"
                    required
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                    aria-invalid={!!formErrors.age}
                    aria-describedby={formErrors.age ? "age-error" : undefined}
                  />
                  {formErrors.age && (
                    <p className="text-xs text-red-600 mt-1" id="age-error">{formErrors.age}</p>
                  )}
                </div>
              </div>

              <div>
                <Label>Nationality *</Label>
                <Combobox
                  options={countryOptions}
                  value={selectedNationality}
                  onValueChange={handleNationalityChange}
                  placeholder="Select nationality"
                  searchPlaceholder="Search countries..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Country *</Label>
                  <Combobox
                    options={countryOptions}
                    value={selectedCountry}
                    onValueChange={handleCountryChange}
                    placeholder="Select country"
                    searchPlaceholder="Search countries..."
                  />
                </div>
                <div>
                  <Label>State/County *</Label>
                  <Combobox
                    options={stateOptions}
                    value={formData.state}
                    onValueChange={(value) => handleInputChange("state", value)}
                    placeholder="Select state"
                    searchPlaceholder="Search states..."
                    emptyText="Please select a country first"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label>Parent's Country Code *</Label>
                    <Combobox
                      options={phoneCodeOptions}
                      value={parentPhoneCountryCode}
                      onValueChange={handleParentPhoneCountryCodeChange}
                      placeholder="Select country code"
                      searchPlaceholder="Search countries..."
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="parentContact">Parent/Guardian Contact *</Label>
                    <Input
                      id="parentContact"
                      required
                      placeholder=""
                      value={formData.parentContact}
                      onChange={(e) => handleInputChange("parentContact", e.target.value)}
                      aria-invalid={!!formErrors.parentContact}
                      aria-describedby={formErrors.parentContact ? "parentContact-error" : undefined}
                    />
                    {formErrors.parentContact && (
                      <p className="text-xs text-red-600 mt-1" id="parentContact-error">{formErrors.parentContact}</p>
                    )}
                  </div>
                </div>
                <div>
                  <Label>Relationship *</Label>
                  <Combobox
                    options={relationshipOptions}
                    value={formData.parentRelationship}
                    onValueChange={(value) => handleInputChange("parentRelationship", value)}
                    placeholder="Select relationship"
                    searchPlaceholder="Search relationships..."
                  />
                </div>
                <p className="text-xs text-gray-600">
                  This serves as alternative contact in case we can't reach you. For parents registering for their kids,
                  please indicate.
                </p>
              </div>

              <div>
                <Label htmlFor="employmentStatus">Employment Status *</Label>
                <Select value={formData.employmentStatus} onValueChange={(value) => handleInputChange("employmentStatus", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select employment status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="employed">Employed</SelectItem>
                    <SelectItem value="self-employed">Self-employed</SelectItem>
                    <SelectItem value="job-seeking">Job seeking/Unemployed</SelectItem>
                    <SelectItem value="undergraduate">Undergraduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="tuitionPlan">
                  {course.planType === "schedule" && "Class Schedule *"}
                  {course.planType === "frequency" && "Classes Per Week *"}
                  {course.planType === "timeslot" && "Preferred Time Slot *"}
                </Label>
                <Select value={formData.tuitionPlan} onValueChange={handleTuitionPlanChange}>
                  <SelectTrigger>
                    <SelectValue
                      placeholder={
                        course.planType === "schedule"
                          ? "Select your preferred schedule"
                          : course.planType === "frequency"
                            ? "Select classes per week"
                            : "Select your preferred time slot"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {course.tuitionPlans.map((plan) => (
                      <SelectItem key={plan.id} value={plan.id}>
                        <div className="flex flex-col">
                          <span>{plan.label}</span>
                          {plan.priceNigeria && (
                            <span className="text-xs text-gray-500">
                              {isNigeria ? plan.priceNigeria : plan.priceInternational} per month
                            </span>
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {course.planType === "schedule" && (
                  <p className="text-xs text-gray-600 mt-2">Choose your preferred days and time slot for classes</p>
                )}
                {course.planType === "frequency" && (
                  <p className="text-xs text-gray-600 mt-2">Price varies based on number of classes per week</p>
                )}
              </div>

              <div>
                <Label htmlFor="hearAbout">How did you hear about Ad-dawwamuun? *</Label>
                <Input
                  id="hearAbout"
                  required
                  value={formData.hearAbout}
                  onChange={(e) => handleInputChange("hearAbout", e.target.value)}
                  aria-invalid={!!formErrors.hearAbout}
                  aria-describedby={formErrors.hearAbout ? "hearAbout-error" : undefined}
                />
                {formErrors.hearAbout && (
                  <p className="text-xs text-red-600 mt-1" id="hearAbout-error">{formErrors.hearAbout}</p>
                )}
              </div>

              <div>
                <Label htmlFor="comments">Comments/Suggestions</Label>
                <Textarea
                  id="comments"
                  rows={4}
                  value={formData.comments}
                  onChange={(e) => handleInputChange("comments", e.target.value)}
                />
              </div>

              {/* Payment Section */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Payment Information (Optional)</h3>

                {isNigeria ? (
                  <div className="bg-blue-50 p-6 rounded-lg mb-4">
                    <h4 className="font-semibold mb-3"> Payment Details</h4>
                    <div className="space-y-2 text-sm">
                      <p>
                        <strong>Bank Name:</strong> Moniepoint MFB
                      </p>
                      <p>
                        <strong>Account Name:</strong> AD-DAWWAMUUN ISLAMIC FOUNDATION - AD-DAWWAMUUN ISLAMIC FOUNDATION
                      </p>
                      <p>
                        <strong>Account Number:</strong> 7018580898
                      </p>
                      <p>
                        <strong>Amount:</strong> {currentPrice.nigeria}
                      </p>
                    </div>
                    <p className="text-xs text-gray-600 mt-3">Please you can the payment and upload your receipt below. Instant Payment is optional</p>
                  </div>
                ) : (
                  <div className="bg-green-50 p-6 rounded-lg mb-4">
                    <h4 className="font-semibold mb-3"> Payment (Optional)</h4>
                    <p className="text-sm mb-3">Amount: {currentPrice.international}</p>
                    <a
                      href={currentPaystackLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Pay with Paystack
                    </a>
                    <p className="text-xs text-gray-600 mt-3">After payment, upload your receipt below.</p>
                  </div>
                )}

                {/* 5. Improve file upload UI */}
                <div>
                  <Label htmlFor="receipt">Upload Payment Receipt (Optional)</Label>
                  <div className="mt-2">
                    <label htmlFor="receipt" className="cursor-pointer block">
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                        <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-600">
                          {receiptFile ? receiptFile.name : "Click to upload receipt (JPG, PNG, PDF, max 5MB)"}
                        </p>
                      </div>
                    </label>
                    <input
                      id="receipt"
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Registration"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
