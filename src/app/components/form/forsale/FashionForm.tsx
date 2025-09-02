"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function FashionAccessoriesForm() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    brand: "",
    size: "",
    color: "",
    material: "",
    condition: "",
    gender: "",
    price: "",
    location: "",
    description: "",
    sellerName: "",
    sellerContact: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSelect = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Fashion & Accessories Form Submitted:", formData);
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Post Fashion & Accessories</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title */}
          <div>
            <Label>Ad Title</Label>
            <Input
              name="title"
              placeholder="e.g., Designer Handbag, Men's Sneakers"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category */}
          <div>
            <Label>Category</Label>
            <Select onValueChange={(value) => handleSelect("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="clothing">Clothing</SelectItem>
                <SelectItem value="shoes">Shoes</SelectItem>
                <SelectItem value="bags">Bags</SelectItem>
                <SelectItem value="jewelry">Jewelry</SelectItem>
                <SelectItem value="watches">Watches</SelectItem>
                <SelectItem value="accessories">Other Accessories</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Brand */}
          <div>
            <Label>Brand</Label>
            <Input
              name="brand"
              placeholder="e.g., Nike, Zara, Fossil"
              value={formData.brand}
              onChange={handleChange}
            />
          </div>

          {/* Size */}
          <div>
            <Label>Size</Label>
            <Input
              name="size"
              placeholder="e.g., M, L, 42, Free Size"
              value={formData.size}
              onChange={handleChange}
            />
          </div>

          {/* Color */}
          <div>
            <Label>Color</Label>
            <Input
              name="color"
              placeholder="e.g., Black, Red, Gold"
              value={formData.color}
              onChange={handleChange}
            />
          </div>

          {/* Material */}
          <div>
            <Label>Material</Label>
            <Input
              name="material"
              placeholder="e.g., Cotton, Leather, Metal"
              value={formData.material}
              onChange={handleChange}
            />
          </div>

          {/* Condition */}
          <div>
            <Label>Condition</Label>
            <Select onValueChange={(value) => handleSelect("condition", value)}>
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

          {/* Gender */}
          <div>
            <Label>Gender</Label>
            <Select onValueChange={(value) => handleSelect("gender", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="unisex">Unisex</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price */}
          <div>
            <Label>Price</Label>
            <Input
              type="number"
              name="price"
              placeholder="Enter price in INR"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input
              name="location"
              placeholder="City, State"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              placeholder="Add details about the fashion item..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Seller Info */}
          <div>
            <Label>Seller Name</Label>
            <Input
              name="sellerName"
              placeholder="Enter your name"
              value={formData.sellerName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Contact Info</Label>
            <Input
              name="sellerContact"
              placeholder="Phone number or email"
              value={formData.sellerContact}
              onChange={handleChange}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Post Ad
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
