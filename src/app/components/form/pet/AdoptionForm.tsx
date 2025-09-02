'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePostFormStore } from '../../../../app/post/store/postFormStore'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function PetAdoptionForm() {
  const router = useRouter()
  const { formData, setFormData } = usePostFormStore()
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/post/pet/adoption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        router.push('/success')
      } else {
        console.error('Failed to submit pet adoption form')
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="max-w-3xl mx-auto mt-6">
      <CardContent>
        <h2 className="text-xl font-semibold mb-4">Pet Adoption Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Pet Name */}
          <div>
            <Label htmlFor="petName">Pet Name</Label>
            <Input id="petName" name="petName" placeholder="E.g. Bella" onChange={handleChange} required />
          </div>

          {/* Pet Type */}
          <div>
            <Label htmlFor="petType">Pet Type</Label>
            <Select onValueChange={(value) => setFormData({ petType: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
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

          {/* Breed */}
          <div>
            <Label htmlFor="breed">Breed</Label>
            <Input id="breed" name="breed" placeholder="E.g. Labrador, Persian Cat" onChange={handleChange} />
          </div>

          {/* Age */}
          <div>
            <Label htmlFor="age">Age</Label>
            <Input id="age" name="age" placeholder="E.g. 2 years" onChange={handleChange} />
          </div>

          {/* Gender */}
          <div>
            <Label htmlFor="gender">Gender</Label>
            <Select onValueChange={(value) => setFormData({ gender: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Vaccination Status */}
          <div>
            <Label htmlFor="vaccination">Vaccination Status</Label>
            <Select onValueChange={(value) => setFormData({ vaccination: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vaccinated">Vaccinated</SelectItem>
                <SelectItem value="not_vaccinated">Not Vaccinated</SelectItem>
                <SelectItem value="partially_vaccinated">Partially Vaccinated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Adoption Fee */}
          <div>
            <Label htmlFor="adoptionFee">Adoption Fee (if any)</Label>
            <Input id="adoptionFee" name="adoptionFee" placeholder="E.g. 2000 INR" onChange={handleChange} />
          </div>

          {/* Location */}
          <div>
            <Label htmlFor="location">Location</Label>
            <Input id="location" name="location" placeholder="City, State" onChange={handleChange} required />
          </div>

          {/* Owner Contact */}
          <div>
            <Label htmlFor="ownerContact">Owner Contact</Label>
            <Input id="ownerContact" name="ownerContact" placeholder="Phone / Email" onChange={handleChange} required />
          </div>

          {/* Additional Info */}
          <div>
            <Label htmlFor="description">Additional Information</Label>
            <Textarea id="description" name="description" placeholder="Describe pet's behavior, health, or any special needs" onChange={handleChange} />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Adoption Post'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
