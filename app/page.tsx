import { LoginForm } from "@/components/auth/login-form"

export default function HomePage() {
  // In a real app, check authentication status here
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">PHC Collaboration System</h1>
          <p className="text-gray-600">Ibadan North LGA Healthcare Network</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
