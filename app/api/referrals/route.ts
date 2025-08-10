import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const referralData = await request.json()

    // Validate required fields
    const requiredFields = ["patientId", "receivingCenter", "reason", "urgencyLevel"]
    for (const field of requiredFields) {
      if (!referralData[field]) {
        return NextResponse.json({ error: `${field} is required` }, { status: 400 })
      }
    }

    // In production, insert into database
    const newReferral = {
      id: `ref-${Date.now()}`,
      referral_number: `REF${new Date().getFullYear()}${String(Date.now()).slice(-6)}`,
      ...referralData,
      status: "Pending",
      created_at: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        success: true,
        referral: newReferral,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating referral:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
