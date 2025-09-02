"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function B2BServiceForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    serviceTitle: "",
    category: "",
    businessName: "",
    location: "",
    contactPerson: "",
    phone: "",
    email: "",
    description: "",
    price: "",
    website: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("B2B Service Form Data:", formData);
    // API call to save B2B service
    router.push("/thank-you");
  };

  return (
    <Card className="max-w-3xl mx-auto mt-10 shadow-lg rounded-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Post B2B Service</CardTitle>
      </CardHeader>
      <CardContent>
          {/* Service Title */}
          <div>
            <Label>Service Title</Label>
            <Input
              name="serviceTitle"
              placeholder="e.g. Bulk Manufacturing Service"
              value={formData.serviceTitle}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category */}
          <div>
            <Label>Category</Label>
            <Select
              onValueChange={(value) => setFormData({ ...formData, category: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manufacturing">Manufacturing</SelectItem>
                <SelectItem value="logistics">Logistics & Supply Chain</SelectItem>
                <SelectItem value="wholesale">Wholesale Trade</SelectItem>
                <SelectItem value="consulting">Consulting</SelectItem>
                <SelectItem value="it-services">IT & Tech Services</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Business Name */}
          <div>
            <Label>Business Name</Label>
            <Input
              name="businessName"
              placeholder="Enter your company name"
              value={formData.businessName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Contact Person */}
          <div>
            <Label>Contact Person</Label>
            <Input
              name="contactPerson"
              placeholder="Full Name"
              value={formData.contactPerson}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div>
            <Label>Phone</Label>
            <Input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Price / Rate */}
          <div>
            <Label>Price / Rate (Optional)</Label>
            <Input
              type="text"
              name="price"
              placeholder="e.g. Starting from $5000"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          {/* Website */}
          <div>
            <Label>Website (Optional)</Label>
            <Input
              type="url"
              name="website"
              placeholder="https://example.com"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div>
            <Label>Service Description</Label>
            <Textarea
              name="description"
              placeholder="Provide details about your service..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
        
      </CardContent>
    </Card>
  );
}
