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

export default function JobPartTimeForm() {
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    location: "",
    employmentType: "Part Time",
    workMode: "",
    category: "",
    workingHours: "",
    contractDuration: "",
    experience: "",
    salary: "",
    skills: "",
    description: "",
    deadline: "",
    applyLink: "",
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
    console.log("Part-Time Job Form Submitted:", formData)
  }

  return (
    <Card className="max-w-3xl mx-auto p-6">
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Job Title */}
          <div className="space-y-2">
            <Label htmlFor="jobTitle">Job Title</Label>
            <Input
              id="jobTitle"
              name="jobTitle"
              placeholder="e.g. Part-Time Retail Assistant"
              value={formData.jobTitle}
              onChange={handleChange}
              required
            />
          </div>

          {/* Company Name */}
          <div className="space-y-2">
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              name="companyName"
              placeholder="Company Name"
              value={formData.companyName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Job Location</Label>
            <Input
              id="location"
              name="location"
              placeholder="City, State"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          {/* Work Mode */}
          <div className="space-y-2">
            <Label>Work Mode</Label>
            <Select onValueChange={(val) => handleSelectChange("workMode", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Work Mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="onsite">On-site</SelectItem>
                <SelectItem value="remote">Remote</SelectItem>
                <SelectItem value="hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Job Category */}
          <div className="space-y-2">
            <Label>Job Category</Label>
            <Select onValueChange={(val) => handleSelectChange("category", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="delivery">Delivery</SelectItem>
                <SelectItem value="tutoring">Tutoring</SelectItem>
                <SelectItem value="hospitality">Hospitality</SelectItem>
                <SelectItem value="freelance">Freelance / Gigs</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Working Hours */}
          <div className="space-y-2">
            <Label htmlFor="workingHours">Working Hours / Shift</Label>
            <Input
              id="workingHours"
              name="workingHours"
              placeholder="e.g. 4 hrs per day, Evening shift"
              value={formData.workingHours}
              onChange={handleChange}
            />
          </div>

          {/* Contract Duration */}
          <div className="space-y-2">
            <Label htmlFor="contractDuration">Contract Duration</Label>
            <Input
              id="contractDuration"
              name="contractDuration"
              placeholder="e.g. 3 months, 6 months"
              value={formData.contractDuration}
              onChange={handleChange}
            />
          </div>

          {/* Experience */}
          <div className="space-y-2">
            <Label>Experience Level</Label>
            <Select onValueChange={(val) => handleSelectChange("experience", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Experience Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fresher">Fresher</SelectItem>
                <SelectItem value="1-2 years">1-2 years</SelectItem>
                <SelectItem value="3-5 years">3-5 years</SelectItem>
                <SelectItem value="5+ years">5+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Salary */}
          <div className="space-y-2">
            <Label htmlFor="salary">Salary</Label>
            <Input
              id="salary"
              name="salary"
              placeholder="e.g. ₹15,000/month or ₹200/hour"
              value={formData.salary}
              onChange={handleChange}
            />
          </div>

          {/* Application Deadline */}
          <div className="space-y-2">
            <Label htmlFor="deadline">Application Deadline</Label>
            <Input
              id="deadline"
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
            />
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label htmlFor="skills">Required Skills</Label>
            <Input
              id="skills"
              name="skills"
              placeholder="e.g. Communication, MS Office"
              value={formData.skills}
              onChange={handleChange}
            />
          </div>

          {/* Job Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Job Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Job Description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
            />
          </div>

          {/* Apply Link */}
          <div className="space-y-2">
            <Label htmlFor="applyLink">Apply Link / Website</Label>
            <Input
              id="applyLink"
              name="applyLink"
              type="url"
              placeholder="https://company.com/careers/job-id"
              value={formData.applyLink}
              onChange={handleChange}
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
            Post Part-Time Job
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
