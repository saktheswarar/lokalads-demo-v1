"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function VolunteeringCharityForm() {
  const [formData, setFormData] = useState({
    opportunityTitle: "",
    type: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    timeCommitment: "",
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
    console.log("Volunteering & Charity Form Submitted:", formData);
    // API call or form submission logic goes here
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Volunteering & Charity Opportunity Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Opportunity Title */}
          <div>
            <Label>Opportunity Title</Label>
            <Input
              name="opportunityTitle"
              value={formData.opportunityTitle}
              onChange={handleChange}
              placeholder="e.g., Beach Cleanup, Fundraising Event"
              required
            />
          </div>

          {/* Type */}
          <div>
            <Label>Type</Label>
            <Select onValueChange={(value) => handleSelectChange("type", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="volunteering">Volunteering</SelectItem>
                <SelectItem value="charity">Charity</SelectItem>
                <SelectItem value="fundraising">Fundraising</SelectItem>
                <SelectItem value="awareness">Awareness Campaign</SelectItem>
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
              placeholder="Provide details about the opportunity"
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

          {/* Date & Time Commitment */}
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

          <div>
            <Label>Time Commitment</Label>
            <Input
              name="timeCommitment"
              value={formData.timeCommitment}
              onChange={handleChange}
              placeholder="e.g., 2 hrs/week, 1 day event"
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

          {/* Registration / Signup Link */}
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
            Post Opportunity
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
