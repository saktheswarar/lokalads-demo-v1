"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

export default function ToysGamesForm() {
  const [formData, setFormData] = useState({
    title: "",
    condition: "",
    brand: "",
    ageGroup: "",
    material: "",
    price: "",
    description: "",
    location: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Toys & Games Form Submitted:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Post a Toy or Game for Sale</h2>

      {/* Title */}
      <div>
        <Label>Title</Label>
        <Input name="title" placeholder="e.g., LEGO Star Wars Set" value={formData.title} onChange={handleChange} required />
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
          </SelectContent>
        </Select>
      </div>

      {/* Brand */}
      <div>
        <Label>Brand</Label>
        <Input name="brand" placeholder="e.g., LEGO, Hot Wheels, Barbie" value={formData.brand} onChange={handleChange} />
      </div>

      {/* Age Group */}
      <div>
        <Label>Suitable Age Group</Label>
        <Select onValueChange={(value) => handleSelectChange("ageGroup", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select age group" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-2">0 - 2 years</SelectItem>
            <SelectItem value="3-5">3 - 5 years</SelectItem>
            <SelectItem value="6-8">6 - 8 years</SelectItem>
            <SelectItem value="9-12">9 - 12 years</SelectItem>
            <SelectItem value="13+">13 years and above</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Material */}
      <div>
        <Label>Material</Label>
        <Input name="material" placeholder="e.g., Plastic, Wood, Fabric" value={formData.material} onChange={handleChange} />
      </div>

      {/* Price */}
      <div>
        <Label>Price</Label>
        <Input type="number" name="price" placeholder="Enter price in INR" value={formData.price} onChange={handleChange} required />
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>
        <Textarea name="description" placeholder="Provide details about the toy/game" value={formData.description} onChange={handleChange} />
      </div>

      {/* Location */}
      <div>
        <Label>Location</Label>
        <Input name="location" placeholder="Enter city or area" value={formData.location} onChange={handleChange} required />
      </div>

      {/* Contact Info */}
      <div>
        <Label>Contact Name</Label>
        <Input name="contactName" placeholder="Enter your name" value={formData.contactName} onChange={handleChange} required />
      </div>
      <div>
        <Label>Contact Phone</Label>
        <Input type="tel" name="contactPhone" placeholder="Enter phone number" value={formData.contactPhone} onChange={handleChange} required />
      </div>
      <div>
        <Label>Contact Email</Label>
        <Input type="email" name="contactEmail" placeholder="Enter email address" value={formData.contactEmail} onChange={handleChange} />
      </div>

      <Button type="submit" className="w-full">Submit Toy/Game Ad</Button>
    </form>
  );
}
