'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'

export default function FreelanceContractorForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    category: 'Freelance / Contractor',
    serviceType: '',
    skills: '',
    description: '',
    hourlyRate: '',
    projectRate: '',
    availability: '',
    location: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form Submitted:', formData)
    // API call -> /post/business/freelance
    router.push('/success')
  }

  return (
    <Card className="max-w-2xl mx-auto mt-6 shadow-lg">
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Post Freelance / Contractor Service</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title */}
          <div>
            <Label>Service Title</Label>
            <Input name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Web Developer, Graphic Designer" required />
          </div>

          {/* Service Type */}
          <div>
            <Label>Service Type</Label>
            <Input name="serviceType" value={formData.serviceType} onChange={handleChange} placeholder="e.g. Web Development, Content Writing" required />
          </div>

          {/* Skills */}
          <div>
            <Label>Skills</Label>
            <Input name="skills" value={formData.skills} onChange={handleChange} placeholder="e.g. React, Photoshop, SEO" />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Describe your services..." required />
          </div>

          {/* Rates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Hourly Rate (₹)</Label>
              <Input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleChange} placeholder="e.g. 500/hr" />
            </div>
            <div>
              <Label>Project Rate (₹)</Label>
              <Input type="number" name="projectRate" value={formData.projectRate} onChange={handleChange} placeholder="e.g. 15000/project" />
            </div>
          </div>

          {/* Availability */}
          <div>
            <Label>Availability</Label>
            <Input name="availability" value={formData.availability} onChange={handleChange} placeholder="e.g. Part-time, Full-time, Flexible" />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Remote, Chennai, Bangalore" />
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Contact Name</Label>
              <Input name="contactName" value={formData.contactName} onChange={handleChange} required />
            </div>
            <div>
              <Label>Contact Email</Label>
              <Input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} required />
            </div>
          </div>
          <div>
            <Label>Contact Phone</Label>
            <Input type="tel" name="contactPhone" value={formData.contactPhone} onChange={handleChange} placeholder="+91 9876543210" />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full mt-4">Post Service</Button>
        </form>
      </CardContent>
    </Card>
  )
}
