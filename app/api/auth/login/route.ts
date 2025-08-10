import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

// Mock user data - in production, this would query the database
const mockUsers = [
  {
    id: "660e8400-e29b-41d4-a716-446655440001",
    email: "dr.adebayo@phc.oyo.gov.ng",
    password: "password123", // In production, this would be hashed
    full_name: "Dr. Adebayo Johnson",
    role: "doctor",
    center_name: "Agodi PHC Center",
  },
  {
    id: "660e8400-e29b-41d4-a716-446655440002",
    email: "dr.fatima@phc.oyo.gov.ng",
    password: "password123",
    full_name: "Dr. Fatima Bello",
    role: "doctor",
    center_name: "Bodija PHC Center",
  },
  {
    id: "660e8400-e29b-41d4-a716-446655440003",
    email: "nurse.aisha@phc.oyo.gov.ng",
    password: "password123",
    full_name: "Nurse Aisha Mahmud",
    role: "nurse",
    center_name: "Sango PHC Center",
  },
]

export async function POST(request: NextRequest) {
  try {
    const { email, password, role, center } = await request.json()

    // Validate input
    if (!email || !password || !role || !center) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Find user by email
    const user = mockUsers.find((u) => u.email === email)

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Validate password (in production, use bcrypt.compare)
    if (user.password !== password) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Validate role and center match
    if (user.role !== role) {
      return NextResponse.json({ error: "Role mismatch" }, { status: 401 })
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
        center: user.center_name,
      },
      process.env.JWT_SECRET || "fallback-secret",
      { expiresIn: "24h" },
    )

    // Log successful login (audit trail)
    console.log(`User ${user.email} logged in successfully at ${new Date().toISOString()}`)

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.full_name,
        email: user.email,
        role: user.role,
        center: user.center_name,
      },
      token,
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
