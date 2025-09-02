"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"

export default function JobWantedForm() {
  const [formData, setFormData] = useState({
    candidateName: "",
    desiredJobTitle: "",
    employmentType: "",
    preferredLocation: "",
    availabilityDate: "",
    expectedSalary: "",
    skills: "",
    experience: "",
    description: "",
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
    console.log("Job Wanted Form Submitted:", formData)
  }

  return (
    <Card className="max-w-3xl mx-auto p-6">
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Candidate Name */}
          <div className="space-y-2">
            <Label htmlFor="candidateName">Your Name</Label>
            <Input
              id="candidateName"
              name="candidateName"
              placeholder="e.g. John Doe"
              value={formData.candidateName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Desired Job Title */}
          <div className="space-y-2">
            <Label htmlFor="desiredJobTitle">Desired Job Title</Label>
            <Input
              id="desiredJobTitle"
              name="desiredJobTitle"
              placeholder="e.g. Software Engineer"
              value={formData.desiredJobTitle}
              onChange={handleChange}
              required
            />
          </div>

          {/* Employment Type */}
          <div className="space-y-2">
            <Label>Employment Type</Label>
            <Select onValueChange={(val) => handleSelectChange("employmentType", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Employment Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="full-time">Full Time</SelectItem>
                <SelectItem value="part-time">Part Time</SelectItem>
                <SelectItem value="internship">Internship</SelectItem>
                <SelectItem value="freelance">Freelance</SelectItem>
                <SelectItem value="temporary">Temporary</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Preferred Location */}
          <div className="space-y-2">
            <Label htmlFor="preferredLocation">Preferred Location</Label>
            <Input
              id="preferredLocation"
              name="preferredLocation"
              placeholder="e.g. Remote, New York, Mumbai"
              value={formData.preferredLocation}
              onChange={handleChange}
            />
          </div>

          {/* Availability Date */}
          <div className="space-y-2">
            <Label htmlFor="availabilityDate">Available From</Label>
            <Input
              id="availabilityDate"
              type="date"
              name="availabilityDate"
              value={formData.availabilityDate}
              onChange={handleChange}
            />
          </div>

          {/* Expected Salary */}
          <div className="space-y-2">
            <Label htmlFor="expectedSalary">Expected Salary</Label>
            <Input
              id="expectedSalary"
              name="expectedSalary"
              placeholder="e.g. ₹40,000/month"
              value={formData.expectedSalary}
              onChange={handleChange}
            />
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label htmlFor="skills">Skills</Label>
            <Input
              id="skills"
              name="skills"
              placeholder="e.g. React, Node.js, Marketing"
              value={formData.skills}
              onChange={handleChange}
            />
          </div>

          {/* Experience */}
          <div className="space-y-2">
            <Label htmlFor="experience">Experience</Label>
            <Input
              id="experience"
              name="experience"
              placeholder="e.g. 2 years in Marketing"
              value={formData.experience}
              onChange={handleChange}
            />
          </div>

          {/* Additional Info */}
          <div className="space-y-2">
            <Label htmlFor="description">Additional Info / Career Objective</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Share more about your goals, strengths, or career objectives"
              value={formData.description}
              onChange={handleChange}
              rows={4}
            />
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input
                id="contactEmail"
                name="contactEmail"
                type="email"
                placeholder="e.g. johndoe@email.com"
                value={formData.contactEmail}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input
                id="contactPhone"
                name="contactPhone"
                placeholder="e.g. +91 9876543210"
                value={formData.contactPhone}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Post Job Wanted
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
