"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Send } from "lucide-react"

export default function NewReferralPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [referralData, setReferralData] = useState({
    patientId: "",
    receivingCenter: "",
    reason: "",
    clinicalSummary: "",
    urgencyLevel: "",
    expectedDate: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/referrals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(referralData),
      })

      const data = await response.json()

      if (data.success) {
        router.push("/referrals")
      } else {
        alert(data.error || "Failed to create referral")
      }
    } catch (error) {
      alert("Network error. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">New Referral</h1>
            <p className="text-gray-600">Create a new patient referral</p>
          </div>
        </div>

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Referral Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="patientId">Patient *</Label>
                <Select
                  value={referralData.patientId}
                  onValueChange={(value) => setReferralData({ ...referralData, patientId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient1">Adunni Olatunji - PHC001001</SelectItem>
                    <SelectItem value="patient2">Tunde Ogundimu - PHC002001</SelectItem>
                    <SelectItem value="patient3">Kemi Adebayo - PHC001002</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="receivingCenter">Receiving PHC Center *</Label>
                <Select
                  value={referralData.receivingCenter}
                  onValueChange={(value) => setReferralData({ ...referralData, receivingCenter: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select receiving center" />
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

              <div>
                <Label htmlFor="urgencyLevel">Urgency Level *</Label>
                <Select
                  value={referralData.urgencyLevel}
                  onValueChange={(value) => setReferralData({ ...referralData, urgencyLevel: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select urgency level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="expectedDate">Expected Date</Label>
                <Input
                  id="expectedDate"
                  type="date"
                  value={referralData.expectedDate}
                  onChange={(e) => setReferralData({ ...referralData, expectedDate: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="reason">Reason for Referral *</Label>
                <Textarea
                  id="reason"
                  placeholder="Describe the reason for referral..."
                  value={referralData.reason}
                  onChange={(e) => setReferralData({ ...referralData, reason: e.target.value })}
                  rows={3}
                  required
                />
              </div>

              <div>
                <Label htmlFor="clinicalSummary">Clinical Summary</Label>
                <Textarea
                  id="clinicalSummary"
                  placeholder="Provide clinical summary and relevant medical history..."
                  value={referralData.clinicalSummary}
                  onChange={(e) => setReferralData({ ...referralData, clinicalSummary: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="flex justify-end space-x-4 pt-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  <Send className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Creating..." : "Create Referral"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
