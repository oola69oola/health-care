import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

export async function POST(request: NextRequest) {
  try {
    const { email, password, fullName, phone, role, center } = await request.json()

    // Validate input
    if (!email || !password || !fullName || !phone || !role || !center) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Validate password strength
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    // In production, check if user already exists
    // const existingUser = await db.query('SELECT * FROM users WHERE email = $1', [email])

    // Mock check for existing user
    const existingUsers = ["dr.adebayo@phc.oyo.gov.ng", "dr.fatima@phc.oyo.gov.ng"]

    if (existingUsers.includes(email)) {
      return NextResponse.json({ error: "User already exists with this email" }, { status: 409 })
    }

    // In production, hash password and insert into database
    // const hashedPassword = await bcrypt.hash(password, 10)
    // const newUser = await db.query('INSERT INTO users (...) VALUES (...)')

    // Mock user creation
    const newUser = {
      id: `660e8400-e29b-41d4-a716-${Date.now()}`,
      email,
      full_name: fullName,
      role,
      center_name: center,
      phone,
      created_at: new Date().toISOString(),
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: newUser.id,
        email: newUser.email,
        role: newUser.role,
        center: newUser.center_name,
      },
      process.env.JWT_SECRET || "fallback-secret",
      { expiresIn: "24h" },
    )

    // Log successful signup (audit trail)
    console.log(`New user ${newUser.email} registered successfully at ${new Date().toISOString()}`)

    return NextResponse.json(
      {
        success: true,
        user: {
          id: newUser.id,
          name: newUser.full_name,
          email: newUser.email,
          role: newUser.role,
          center: newUser.center_name,
        },
        token,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
