"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export default function B2CServiceForm() {
  const [formData, setFormData] = useState({
    serviceName: "",
    category: "",
    targetAudience: "",
    price: "",
    location: "",
    availability: "",
    description: "",
    contactName: "",
    contactNumber: "",
    email: "",
    website: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("B2C Service Form Submitted:", formData);
    // API call logic here
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg">
      <CardContent>
        <h2 className="text-2xl font-semibold mb-4">Post Your B2C Service</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Service Name */}
          <div>
            <Label>Service Name</Label>
            <Input
              name="serviceName"
              value={formData.serviceName}
              onChange={handleChange}
              placeholder="e.g., Home Cleaning, Catering, Fitness Coaching"
              required
            />
          </div>

          {/* Category */}
          <div>
            <Label>Category</Label>
            <Input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g., Home Service, Food Service"
            />
          </div>

          {/* Target Audience */}
          <div>
            <Label>Target Audience</Label>
            <Input
              name="targetAudience"
              value={formData.targetAudience}
              onChange={handleChange}
              placeholder="e.g., Families, Students, Professionals"
            />
          </div>

          {/* Price */}
          <div>
            <Label>Price / Rate</Label>
            <Input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g., ₹500 per session"
            />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Chennai, Remote"
            />
          </div>

          {/* Availability */}
          <div>
            <Label>Availability</Label>
            <Input
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              placeholder="e.g., Weekdays, Weekends, 24/7"
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your service in detail"
            />
          </div>

          {/* Contact Name */}
          <div>
            <Label>Contact Person</Label>
            <Input
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
              placeholder="Enter contact person's name"
            />
          </div>

          {/* Phone Number */}
          <div>
            <Label>Phone Number</Label>
            <Input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          {/* Email */}
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
          </div>

          {/* Website */}
          <div>
            <Label>Website / Social Link</Label>
            <Input
              type="url"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="https://example.com"
            />
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full">
            Post B2C Service
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
