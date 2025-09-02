"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function ClassesCoursesForm() {
  const [formData, setFormData] = useState({
    classTitle: "",
    category: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    duration: "",
    schedule: "",
    fees: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    registrationLink: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Classes & Courses Form Submitted:", formData);
    // Add API call or form submission logic here
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Classes & Courses Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Class Title */}
          <div>
            <Label>Class / Course Title</Label>
            <Input
              name="classTitle"
              value={formData.classTitle}
              onChange={handleChange}
              placeholder="e.g., Python Programming Bootcamp"
              required
            />
          </div>

          {/* Category */}
          <div>
            <Label>Category</Label>
            <Select onValueChange={(value) => handleSelectChange("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="academic">Academic</SelectItem>
                <SelectItem value="skill-development">Skill Development</SelectItem>
                <SelectItem value="arts">Arts & Creativity</SelectItem>
                <SelectItem value="sports">Sports & Fitness</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide details about the class or course"
              required
            />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Venue / City / Online"
            />
          </div>

          {/* Start & End Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Start Date</Label>
              <Input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>End Date</Label>
              <Input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Duration & Schedule */}
          <div>
            <Label>Duration</Label>
            <Input
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g., 3 months, 10 sessions"
            />
          </div>
          <div>
            <Label>Schedule</Label>
            <Input
              name="schedule"
              value={formData.schedule}
              onChange={handleChange}
              placeholder="e.g., Mon & Wed 6-8 PM"
            />
          </div>

          {/* Fees */}
          <div>
            <Label>Fees</Label>
            <Input
              name="fees"
              value={formData.fees}
              onChange={handleChange}
              placeholder="e.g., ₹5000 for full course"
            />
          </div>

          {/* Contact Info */}
          <div>
            <Label>Contact Person</Label>
            <Input
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
              placeholder="Name of contact person"
            />
          </div>
          <div>
            <Label>Contact Email</Label>
            <Input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              placeholder="Email Address"
            />
          </div>
          <div>
            <Label>Contact Phone</Label>
            <Input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              placeholder="Phone Number"
            />
          </div>

          {/* Registration Link */}
          <div>
            <Label>Registration / Signup Link</Label>
            <Input
              name="registrationLink"
              value={formData.registrationLink}
              onChange={handleChange}
              placeholder="Website / Zoom / Event Link"
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Post Class / Course
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
