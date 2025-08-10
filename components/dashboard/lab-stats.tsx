import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TestTube, Clock, CheckCircle, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Tests Pending",
    value: "18",
    change: "Due today",
    changeType: "neutral" as const,
    icon: TestTube,
  },
  {
    title: "Tests Completed",
    value: "45",
    change: "+12 today",
    changeType: "positive" as const,
    icon: CheckCircle,
  },
  {
    title: "Avg. Turnaround",
    value: "2.5h",
    change: "-30min improved",
    changeType: "positive" as const,
    icon: Clock,
  },
  {
    title: "Critical Results",
    value: "3",
    change: "Require attention",
    changeType: "negative" as const,
    icon: AlertTriangle,
  },
]

export function LabStats() {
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
