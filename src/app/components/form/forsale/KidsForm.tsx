"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function BabyKidsForm() {
  const [formData, setFormData] = useState({
    title: "",
    condition: "",
    ageRange: "",
    brand: "",
    price: "",
    location: "",
    description: "",
    sellerName: "",
    sellerPhone: "",
    sellerEmail: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted: ", formData);
    // Here you can send data to API (Next.js API route or Strapi)
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 border rounded-lg shadow-md">
      <h2 className="text-xl font-semibold">Baby & Kids Form</h2>

      {/* Title */}
      <div>
        <Label>Ad Title</Label>
        <Input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g., Baby Stroller, Kids Toy, Crib"
          required
        />
      </div>

      {/* Condition */}
      <div>
        <Label>Condition</Label>
        <Select
          onValueChange={(value) => setFormData({ ...formData, condition: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="like-new">Like New</SelectItem>
            <SelectItem value="good">Good</SelectItem>
            <SelectItem value="fair">Fair</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Age Range */}
      <div>
        <Label>Suitable Age Range</Label>
        <Select
          onValueChange={(value) => setFormData({ ...formData, ageRange: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select age range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-6-months">0-6 Months</SelectItem>
            <SelectItem value="6-12-months">6-12 Months</SelectItem>
            <SelectItem value="1-3-years">1-3 Years</SelectItem>
            <SelectItem value="3-5-years">3-5 Years</SelectItem>
            <SelectItem value="5-plus">5+ Years</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Brand */}
      <div>
        <Label>Brand (optional)</Label>
        <Input
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          placeholder="e.g., Chicco, Fisher-Price"
        />
      </div>

      {/* Price */}
      <div>
        <Label>Price (₹)</Label>
        <Input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Enter price"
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
          placeholder="City / Area"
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
          placeholder="Provide details about the item"
          required
        />
      </div>

      {/* Seller Info */}
      <div>
        <Label>Seller Name</Label>
        <Input
          name="sellerName"
          value={formData.sellerName}
          onChange={handleChange}
          placeholder="Your Name"
          required
        />
      </div>

      <div>
        <Label>Phone Number</Label>
        <Input
          type="tel"
          name="sellerPhone"
          value={formData.sellerPhone}
          onChange={handleChange}
          placeholder="Enter phone number"
          required
        />
      </div>

      <div>
        <Label>Email Address (optional)</Label>
        <Input
          type="email"
          name="sellerEmail"
          value={formData.sellerEmail}
          onChange={handleChange}
          placeholder="Enter email"
        />
      </div>

      <Button type="submit" className="w-full">
        Post Baby & Kids Item
      </Button>
    </form>
  );
}
