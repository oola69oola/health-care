"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, BarChart3, Users, TrendingUp } from "lucide-react"
import { useState } from "react"

export default function ReportsPage() {
  const [reportType, setReportType] = useState("")
  const [dateRange, setDateRange] = useState<any>(null)

  const reportTemplates = [
    {
      id: "patient-summary",
      title: "Patient Summary Report",
      description: "Overview of patient registrations and demographics",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      id: "referral-analytics",
      title: "Referral Analytics",
      description: "Analysis of referral patterns and outcomes",
      icon: TrendingUp,
      color: "bg-green-500",
    },
    {
      id: "activity-report",
      title: "Activity Report",
      description: "Healthcare professional activity and performance",
      icon: BarChart3,
      color: "bg-purple-500",
    },
    {
      id: "compliance-report",
      title: "NDPR Compliance Report",
      description: "Data protection and privacy compliance status",
      icon: FileText,
      color: "bg-orange-500",
    },
  ]

  const recentReports = [
    {
      id: "1",
      name: "Monthly Patient Summary - January 2024",
      type: "Patient Summary",
      generatedDate: "2024-01-31",
      status: "Ready",
    },
    {
      id: "2",
      name: "Referral Analytics Q4 2023",
      type: "Referral Analytics",
      generatedDate: "2024-01-15",
      status: "Ready",
    },
    {
      id: "3",
      name: "Weekly Activity Report",
      type: "Activity Report",
      generatedDate: "2024-01-28",
      status: "Processing",
    },
  ]

  const handleGenerateReport = () => {
    if (!reportType) {
      alert("Please select a report type")
      return
    }

    // In production, this would trigger report generation
    alert(`Generating ${reportType} report...`)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Generate and download healthcare system reports</p>
        </div>

        {/* Report Generation */}
        <Card>
          <CardHeader>
            <CardTitle>Generate New Report</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Report Type</label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient-summary">Patient Summary</SelectItem>
                    <SelectItem value="referral-analytics">Referral Analytics</SelectItem>
                    <SelectItem value="activity-report">Activity Report</SelectItem>
                    <SelectItem value="compliance-report">NDPR Compliance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Date Range</label>
                <DatePickerWithRange date={dateRange} setDate={setDateRange} />
              </div>

              <div className="flex items-end">
                <Button onClick={handleGenerateReport} className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Report Templates */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Report Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportTemplates.map((template) => (
              <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className={`${template.color} p-3 rounded-lg w-fit mb-4`}>
                    <template.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{template.title}</h3>
                  <p className="text-sm text-gray-600">{template.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReports.map((report) => (
                <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-100 p-2 rounded-lg">
                      <FileText className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{report.name}</h4>
                      <p className="text-sm text-gray-600">
                        {report.type} • Generated on {report.generatedDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant={report.status === "Ready" ? "default" : "secondary"}>{report.status}</Badge>
                    {report.status === "Ready" && (
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
