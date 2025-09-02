"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function ClassesForm() {
  const [formData, setFormData] = useState({
    classTitle: "",
    classType: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    fee: "",
    instructorName: "",
    instructorEmail: "",
    instructorPhone: "",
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
    console.log("Classes Form Submitted:", formData);
    // Here you can add API call or navigation
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Classes Submission Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Class Title */}
          <div>
            <Label>Class Title</Label>
            <Input
              name="classTitle"
              value={formData.classTitle}
              onChange={handleChange}
              placeholder="e.g., Guitar Lessons, Coding Bootcamp"
              required
            />
          </div>

          {/* Class Type */}
          <div>
            <Label>Class Type</Label>
            <Select
              onValueChange={(value) => handleSelectChange("classType", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Class Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="workshop">Workshop</SelectItem>
                <SelectItem value="course">Course</SelectItem>
                <SelectItem value="training">Training</SelectItem>
                <SelectItem value="webinar">Webinar</SelectItem>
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
              placeholder="Provide details about the class"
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
              placeholder="Venue / City / Online Link"
            />
          </div>

          {/* Date & Time */}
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Start Time</Label>
              <Input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>End Time</Label>
              <Input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Fee */}
          <div>
            <Label>Class Fee</Label>
            <Input
              name="fee"
              value={formData.fee}
              onChange={handleChange}
              placeholder="e.g., ₹500 per session"
            />
          </div>

          {/* Instructor Info */}
          <div>
            <Label>Instructor Name</Label>
            <Input
              name="instructorName"
              value={formData.instructorName}
              onChange={handleChange}
              placeholder="Instructor Name"
            />
          </div>
          <div>
            <Label>Instructor Email</Label>
            <Input
              type="email"
              name="instructorEmail"
              value={formData.instructorEmail}
              onChange={handleChange}
              placeholder="Email Address"
            />
          </div>
          <div>
            <Label>Instructor Phone</Label>
            <Input
              type="tel"
              name="instructorPhone"
              value={formData.instructorPhone}
              onChange={handleChange}
              placeholder="Phone Number"
            />
          </div>

          {/* Registration / Booking Link */}
          <div>
            <Label>Registration / Booking Link</Label>
            <Input
              name="registrationLink"
              value={formData.registrationLink}
              onChange={handleChange}
              placeholder="Website / Zoom / Event Link"
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Post Class
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
