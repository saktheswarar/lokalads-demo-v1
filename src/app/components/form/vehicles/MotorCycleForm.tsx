"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function MotorcycleSaleForm() {
  const [formData, setFormData] = useState({
    title: "",
    make: "",
    model: "",
    year: "",
    mileage: "",
    engineCapacity: "",
    fuelType: "",
    transmission: "",
    condition: "",
    ownership: "",
    price: "",
    location: "",
    description: "",
    sellerName: "",
    contactNumber: "",
    email: "",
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
    console.log("Motorcycle Sale Form Data:", formData);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Motorcycle for Sale</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Title */}
        <div>
          <Label>Ad Title</Label>
          <Input name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Yamaha R15 V4 for Sale" />
        </div>

        {/* Make & Model */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Make</Label>
            <Input name="make" value={formData.make} onChange={handleChange} placeholder="e.g. Yamaha" />
          </div>
          <div>
            <Label>Model</Label>
            <Input name="model" value={formData.model} onChange={handleChange} placeholder="e.g. R15 V4" />
          </div>
        </div>

        {/* Year & Mileage */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Year</Label>
            <Input type="number" name="year" value={formData.year} onChange={handleChange} placeholder="e.g. 2022" />
          </div>
          <div>
            <Label>Mileage (km)</Label>
            <Input type="number" name="mileage" value={formData.mileage} onChange={handleChange} placeholder="e.g. 15000" />
          </div>
        </div>

        {/* Engine Capacity */}
        <div>
          <Label>Engine Capacity (cc)</Label>
          <Input type="number" name="engineCapacity" value={formData.engineCapacity} onChange={handleChange} placeholder="e.g. 155" />
        </div>

        {/* Fuel Type & Transmission */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Fuel Type</Label>
            <Select onValueChange={(value) => setFormData({ ...formData, fuelType: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select Fuel Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="petrol">Petrol</SelectItem>
                <SelectItem value="electric">Electric</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Transmission</Label>
            <Select onValueChange={(value) => setFormData({ ...formData, transmission: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select Transmission" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manual">Manual</SelectItem>
                <SelectItem value="automatic">Automatic</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Condition & Ownership */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Condition</Label>
            <Select onValueChange={(value) => setFormData({ ...formData, condition: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select Condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="used">Used</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Ownership</Label>
            <Select onValueChange={(value) => setFormData({ ...formData, ownership: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select Ownership" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="first">First Owner</SelectItem>
                <SelectItem value="second">Second Owner</SelectItem>
                <SelectItem value="third">Third Owner</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Price & Location */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Price (₹)</Label>
            <Input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g. 1,50,000" />
          </div>
          <div>
            <Label>Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} placeholder="City / State" />
          </div>
        </div>

        {/* Description */}
        <div>
          <Label>Description</Label>
          <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Provide additional details about the motorcycle" />
        </div>

        {/* Seller Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Seller Name</Label>
            <Input name="sellerName" value={formData.sellerName} onChange={handleChange} placeholder="Your Name" />
          </div>
          <div>
            <Label>Contact Number</Label>
            <Input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} placeholder="Phone Number" />
          </div>
        </div>

        <div>
          <Label>Email</Label>
          <Input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" />
        </div>

        {/* Upload Images */}
        <div>
          <Label>Upload Motorcycle Images</Label>
          <Input type="file" name="images" onChange={handleChange} />
        </div>

        {/* Submit */}
        <Button type="submit" className="w-full">Post Motorcycle Ad</Button>
      </form>
    </div>
  );
}
