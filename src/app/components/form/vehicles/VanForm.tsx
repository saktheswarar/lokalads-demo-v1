"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

export default function VanSaleForm() {
  const [formData, setFormData] = useState({
    title: "",
    make: "",
    model: "",
    year: "",
    mileage: "",
    fuelType: "",
    transmission: "",
    seatingCapacity: "",
    color: "",
    condition: "",
    price: "",
    negotiable: false,
    location: "",
    description: "",
    sellerName: "",
    phone: "",
    email: "",
    images: null,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "file") {
      setFormData({ ...formData, [name]: files });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Van Sale Form Submitted:", formData);
    // Here you’d send the data to your backend API
  };

  return (
    <Card className="max-w-3xl mx-auto p-6 shadow-lg">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Van Sale Form</h2>
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <Label>Ad Title</Label>
            <Input
              name="title"
              placeholder="e.g. Ford Transit Van for Sale"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          {/* Make & Model */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Make</Label>
              <Input
                name="make"
                placeholder="e.g. Ford"
                value={formData.make}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label>Model</Label>
              <Input
                name="model"
                placeholder="e.g. Transit"
                value={formData.model}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Year & Mileage */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Year</Label>
              <Input
                name="year"
                type="number"
                placeholder="e.g. 2020"
                value={formData.year}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label>Mileage (km)</Label>
              <Input
                name="mileage"
                type="number"
                placeholder="e.g. 45000"
                value={formData.mileage}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Fuel, Transmission, Seating */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label>Fuel Type</Label>
              <Input
                name="fuelType"
                placeholder="Diesel / Petrol / Electric"
                value={formData.fuelType}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Transmission</Label>
              <Input
                name="transmission"
                placeholder="Automatic / Manual"
                value={formData.transmission}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Seating Capacity</Label>
              <Input
                name="seatingCapacity"
                type="number"
                placeholder="e.g. 8"
                value={formData.seatingCapacity}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Color & Condition */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Color</Label>
              <Input
                name="color"
                placeholder="e.g. White"
                value={formData.color}
                onChange={handleChange}
              />
            </div>
            <div>
              <Label>Condition</Label>
              <Input
                name="condition"
                placeholder="New / Used / Excellent"
                value={formData.condition}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Price & Negotiable */}
          <div className="grid grid-cols-2 gap-4 items-center">
            <div>
              <Label>Price (₹)</Label>
              <Input
                name="price"
                type="number"
                placeholder="e.g. 8,50,000"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex items-center gap-2 mt-6">
              <Checkbox
                name="negotiable"
                checked={formData.negotiable}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, negotiable: checked })
                }
              />
              <Label>Negotiable</Label>
            </div>
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input
              name="location"
              placeholder="City / State"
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
              placeholder="Provide details about the van’s condition, features, and usage..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Seller Info */}
          <div>
            <Label>Seller Name</Label>
            <Input
              name="sellerName"
              value={formData.sellerName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Phone</Label>
              <Input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Upload Images */}
          <div>
            <Label>Upload Images</Label>
            <Input
              name="images"
              type="file"
              multiple
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          <Button type="submit" className="w-full">
            Submit Van Sale Ad
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
