"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function VehicleWantedForm() {
  const [formData, setFormData] = useState({
    category: "",
    make: "",
    model: "",
    year: "",
    budget: "",
    fuelType: "",
    transmission: "",
    location: "",
    additionalInfo: "",
    contactName: "",
    contactNumber: "",
    contactEmail: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Vehicle Wanted Form Data:", formData);
  };

  return (
    <Card className="max-w-2xl mx-auto my-6 shadow-lg rounded-2xl">
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Post Vehicle Wanted Ad</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Vehicle Category */}
          <div>
            <Label>Vehicle Category</Label>
            <Select onValueChange={(value) => handleSelectChange("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="car">Car</SelectItem>
                <SelectItem value="motorcycle">Motorcycle</SelectItem>
                <SelectItem value="van">Van</SelectItem>
                <SelectItem value="truck">Truck</SelectItem>
                <SelectItem value="parts">Parts</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Make & Model */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Preferred Make</Label>
              <Input name="make" value={formData.make} onChange={handleChange} placeholder="e.g., Toyota" />
            </div>
            <div>
              <Label>Preferred Model</Label>
              <Input name="model" value={formData.model} onChange={handleChange} placeholder="e.g., Corolla" />
            </div>
          </div>

          {/* Year & Budget */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Preferred Year</Label>
              <Input type="number" name="year" value={formData.year} onChange={handleChange} placeholder="e.g., 2018" />
            </div>
            <div>
              <Label>Budget (Max)</Label>
              <Input type="number" name="budget" value={formData.budget} onChange={handleChange} placeholder="e.g., 10,00,000" />
            </div>
          </div>

          {/* Fuel Type & Transmission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Fuel Type</Label>
              <Select onValueChange={(value) => handleSelectChange("fuelType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select fuel type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="petrol">Petrol</SelectItem>
                  <SelectItem value="diesel">Diesel</SelectItem>
                  <SelectItem value="electric">Electric</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="cng">CNG</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Transmission</Label>
              <Select onValueChange={(value) => handleSelectChange("transmission", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select transmission" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="automatic">Automatic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Location */}
          <div>
            <Label>Preferred Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} placeholder="City / State" />
          </div>

          {/* Additional Info */}
          <div>
            <Label>Additional Information</Label>
            <Textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} placeholder="Any specific requirements..." />
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Contact Name</Label>
              <Input name="contactName" value={formData.contactName} onChange={handleChange} placeholder="Your name" />
            </div>
            <div>
              <Label>Contact Number</Label>
              <Input name="contactNumber" value={formData.contactNumber} onChange={handleChange} placeholder="Phone number" />
            </div>
          </div>
          <div>
            <Label>Contact Email</Label>
            <Input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} placeholder="Email address" />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">Submit Wanted Ad</Button>
        </form>
      </CardContent>
    </Card>
  );
}
