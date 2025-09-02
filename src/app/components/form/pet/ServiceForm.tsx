'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'

export default function PetServiceForm() {
  const [formData, setFormData] = useState({
    serviceType: '',
    petType: '',
    serviceProviderName: '',
    experience: '',
    location: '',
    availability: '',
    price: '',
    contactNumber: '',
    email: '',
    description: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Pet Service Form Data:', formData)
  }

  return (
    <Card className="max-w-2xl mx-auto my-6 shadow-lg">
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Pet Service Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Service Type */}
          <div>
            <Label>Service Type</Label>
            <Select onValueChange={(value) => handleSelectChange('serviceType', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="grooming">Grooming</SelectItem>
                <SelectItem value="training">Training</SelectItem>
                <SelectItem value="boarding">Boarding</SelectItem>
                <SelectItem value="walking">Walking</SelectItem>
                <SelectItem value="vet">Veterinary</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Pet Type */}
          <div>
            <Label>Pet Type</Label>
            <Select onValueChange={(value) => handleSelectChange('petType', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select pet type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dog">Dog</SelectItem>
                <SelectItem value="cat">Cat</SelectItem>
                <SelectItem value="bird">Bird</SelectItem>
                <SelectItem value="rabbit">Rabbit</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Service Provider Name */}
          <div>
            <Label>Service Provider Name</Label>
            <Input name="serviceProviderName" value={formData.serviceProviderName} onChange={handleChange} />
          </div>

          {/* Experience */}
          <div>
            <Label>Experience (in years)</Label>
            <Input type="number" name="experience" value={formData.experience} onChange={handleChange} />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} />
          </div>

          {/* Availability */}
          <div>
            <Label>Availability</Label>
            <Input placeholder="e.g., Weekdays 9AM - 6PM" name="availability" value={formData.availability} onChange={handleChange} />
          </div>

          {/* Price */}
          <div>
            <Label>Price (per session / hour)</Label>
            <Input type="number" name="price" value={formData.price} onChange={handleChange} />
          </div>

          {/* Contact Number */}
          <div>
            <Label>Contact Number</Label>
            <Input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} />
          </div>

          {/* Email */}
          <div>
            <Label>Email</Label>
            <Input type="email" name="email" value={formData.email} onChange={handleChange} />
          </div>

          {/* Description */}
          <div>
            <Label>Service Description</Label>
            <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Describe your pet service..." />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">Submit Pet Service</Button>
        </form>
      </CardContent>
    </Card>
  )
}
