"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TrainingOpportunitiesForm() {
  const [formData, setFormData] = useState({
    title: "",
    trainingType: "",
    mode: "",
    provider: "",
    duration: "",
    location: "",
    startDate: "",
    endDate: "",
    price: "",
    description: "",
    contactEmail: "",
    contactPhone: "",
    website: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Training Opportunity Submitted:", formData);
  };

  return (
    <Card className="max-w-3xl mx-auto p-6 shadow-md">
      <CardContent>
        <h2 className="text-2xl font-bold mb-4">Training Opportunities Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title */}
          <div>
            <Label>Training Title</Label>
            <Input name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Digital Marketing Masterclass" required />
          </div>

          {/* Training Type */}
          <div>
            <Label>Training Type</Label>
            <Select onValueChange={(value) => handleSelectChange("trainingType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="workshop">Workshop</SelectItem>
                <SelectItem value="course">Course</SelectItem>
                <SelectItem value="webinar">Webinar</SelectItem>
                <SelectItem value="seminar">Seminar</SelectItem>
                <SelectItem value="certification">Certification Program</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mode */}
          <div>
            <Label>Mode</Label>
            <Select onValueChange={(value) => handleSelectChange("mode", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
                <SelectItem value="hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Provider */}
          <div>
            <Label>Training Provider</Label>
            <Input name="provider" value={formData.provider} onChange={handleChange} placeholder="e.g. SkillUp Academy" required />
          </div>

          {/* Duration */}
          <div>
            <Label>Duration</Label>
            <Input name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 6 weeks, 3 days" />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} placeholder="e.g. New York, Online" />
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Start Date</Label>
              <Input type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
            </div>
            <div>
              <Label>End Date</Label>
              <Input type="date" name="endDate" value={formData.endDate} onChange={handleChange} />
            </div>
          </div>

          {/* Price */}
          <div>
            <Label>Price</Label>
            <Input name="price" value={formData.price} onChange={handleChange} placeholder="e.g. $200 or Free" />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Provide details about the training, syllabus, target audience, etc." rows={4} />
          </div>

          {/* Contact Info */}
          <div>
            <Label>Contact Email</Label>
            <Input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} placeholder="example@email.com" required />
          </div>

          <div>
            <Label>Contact Phone</Label>
            <Input name="contactPhone" value={formData.contactPhone} onChange={handleChange} placeholder="+1 123 456 7890" />
          </div>

          {/* Website */}
          <div>
            <Label>Website / Registration Link</Label>
            <Input type="url" name="website" value={formData.website} onChange={handleChange} placeholder="https://example.com" />
          </div>

          <Button type="submit" className="w-full">Submit Training</Button>
        </form>
      </CardContent>
    </Card>
  );
}
