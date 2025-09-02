'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'

export default function FranchiseOpportunitiesForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    businessName: '',
    industry: '',
    investmentRequired: '',
    franchiseFee: '',
    royaltyFee: '',
    trainingSupport: '',
    numberOfOutlets: '',
    locationAvailability: '',
    description: '',
    contactPerson: '',
    contactEmail: '',
    contactPhone: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log('Franchise Opportunities Data:', formData)
    // API integration here
    router.push('/success')
  }

  return (
    <Card className="max-w-3xl mx-auto my-10 shadow-lg">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-4">Franchise Opportunities Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <Label>Business Name</Label>
            <Input
              name="businessName"
              value={formData.businessName}
              onChange={handleChange}
              placeholder="Enter business name"
              required
            />
          </div>

          <div>
            <Label>Industry</Label>
            <Input
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              placeholder="E.g., Food & Beverage, Retail, Education"
              required
            />
          </div>

          <div>
            <Label>Investment Required (₹ / $)</Label>
            <Input
              name="investmentRequired"
              value={formData.investmentRequired}
              onChange={handleChange}
              placeholder="Enter investment amount"
              required
            />
          </div>

          <div>
            <Label>Franchise Fee</Label>
            <Input
              name="franchiseFee"
              value={formData.franchiseFee}
              onChange={handleChange}
              placeholder="Enter franchise fee"
              required
            />
          </div>

          <div>
            <Label>Royalty Fee (%)</Label>
            <Input
              name="royaltyFee"
              value={formData.royaltyFee}
              onChange={handleChange}
              placeholder="Enter royalty fee percentage"
            />
          </div>

          <div>
            <Label>Training & Support</Label>
            <Textarea
              name="trainingSupport"
              value={formData.trainingSupport}
              onChange={handleChange}
              placeholder="Describe training and support offered"
            />
          </div>

          <div>
            <Label>Number of Existing Outlets</Label>
            <Input
              name="numberOfOutlets"
              value={formData.numberOfOutlets}
              onChange={handleChange}
              placeholder="Enter number of outlets"
            />
          </div>

          <div>
            <Label>Location Availability</Label>
            <Input
              name="locationAvailability"
              value={formData.locationAvailability}
              onChange={handleChange}
              placeholder="E.g., All India, Selected States, International"
            />
          </div>

          <div>
            <Label>Business Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide details about the franchise opportunity"
              required
            />
          </div>

          <div>
            <Label>Contact Person</Label>
            <Input
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              placeholder="Enter contact person name"
              required
            />
          </div>

          <div>
            <Label>Contact Email</Label>
            <Input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div>
            <Label>Contact Phone</Label>
            <Input
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              placeholder="Enter phone number"
              required
            />
          </div>

          <Button type="submit" className="w-full">Submit Franchise Opportunity</Button>
        </form>
      </CardContent>
    </Card>
  )
}
