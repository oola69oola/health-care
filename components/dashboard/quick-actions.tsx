import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Send, FileText, Users } from "lucide-react"
import Link from "next/link"

const actions = [
  {
    title: "New Patient Record",
    description: "Register a new patient",
    icon: Plus,
    href: "/patients/new",
    color: "bg-blue-500 hover:bg-blue-600",
  },
  {
    title: "Create Referral",
    description: "Refer patient to another center",
    icon: Send,
    href: "/referrals/new",
    color: "bg-green-500 hover:bg-green-600",
  },
  {
    title: "View All Patients",
    description: "Browse patient records",
    icon: Users,
    href: "/patients",
    color: "bg-purple-500 hover:bg-purple-600",
  },
  {
    title: "Generate Report",
    description: "Create activity report",
    icon: FileText,
    href: "/reports",
    color: "bg-orange-500 hover:bg-orange-600",
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action) => (
            <Link key={action.title} href={action.href}>
              <Button variant="outline" className="w-full justify-start h-auto p-4 bg-transparent">
                <div className={`p-2 rounded-md mr-3 ${action.color}`}>
                  <action.icon className="h-4 w-4 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-sm text-gray-500">{action.description}</div>
                </div>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
