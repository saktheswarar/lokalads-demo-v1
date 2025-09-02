"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function AutomotiveForm() {
  const [formData, setFormData] = useState({
    vehicleType: "",
    brand: "",
    model: "",
    year: "",
    condition: "",
    mileage: "",
    fuelType: "",
    price: "",
    location: "",
    description: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-6">Automotive Form</h2>

        <div className="space-y-4">
          {/* Vehicle Type */}
          <div>
            <Label>Vehicle Type</Label>
            <Select onValueChange={(value) => handleSelectChange("vehicleType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Vehicle Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="car">Car</SelectItem>
                <SelectItem value="motorcycle">Motorcycle</SelectItem>
                <SelectItem value="truck">Truck</SelectItem>
                <SelectItem value="van">Van</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Brand */}
          <div>
            <Label>Brand</Label>
            <Input
              name="brand"
              value={formData.brand}
              onChange={handleChange}
              placeholder="e.g. Toyota, Honda"
            />
          </div>

          {/* Model */}
          <div>
            <Label>Model</Label>
            <Input
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="e.g. Corolla, Civic"
            />
          </div>

          {/* Year */}
          <div>
            <Label>Year</Label>
            <Input
              type="number"
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="Manufacture Year (e.g. 2020)"
            />
          </div>

          {/* Condition */}
          <div>
            <Label>Condition</Label>
            <Select onValueChange={(value) => handleSelectChange("condition", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="used">Used</SelectItem>
                <SelectItem value="certified-preowned">Certified Pre-Owned</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mileage */}
          <div>
            <Label>Mileage (km)</Label>
            <Input
              name="mileage"
              value={formData.mileage}
              onChange={handleChange}
              placeholder="e.g. 20,000 km"
            />
          </div>

          {/* Fuel Type */}
          <div>
            <Label>Fuel Type</Label>
            <Select onValueChange={(value) => handleSelectChange("fuelType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Fuel Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="petrol">Petrol</SelectItem>
                <SelectItem value="diesel">Diesel</SelectItem>
                <SelectItem value="electric">Electric</SelectItem>
                <SelectItem value="hybrid">Hybrid</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price */}
          <div>
            <Label>Price</Label>
            <Input
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g. ₹5,00,000"
            />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="City, State"
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide details about the vehicle"
            />
          </div>

          {/* Contact Info */}
          <div>
            <Label>Contact Name</Label>
            <Input
              name="contactName"
              value={formData.contactName}
              onChange={handleChange}
              placeholder="Contact Person"
            />
          </div>
          <div>
            <Label>Contact Email</Label>
            <Input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              placeholder="Email Address"
            />
          </div>
          <div>
            <Label>Contact Phone</Label>
            <Input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              placeholder="Phone Number"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
