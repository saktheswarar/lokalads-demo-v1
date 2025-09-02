"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

export default function ElectronicsSaleForm() {
  const [formData, setFormData] = useState({
    title: "",
    brand: "",
    model: "",
    condition: "",
    price: "",
    warranty: "",
    description: "",
    location: "",
    contactName: "",
    contactNumber: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Electronics For Sale Form Data:", formData);
    // API call here
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto p-6 border rounded-lg shadow">
      <h2 className="text-xl font-bold">Sell Electronics</h2>

      {/* Title */}
      <div>
        <Label>Ad Title</Label>
        <Input name="title" value={formData.title} onChange={handleChange} placeholder="e.g., iPhone 14 Pro Max for Sale" />
      </div>

      {/* Brand */}
      <div>
        <Label>Brand</Label>
        <Input name="brand" value={formData.brand} onChange={handleChange} placeholder="e.g., Apple, Samsung, Sony" />
      </div>

      {/* Model */}
      <div>
        <Label>Model</Label>
        <Input name="model" value={formData.model} onChange={handleChange} placeholder="e.g., Galaxy S23, PlayStation 5" />
      </div>

      {/* Condition */}
      <div>
        <Label>Condition</Label>
        <Select onValueChange={(value) => handleSelectChange("condition", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="like-new">Like New</SelectItem>
            <SelectItem value="used">Used</SelectItem>
            <SelectItem value="for-parts">For Parts</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price */}
      <div>
        <Label>Price</Label>
        <Input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Enter price" />
      </div>

      {/* Warranty */}
      <div>
        <Label>Warranty</Label>
        <Select onValueChange={(value) => handleSelectChange("warranty", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select warranty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="no">No Warranty</SelectItem>
            <SelectItem value="under-warranty">Under Warranty</SelectItem>
            <SelectItem value="extended">Extended Warranty</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>
        <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Provide details about the item..." />
      </div>

      {/* Location */}
      <div>
        <Label>Location</Label>
        <Input name="location" value={formData.location} onChange={handleChange} placeholder="City / Area" />
      </div>

      {/* Contact Name */}
      <div>
        <Label>Contact Name</Label>
        <Input name="contactName" value={formData.contactName} onChange={handleChange} placeholder="Your Name" />
      </div>

      {/* Contact Number */}
      <div>
        <Label>Contact Number</Label>
        <Input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} placeholder="Phone Number" />
      </div>

      <Button type="submit" className="w-full">Post Electronics Ad</Button>
    </form>
  );
}
