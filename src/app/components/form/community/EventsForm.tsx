"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function EventsForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    eventTitle: "",
    eventType: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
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
    console.log("Event Form Submitted:", formData);
    router.push("/success");
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Event Submission Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Event Title */}
          <div>
            <Label>Event Title</Label>
            <Input
              name="eventTitle"
              value={formData.eventTitle}
              onChange={handleChange}
              placeholder="e.g., Yoga Workshop, Music Concert"
              required
            />
          </div>

          {/* Event Type */}
          <div>
            <Label>Event Type</Label>
            <Select
              onValueChange={(value) => handleSelectChange("eventType", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Event Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="workshop">Workshop</SelectItem>
                <SelectItem value="class">Class</SelectItem>
                <SelectItem value="concert">Concert</SelectItem>
                <SelectItem value="meetup">Meetup</SelectItem>
                <SelectItem value="seminar">Seminar</SelectItem>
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
              placeholder="Provide details about the event"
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
              required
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
                required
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

          {/* Contact Info */}
          <div>
            <Label>Contact Name</Label>
            <Input
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
              placeholder="Organizer Name"
              required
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

          {/* Registration / Tickets */}
          <div>
            <Label>Registration / Ticket Link</Label>
            <Input
              name="registrationLink"
              value={formData.registrationLink}
              onChange={handleChange}
              placeholder="Website / Eventbrite / Zoom Link"
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Post Event
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
