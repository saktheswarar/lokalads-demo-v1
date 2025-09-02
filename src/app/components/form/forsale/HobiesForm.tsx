"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function HobbiesCollectionsForm() {
  const [formData, setFormData] = useState({
    title: "",
    itemType: "",
    condition: "",
    price: "",
    negotiable: false,
    description: "",
    location: "",
    sellerName: "",
    sellerPhone: "",
    sellerEmail: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Hobbies & Collections Listing Submitted:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-semibold">Post a Hobbies & Collections Ad</h2>

      {/* Title */}
      <div>
        <Label>Ad Title</Label>
        <Input name="title" placeholder="e.g., Antique Stamp Collection for Sale" value={formData.title} onChange={handleChange} required />
      </div>

      {/* Item Type */}
      <div>
        <Label>Item Type</Label>
        <Select onValueChange={(value) => setFormData({ ...formData, itemType: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select item type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="art">Art</SelectItem>
            <SelectItem value="antiques">Antiques</SelectItem>
            <SelectItem value="books">Books & Comics</SelectItem>
            <SelectItem value="musical">Musical Instruments</SelectItem>
            <SelectItem value="stamps">Stamps & Coins</SelectItem>
            <SelectItem value="sports">Sports Memorabilia</SelectItem>
            <SelectItem value="other">Other Collectibles</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Condition */}
      <div>
        <Label>Condition</Label>
        <Select onValueChange={(value) => setFormData({ ...formData, condition: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="like-new">Like New</SelectItem>
            <SelectItem value="used">Used</SelectItem>
            <SelectItem value="vintage">Vintage</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price */}
      <div>
        <Label>Price</Label>
        <Input type="number" name="price" placeholder="Enter price" value={formData.price} onChange={handleChange} required />
        <div className="flex items-center mt-2">
          <input type="checkbox" name="negotiable" checked={formData.negotiable} onChange={handleChange} className="mr-2" />
          <Label>Negotiable</Label>
        </div>
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>
        <Textarea name="description" placeholder="Describe your hobby/collectible item in detail" value={formData.description} onChange={handleChange} required />
      </div>

      {/* Location */}
      <div>
        <Label>Location</Label>
        <Input name="location" placeholder="Enter your city or area" value={formData.location} onChange={handleChange} required />
      </div>

      {/* Seller Information */}
      <h3 className="text-lg font-semibold mt-6">Seller Information</h3>
      <div>
        <Label>Name</Label>
        <Input name="sellerName" placeholder="Your full name" value={formData.sellerName} onChange={handleChange} required />
      </div>
      <div>
        <Label>Phone Number</Label>
        <Input type="tel" name="sellerPhone" placeholder="Enter your phone number" value={formData.sellerPhone} onChange={handleChange} required />
      </div>
      <div>
        <Label>Email Address</Label>
        <Input type="email" name="sellerEmail" placeholder="Enter your email" value={formData.sellerEmail} onChange={handleChange} required />
      </div>

      {/* Submit */}
      <Button type="submit" className="w-full">Post Ad</Button>
    </form>
  );
}
