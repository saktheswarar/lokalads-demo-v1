"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export default function PetAccessoriesForm() {
  const [formData, setFormData] = useState({
    accessoryName: "",
    category: "",
    brand: "",
    condition: "",
    price: "",
    description: "",
    location: "",
    sellerName: "",
    sellerPhone: "",
    sellerEmail: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Pet Accessories Data:", formData);
    // API call goes here
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Card className="shadow-lg">
        <CardContent className="p-6 space-y-6">
          <h2 className="text-2xl font-bold">Post Pet Accessories</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Accessory Name */}
            <div>
              <Label>Accessory Name</Label>
              <Input
                name="accessoryName"
                value={formData.accessoryName}
                onChange={handleChange}
                placeholder="e.g., Dog Leash, Cat Scratching Post"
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
                placeholder="e.g., Food, Toys, Bedding, Grooming, Cage"
                required
              />
            </div>

            {/* Brand */}
            <div>
              <Label>Brand</Label>
              <Input
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="e.g., Pedigree, Royal Canin, Whiskas"
              />
            </div>

            {/* Condition */}
            <div>
              <Label>Condition</Label>
              <Input
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                placeholder="e.g., New, Gently Used"
                required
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

            {/* Description */}
            <div>
              <Label>Description</Label>
              <Textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the accessory details, size, usage, etc."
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

            {/* Seller Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Seller Name</Label>
                <Input
                  name="sellerName"
                  value={formData.sellerName}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <Label>Phone Number</Label>
                <Input
                  name="sellerPhone"
                  value={formData.sellerPhone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                />
              </div>
            </div>

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                name="sellerEmail"
                value={formData.sellerEmail}
                onChange={handleChange}
                placeholder="Enter email"
              />
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full">
              Post Accessory
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
