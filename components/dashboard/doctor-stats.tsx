import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, FileText, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Today's Patients",
    value: "24",
    change: "+3 from yesterday",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    title: "Appointments",
    value: "18",
    change: "2 pending",
    changeType: "neutral" as const,
    icon: Calendar,
  },
  {
    title: "Referrals Made",
    value: "7",
    change: "+2 this week",
    changeType: "positive" as const,
    icon: FileText,
  },
  {
    title: "Patient Satisfaction",
    value: "96%",
    change: "+2% this month",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
]

export function DoctorStats() {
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
