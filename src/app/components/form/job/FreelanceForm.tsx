"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"

export default function JobFreelanceForm() {
  const [formData, setFormData] = useState({
    projectTitle: "",
    clientName: "",
    location: "",
    employmentType: "Freelance",
    projectType: "",
    budgetType: "",
    budgetAmount: "",
    duration: "",
    skills: "",
    description: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Freelance Job Form Submitted:", formData)
  }

  return (
    <Card className="max-w-3xl mx-auto p-6">
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Project Title */}
          <div className="space-y-2">
            <Label htmlFor="projectTitle">Project Title</Label>
            <Input
              id="projectTitle"
              name="projectTitle"
              placeholder="e.g. Website Development"
              value={formData.projectTitle}
              onChange={handleChange}
              required
            />
          </div>

          {/* Client / Company Name */}
          <div className="space-y-2">
            <Label htmlFor="clientName">Client / Company Name</Label>
            <Input
              id="clientName"
              name="clientName"
              placeholder="e.g. ABC Solutions"
              value={formData.clientName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              name="location"
              placeholder="e.g. Remote or City, State"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          {/* Project Type */}
          <div className="space-y-2">
            <Label>Project Type</Label>
            <Select onValueChange={(val) => handleSelectChange("projectType", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Project Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="web-development">Web Development</SelectItem>
                <SelectItem value="graphic-design">Graphic Design</SelectItem>
                <SelectItem value="content-writing">Content Writing</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Budget Type */}
          <div className="space-y-2">
            <Label>Budget Type</Label>
            <Select onValueChange={(val) => handleSelectChange("budgetType", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Budget Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fixed">Fixed Price</SelectItem>
                <SelectItem value="hourly">Hourly Rate</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Budget Amount */}
          <div className="space-y-2">
            <Label htmlFor="budgetAmount">Budget Amount</Label>
            <Input
              id="budgetAmount"
              name="budgetAmount"
              placeholder="e.g. ₹50,000 or ₹500/hour"
              value={formData.budgetAmount}
              onChange={handleChange}
            />
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <Label htmlFor="duration">Project Duration / Deadline</Label>
            <Input
              id="duration"
              name="duration"
              placeholder="e.g. 2 months, by Dec 2025"
              value={formData.duration}
              onChange={handleChange}
            />
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label htmlFor="skills">Required Skills</Label>
            <Input
              id="skills"
              name="skills"
              placeholder="e.g. React, Photoshop, SEO"
              value={formData.skills}
              onChange={handleChange}
            />
          </div>

          {/* Project Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Project Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Detailed description of the project requirements"
              value={formData.description}
              onChange={handleChange}
              rows={4}
            />
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactName">Contact Person</Label>
              <Input
                id="contactName"
                name="contactName"
                value={formData.contactName}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input
                id="contactEmail"
                name="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input
                id="contactPhone"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Post Freelance Job
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
