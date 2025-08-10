import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Pill, Package, AlertCircle, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Prescriptions",
    value: "34",
    change: "Pending today",
    changeType: "neutral" as const,
    icon: Pill,
  },
  {
    title: "Dispensed",
    value: "89",
    change: "+15 today",
    changeType: "positive" as const,
    icon: Package,
  },
  {
    title: "Low Stock Items",
    value: "7",
    change: "Need reorder",
    changeType: "negative" as const,
    icon: AlertCircle,
  },
  {
    title: "Inventory Value",
    value: "₦2.4M",
    change: "+5% this month",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
]

export function PharmacyStats() {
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
