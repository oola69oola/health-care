import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Building, Activity, Shield } from "lucide-react"

const stats = [
  {
    title: "Total Users",
    value: "127",
    change: "+5 this month",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "PHC Centers",
    value: "5",
    change: "All active",
    changeType: "positive" as const,
    icon: Building,
  },
  {
    title: "System Uptime",
    value: "99.9%",
    change: "Last 30 days",
    changeType: "positive" as const,
    icon: Activity,
  },
  {
    title: "Security Score",
    value: "A+",
    change: "NDPR Compliant",
    changeType: "positive" as const,
    icon: Shield,
  },
]

export function AdminStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <p
              className={`text-xs ${
                stat.changeType === "positive"
                  ? "text-green-600"
                  : stat.changeType === "negative"
                    ? "text-red-600"
                    : "text-gray-600"
              }`}
            >
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
