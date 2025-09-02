"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export default function MiscellaneousForm() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    condition: "",
    price: "",
    location: "",
    sellerName: "",
    sellerContact: "",
    images: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Miscellaneous Form Data:", formData);
    // Here you would send data to your backend (API or Strapi)
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-md">
      <CardContent>
        <h2 className="text-2xl font-bold mb-4">Post Miscellaneous Item</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <Label>Item Title</Label>
            <Input
              name="title"
              placeholder="Enter item title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              placeholder="Describe the item"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Condition */}
          <div>
            <Label>Condition</Label>
            <select
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              className="w-full border rounded-md p-2"
              required
            >
              <option value="">Select condition</option>
              <option value="New">New</option>
              <option value="Like New">Like New</option>
              <option value="Used">Used</option>
              <option value="For Parts">For Parts</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <Label>Price (₹)</Label>
            <Input
              type="number"
              name="price"
              placeholder="Enter price"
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
              placeholder="Enter item location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          {/* Seller Details */}
          <div>
            <Label>Seller Name</Label>
            <Input
              name="sellerName"
              placeholder="Your name"
              value={formData.sellerName}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <Label>Seller Contact</Label>
            <Input
              name="sellerContact"
              placeholder="Phone or email"
              value={formData.sellerContact}
              onChange={handleChange}
              required
            />
          </div>

          {/* Images */}
          <div>
            <Label>Upload Images</Label>
            <Input
              type="file"
              name="images"
              multiple
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Post Item
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
