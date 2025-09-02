"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function SportsFitnessForm() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    condition: "",
    brand: "",
    type: "",
    price: "",
    description: "",
    location: "",
    sellerName: "",
    phone: "",
    email: "",
    images: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sports & Fitness Form Data:", formData);
    // API call can be added here
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 border rounded-xl shadow-md bg-white">
      <h2 className="text-2xl font-semibold">Post Sports & Fitness Item</h2>

      {/* Title */}
      <div>
        <Label>Ad Title</Label>
        <Input name="title" value={formData.title} onChange={handleChange} placeholder="e.g., Treadmill, Cricket Bat" required />
      </div>

      {/* Category */}
      <div>
        <Label>Category</Label>
        <Select onValueChange={(value) => setFormData({ ...formData, category: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="gym-equipment">Gym Equipment</SelectItem>
            <SelectItem value="sports-gear">Sports Gear</SelectItem>
            <SelectItem value="bicycles">Bicycles</SelectItem>
            <SelectItem value="fitness-accessories">Fitness Accessories</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Condition */}
      <div>
        <Label>Condition</Label>
        <Select onValueChange={(value) => setFormData({ ...formData, condition: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select Condition" />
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
        <Input name="brand" value={formData.brand} onChange={handleChange} placeholder="e.g., Yonex, Adidas, Decathlon" />
      </div>

      {/* Type */}
      <div>
        <Label>Type</Label>
        <Input name="type" value={formData.type} onChange={handleChange} placeholder="e.g., Dumbbells, Football, Yoga Mat" />
      </div>

      {/* Price */}
      <div>
        <Label>Price (₹)</Label>
        <Input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Enter price" required />
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>
        <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Describe the item in detail" />
      </div>

      {/* Location */}
      <div>
        <Label>Location</Label>
        <Input name="location" value={formData.location} onChange={handleChange} placeholder="City, State" required />
      </div>

      {/* Seller Info */}
      <div>
        <Label>Seller Name</Label>
        <Input name="sellerName" value={formData.sellerName} onChange={handleChange} placeholder="Enter your name" required />
      </div>

      <div>
        <Label>Phone Number</Label>
        <Input name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter phone number" required />
      </div>

      <div>
        <Label>Email Address</Label>
        <Input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email" />
      </div>

      {/* Images */}
      <div>
        <Label>Upload Images</Label>
        <Input type="file" name="images" multiple onChange={handleChange} />
      </div>

      {/* Submit */}
      <Button type="submit" className="w-full">Post Ad</Button>
    </form>
  );
}
