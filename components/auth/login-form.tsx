"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, Hospital } from "lucide-react"

export function LoginForm() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    role: "",
    center: "",
    fullName: "",
    phone: "",
  })
  const [isSignup, setIsSignup] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const endpoint = isSignup ? "/api/auth/signup" : "/api/auth/login"
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      })

      const data = await response.json()

      if (data.success) {
        localStorage.setItem("user", JSON.stringify(data.user))
        localStorage.setItem("token", data.token)
        router.push("/dashboard")
      } else {
        alert(data.error || "Authentication failed")
      }
    } catch (error) {
      alert("Network error. Please try again.")
    }
  }

  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <Hospital className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <CardTitle className="text-2xl text-center">{isSignup ? "Sign Up" : "Sign In"}</CardTitle>
        <CardDescription className="text-center">
          {isSignup ? "Create a new account" : "Access the healthcare collaboration platform"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="doctor@phc.gov.ng"
              value={credentials.email}
              onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              required
            />
          </div>

          {isSignup && (
            <>
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Dr. John Doe"
                  value={credentials.fullName || ""}
                  onChange={(e) => setCredentials({ ...credentials, fullName: e.target.value })}
                  required={isSignup}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+234 803 123 4567"
                  value={credentials.phone || ""}
                  onChange={(e) => setCredentials({ ...credentials, phone: e.target.value })}
                  required={isSignup}
                />
              </div>
            </>
          )}

          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select value={credentials.role} onValueChange={(value) => setCredentials({ ...credentials, role: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="doctor">Doctor</SelectItem>
                <SelectItem value="nurse">Nurse</SelectItem>
                <SelectItem value="admin">Administrator</SelectItem>
                <SelectItem value="lab-tech">Lab Technician</SelectItem>
                <SelectItem value="pharmacist">Pharmacist</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="center">PHC Center</Label>
            <Select
              value={credentials.center}
              onValueChange={(value) => setCredentials({ ...credentials, center: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select your center" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="agodi">Agodi PHC Center</SelectItem>
                <SelectItem value="bodija">Bodija PHC Center</SelectItem>
                <SelectItem value="inalende">Inalende PHC Center</SelectItem>
                <SelectItem value="mokola">Mokola PHC Center</SelectItem>
                <SelectItem value="sango">Sango PHC Center</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={
              !credentials.email ||
              !credentials.password ||
              !credentials.role ||
              !credentials.center ||
              (isSignup && (!credentials.fullName || !credentials.phone))
            }
          >
            <Shield className="mr-2 h-4 w-4" />
            {isSignup ? "Create Account" : "Sign In Securely"}
          </Button>
        </form>

        <div className="mt-4 text-center">
          <Button type="button" variant="link" onClick={() => setIsSignup(!isSignup)} className="text-sm">
            {isSignup ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
          </Button>
        </div>

        <div className="mt-4 text-center text-sm text-gray-600">
          <p>Protected by NDPR-compliant security measures</p>
        </div>
      </CardContent>
    </Card>
  )
}
