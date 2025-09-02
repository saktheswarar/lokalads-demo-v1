"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export default function TruckSaleForm() {
  const [formData, setFormData] = useState({
    title: "",
    make: "",
    model: "",
    year: "",
    mileage: "",
    fuelType: "",
    transmission: "",
    condition: "",
    price: "",
    location: "",
    description: "",
    sellerName: "",
    sellerPhone: "",
    sellerEmail: "",
    images: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Truck form submitted:", formData);
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg">
      <CardContent>
        <h2 className="text-2xl font-bold mb-4">Truck Sale Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Title */}
          <div>
            <Label>Ad Title</Label>
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Tata LPT 1613 Truck for Sale"
              required
            />
          </div>

          {/* Make & Model */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Make</Label>
              <Input
                name="make"
                value={formData.make}
                onChange={handleChange}
                placeholder="e.g., Tata"
                required
              />
            </div>
            <div>
              <Label>Model</Label>
              <Input
                name="model"
                value={formData.model}
                onChange={handleChange}
                placeholder="e.g., LPT 1613"
                required
              />
            </div>
          </div>

          {/* Year & Mileage */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Year</Label>
              <Input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="e.g., 2020"
                required
              />
            </div>
            <div>
              <Label>Mileage (km)</Label>
              <Input
                type="number"
                name="mileage"
                value={formData.mileage}
                onChange={handleChange}
                placeholder="e.g., 150000"
                required
              />
            </div>
          </div>

          {/* Fuel & Transmission */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Fuel Type</Label>
              <Input
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
                placeholder="e.g., Diesel"
                required
              />
            </div>
            <div>
              <Label>Transmission</Label>
              <Input
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
                placeholder="e.g., Manual"
                required
              />
            </div>
          </div>

          {/* Condition & Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Condition</Label>
              <Input
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                placeholder="e.g., Used / New"
                required
              />
            </div>
            <div>
              <Label>Price (₹)</Label>
              <Input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g., 12,00,000"
                required
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Chennai, Tamil Nadu"
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label>Additional Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details about your truck..."
            />
          </div>

          {/* Seller Info */}
          <div className="grid grid-cols-2 gap-4">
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
              <Label>Seller Phone</Label>
              <Input
                type="tel"
                name="sellerPhone"
                value={formData.sellerPhone}
                onChange={handleChange}
                placeholder="Mobile Number"
                required
              />
            </div>
          </div>
          <div>
            <Label>Seller Email</Label>
            <Input
              type="email"
              name="sellerEmail"
              value={formData.sellerEmail}
              onChange={handleChange}
              placeholder="Email Address"
            />
          </div>

          {/* Upload Images */}
          <div>
            <Label>Upload Truck Images</Label>
            <Input
              type="file"
              name="images"
              onChange={handleChange}
              accept="image/*"
              multiple
            />
          </div>

          <Button type="submit" className="w-full">
            Post Truck Ad
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
