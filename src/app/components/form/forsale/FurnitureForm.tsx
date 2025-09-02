"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function HomeFurnitureForm() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    condition: "",
    material: "",
    brand: "",
    dimensions: "",
    price: "",
    location: "",
    description: "",
    images: null as File[] | null,
    sellerName: "",
    sellerPhone: "",
    sellerEmail: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({ ...formData, images: Array.from(e.target.files) });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // API call can go here
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6 border rounded-2xl shadow-md bg-white">
      <h2 className="text-2xl font-semibold text-center">Post Home & Furniture Ad</h2>

      {/* Title */}
      <div>
        <Label>Ad Title</Label>
        <Input name="title" value={formData.title} onChange={handleChange} placeholder="E.g., Wooden Dining Table" required />
      </div>

      {/* Category */}
      <div>
        <Label>Category</Label>
        <Select onValueChange={(val) => handleSelectChange("category", val)}>
          <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="sofa">Sofa & Seating</SelectItem>
            <SelectItem value="bed">Beds & Mattresses</SelectItem>
            <SelectItem value="dining">Dining & Tables</SelectItem>
            <SelectItem value="storage">Storage & Cabinets</SelectItem>
            <SelectItem value="decor">Home Decor</SelectItem>
            <SelectItem value="other">Other Furniture</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Condition */}
      <div>
        <Label>Condition</Label>
        <Select onValueChange={(val) => handleSelectChange("condition", val)}>
          <SelectTrigger><SelectValue placeholder="Select condition" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="like-new">Like New</SelectItem>
            <SelectItem value="used">Used</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Material */}
      <div>
        <Label>Material</Label>
        <Input name="material" value={formData.material} onChange={handleChange} placeholder="E.g., Teak Wood, Steel, Fabric" />
      </div>

      {/* Brand */}
      <div>
        <Label>Brand (if applicable)</Label>
        <Input name="brand" value={formData.brand} onChange={handleChange} placeholder="E.g., IKEA, Godrej" />
      </div>

      {/* Dimensions */}
      <div>
        <Label>Dimensions</Label>
        <Input name="dimensions" value={formData.dimensions} onChange={handleChange} placeholder="E.g., 6ft x 3ft x 2ft" />
      </div>

      {/* Price */}
      <div>
        <Label>Price (₹)</Label>
        <Input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Enter price" required />
      </div>

      {/* Location */}
      <div>
        <Label>Location</Label>
        <Input name="location" value={formData.location} onChange={handleChange} placeholder="City / Area" required />
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>
        <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Provide details about the item..." required />
      </div>

      {/* Images */}
      <div>
        <Label>Upload Images</Label>
        <Input type="file" multiple accept="image/*" onChange={handleFileChange} />
      </div>

      {/* Seller Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Seller Name</Label>
          <Input name="sellerName" value={formData.sellerName} onChange={handleChange} required />
        </div>
        <div>
          <Label>Seller Phone</Label>
          <Input name="sellerPhone" value={formData.sellerPhone} onChange={handleChange} required />
        </div>
      </div>

      <div>
        <Label>Seller Email</Label>
        <Input type="email" name="sellerEmail" value={formData.sellerEmail} onChange={handleChange} />
      </div>

      {/* Submit */}
      <Button type="submit" className="w-full">Post Ad</Button>
    </form>
  );
}
