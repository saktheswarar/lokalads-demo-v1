"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function ChildFamilyActivitiesForm() {
  const [formData, setFormData] = useState({
    activityTitle: "",
    category: "",
    description: "",
    ageGroup: "",
    location: "",
    eventDate: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    link: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Child & Family Activities Form Submitted:", formData);
    // Add API call logic here
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Child & Family Activities Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Activity Title */}
          <div>
            <Label>Activity Title</Label>
            <Input
              name="activityTitle"
              value={formData.activityTitle}
              onChange={handleChange}
              placeholder="Activity Title"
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
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="arts">Arts & Crafts</SelectItem>
                <SelectItem value="education">Educational</SelectItem>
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
              placeholder="Describe the activity, schedule, and special instructions"
              required
            />
          </div>

          {/* Age Group */}
          <div>
            <Label>Age Group</Label>
            <Select onValueChange={(value) => handleSelectChange("ageGroup", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Age Group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-3">0-3 years</SelectItem>
                <SelectItem value="4-7">4-7 years</SelectItem>
                <SelectItem value="8-12">8-12 years</SelectItem>
                <SelectItem value="13+">13+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="City / Venue / Online"
            />
          </div>

          {/* Event Date */}
          <div>
            <Label>Event Date</Label>
            <Input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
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

          {/* Link */}
          <div>
            <Label>Related Link</Label>
            <Input
              name="link"
              value={formData.link}
              onChange={handleChange}
              placeholder="Website / Activity Link"
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Post Activity
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
