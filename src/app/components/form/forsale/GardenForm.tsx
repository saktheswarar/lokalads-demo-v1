'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'

export default function GardenOutdoorForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData.entries())

    try {
      const res = await fetch('/api/post/garden-outdoor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        router.push('/success')
      } else {
        console.error('Failed to submit')
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="max-w-2xl mx-auto mt-10 shadow-lg">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-6">Garden & Outdoor Listing</h2>
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <Label>Title</Label>
            <Input name="title" placeholder="e.g., Outdoor Swing Chair" required />
          </div>

          {/* Category */}
          <div>
            <Label>Category</Label>
            <Select name="category">
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="plants">Plants</SelectItem>
                <SelectItem value="outdoor-furniture">Outdoor Furniture</SelectItem>
                <SelectItem value="gardening-tools">Gardening Tools</SelectItem>
                <SelectItem value="barbecue">Barbecue / Grills</SelectItem>
                <SelectItem value="decor">Garden Decor</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Condition */}
          <div>
            <Label>Condition</Label>
            <Select name="condition">
              <SelectTrigger>
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="like-new">Like New</SelectItem>
                <SelectItem value="used">Used</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Material */}
          <div>
            <Label>Material</Label>
            <Input name="material" placeholder="e.g., Wood, Metal, Plastic" />
          </div>

          {/* Price */}
          <div>
            <Label>Price</Label>
            <Input type="number" name="price" placeholder="Enter price" required />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input name="location" placeholder="Enter location" required />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea name="description" placeholder="Provide details about the item" />
          </div>

          {/* Contact */}
          <div>
            <Label>Contact Number</Label>
            <Input type="tel" name="contact" placeholder="Enter contact number" required />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Submitting...' : 'Post Listing'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
