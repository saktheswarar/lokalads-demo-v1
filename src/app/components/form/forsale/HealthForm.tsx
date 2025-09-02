"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

export default function HealthBeautyForm() {
  const [formData, setFormData] = useState({
    productType: "",
    brand: "",
    condition: "",
    price: "",
    description: "",
    sellerName: "",
    phone: "",
    email: "",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Health & Beauty Form Data:", formData);
  };

  return (
    <Card className="max-w-2xl mx-auto my-6 shadow-lg rounded-2xl">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-4">Health & Beauty Item Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Product Type */}
          <div>
            <Label>Product Type</Label>
            <Input
              name="productType"
              placeholder="e.g. Skincare, Haircare, Makeup"
              value={formData.productType}
              onChange={handleChange}
              required
            />
          </div>

          {/* Brand */}
          <div>
            <Label>Brand</Label>
            <Input
              name="brand"
              placeholder="e.g. L'Oréal, Himalaya, Lakmé"
              value={formData.brand}
              onChange={handleChange}
            />
          </div>

          {/* Condition */}
          <div>
            <Label>Condition</Label>
            <Select onValueChange={(val) => handleSelectChange("condition", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="like-new">Like New</SelectItem>
                <SelectItem value="used">Used</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price */}
          <div>
            <Label>Price</Label>
            <Input
              type="number"
              name="price"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              placeholder="Describe the product (features, expiry date, etc.)"
              value={formData.description}
              onChange={handleChange}
              rows={4}
            />
          </div>

          {/* Seller Information */}
          <h3 className="text-xl font-semibold mt-6">Seller Information</h3>

          <div>
            <Label>Name</Label>
            <Input
              name="sellerName"
              placeholder="Your name"
              value={formData.sellerName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Phone</Label>
            <Input
              type="tel"
              name="phone"
              placeholder="Contact number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              placeholder="Your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label>Location</Label>
            <Input
              name="location"
              placeholder="City / Area"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full mt-4">
            Submit
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
