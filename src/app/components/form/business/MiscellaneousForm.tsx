"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export default function BusinessMiscellaneousForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    contactName: "",
    phone: "",
    email: "",
    price: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Submitted Data:", formData)
    alert("Miscellaneous Business Listing Submitted!")
  }

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-md">
      <CardContent>
        <h2 className="text-2xl font-bold mb-4">Business Miscellaneous Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <Label>Title</Label>
            <Input name="title" value={formData.title} onChange={handleChange} placeholder="Enter listing title" required />
          </div>

          <div>
            <Label>Description</Label>
            <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Enter details about your listing" required />
          </div>

          <div>
            <Label>Category</Label>
            <Input name="category" value={formData.category} onChange={handleChange} placeholder="e.g. Services, Supplies, Misc." />
          </div>

          <div>
            <Label>Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} placeholder="Enter city or address" />
          </div>

          <div>
            <Label>Price (if applicable)</Label>
            <Input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Enter price or leave blank" />
          </div>

          <div>
            <Label>Contact Name</Label>
            <Input name="contactName" value={formData.contactName} onChange={handleChange} placeholder="Enter your name" required />
          </div>

          <div>
            <Label>Phone</Label>
            <Input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter phone number" required />
          </div>

          <div>
            <Label>Email</Label>
            <Input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email address" required />
          </div>

          <Button type="submit" className="w-full">Submit</Button>
        </form>
      </CardContent>
    </Card>
  )
}
