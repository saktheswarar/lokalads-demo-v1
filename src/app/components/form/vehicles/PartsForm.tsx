"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PartsForm() {
  const [formData, setFormData] = useState({
    partName: "",
    category: "",
    brand: "",
    condition: "",
    compatibility: "",
    price: "",
    location: "",
    description: "",
    sellerName: "",
    phone: "",
    email: "",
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
    console.log("Parts Form Submitted:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6 border rounded-2xl shadow-md bg-white">
      <h2 className="text-2xl font-semibold">Vehicle Parts & Accessories Form</h2>

      {/* Part Name */}
      <div>
        <Label>Part Name</Label>
        <Input name="partName" value={formData.partName} onChange={handleChange} placeholder="e.g. Brake Pads, Car Battery" />
      </div>

      {/* Category */}
      <div>
        <Label>Category</Label>
        <Select onValueChange={(value) => handleSelectChange("category", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="engine">Engine Parts</SelectItem>
            <SelectItem value="electrical">Electrical & Lighting</SelectItem>
            <SelectItem value="interior">Interior Accessories</SelectItem>
            <SelectItem value="exterior">Exterior Accessories</SelectItem>
            <SelectItem value="tyres">Tyres & Wheels</SelectItem>
            <SelectItem value="others">Others</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Brand */}
      <div>
        <Label>Brand</Label>
        <Input name="brand" value={formData.brand} onChange={handleChange} placeholder="e.g. Bosch, MRF, Exide" />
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
          </SelectContent>
        </Select>
      </div>

      {/* Compatibility */}
      <div>
        <Label>Compatibility</Label>
        <Input name="compatibility" value={formData.compatibility} onChange={handleChange} placeholder="e.g. Maruti Swift, Hero Splendor" />
      </div>

      {/* Price */}
      <div>
        <Label>Price (₹)</Label>
        <Input name="price" value={formData.price} onChange={handleChange} type="number" placeholder="Enter Price" />
      </div>

      {/* Location */}
      <div>
        <Label>Location</Label>
        <Input name="location" value={formData.location} onChange={handleChange} placeholder="City, State" />
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>
        <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Provide additional details about the part" />
      </div>

      {/* Seller Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Seller Name</Label>
          <Input name="sellerName" value={formData.sellerName} onChange={handleChange} placeholder="Enter Your Name" />
        </div>
        <div>
          <Label>Phone Number</Label>
          <Input name="phone" value={formData.phone} onChange={handleChange} placeholder="Enter Phone Number" />
        </div>
      </div>

      <div>
        <Label>Email</Label>
        <Input name="email" value={formData.email} onChange={handleChange} placeholder="Enter Email Address" />
      </div>

      {/* Submit */}
      <Button type="submit" className="w-full">Submit Parts Listing</Button>
    </form>
  );
}
