import { type NextRequest, NextResponse } from "next/server"

// Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    // Extract form fields
    const registrationData = {
      firstName: formData.get("firstName"),
      middleName: formData.get("middleName") || "",
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phoneNumber: formData.get("phoneNumber"),
      phoneCountryCode: formData.get("phoneCountryCode"),
      gender: formData.get("gender"),
      age: formData.get("age"),
      nationality: formData.get("nationality"),
      country: formData.get("country"),
      state: formData.get("state"),
      parentContact: formData.get("parentContact"),
      parentPhoneCountryCode: formData.get("parentPhoneCountryCode"),
      parentRelationship: formData.get("parentRelationship"),
      employmentStatus: formData.get("employmentStatus"),
      tuitionPlan: formData.get("tuitionPlan"),
      tuitionPlanLabel: formData.get("tuitionPlanLabel"),
      hearAbout: formData.get("hearAbout"),
      comments: formData.get("comments") || "",
      courseId: formData.get("courseId"),
      courseName: formData.get("courseName"),
      price: formData.get("price"),
      isNigeria: formData.get("isNigeria"),
      paystackLink: formData.get("paystackLink"),
      timestamp: new Date().toISOString(),
      hasReceipt: "No",
      receiptFileName: "",
    }

    // Handle file upload (receipt)
    const receiptFile = formData.get("receipt") as File
    let fileData = null

    if (receiptFile && receiptFile.size > 0) {
      // Convert file to base64 for sending to Apps Script
      const arrayBuffer = await receiptFile.arrayBuffer()
      const base64 = Buffer.from(arrayBuffer).toString("base64")

      fileData = {
        name: receiptFile.name,
        mimeType: receiptFile.type,
        data: base64,
        size: receiptFile.size,
      }

      registrationData.hasReceipt = "Yes"
      registrationData.receiptFileName = receiptFile.name
    } else {
      registrationData.hasReceipt = "No"
      registrationData.receiptFileName = ""
    }

    // Prepare data for Google Apps Script
    const scriptData = {
      ...registrationData,
      file: fileData,
    }

    // Send to Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(scriptData),
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Google Script responded with status: ${response.status}, ${errorText}`)
    }

    const result = await response.json()

    if (!result.success) {
      throw new Error(result.error || "Unknown error from Google Script")
    }

    return NextResponse.json({
      success: true,
      message: "Registration submitted successfully",
      data: result,
    })
  } catch (error) {
    console.error("Error submitting registration:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to submit registration",
      },
      { status: 500 },
    )
  }
}
