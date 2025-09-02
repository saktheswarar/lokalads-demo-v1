"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function LostAndFoundForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    postType: "lost",
    itemName: "",
    description: "",
    location: "",
    date: "",
    contactName: "",
    contactNumber: "",
    contactEmail: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Lost & Found Data Submitted:", formData);
    router.push("/success");
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Lost & Found Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Post Type */}
          <div>
            <Label>Post Type</Label>
            <Select
              onValueChange={(value) => handleSelectChange("postType", value)}
              defaultValue={formData.postType}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="lost">Lost</SelectItem>
                <SelectItem value="found">Found</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Item Name */}
          <div>
            <Label>Item Name</Label>
            <Input
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              placeholder="e.g., Wallet, Phone, Dog"
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the item (color, brand, unique features)"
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
              placeholder="Where was it lost or found?"
              required
            />
          </div>

          {/* Date */}
          <div>
            <Label>Date</Label>
            <Input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          {/* Contact Info */}
          <div>
            <Label>Contact Name</Label>
            <Input
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>
          <div>
            <Label>Contact Number</Label>
            <Input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Enter phone number"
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
              placeholder="Enter email address"
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Submit Post
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
