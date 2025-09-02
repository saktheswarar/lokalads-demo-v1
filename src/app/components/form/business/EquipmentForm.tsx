"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function EquipmentSuppliesForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    condition: "",
    price: "",
    quantity: "",
    location: "",
    sellerType: "",
    brand: "",
    model: "",
    description: "",
    contactName: "",
    contactPhone: "",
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
    console.log("Equipment & Supplies Form Data:", formData);
    router.push("/success");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Card className="shadow-lg rounded-2xl">
        <CardContent className="p-6 space-y-6">
          <h2 className="text-2xl font-bold">Equipment & Supplies Listing</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Title */}
            <div>
              <Label>Title</Label>
              <Input
                name="title"
                placeholder="e.g. Industrial Generator for Sale"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            {/* Category */}
            <div>
              <Label>Category</Label>
              <Select onValueChange={(val) => handleSelectChange("category", val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="machinery">Machinery</SelectItem>
                  <SelectItem value="tools">Tools</SelectItem>
                  <SelectItem value="office_supplies">Office Supplies</SelectItem>
                  <SelectItem value="construction_equipment">Construction Equipment</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Condition */}
            <div>
              <Label>Condition</Label>
              <Select onValueChange={(val) => handleSelectChange("condition", val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="used">Used</SelectItem>
                  <SelectItem value="refurbished">Refurbished</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Price */}
            <div>
              <Label>Price (₹)</Label>
              <Input
                name="price"
                type="number"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>

            {/* Quantity */}
            <div>
              <Label>Quantity</Label>
              <Input
                name="quantity"
                type="number"
                placeholder="Enter available units"
                value={formData.quantity}
                onChange={handleChange}
              />
            </div>

            {/* Location */}
            <div>
              <Label>Location</Label>
              <Input
                name="location"
                placeholder="e.g. Chennai, Tamil Nadu"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            {/* Seller Type */}
            <div>
              <Label>Seller Type</Label>
              <Select onValueChange={(val) => handleSelectChange("sellerType", val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Seller Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="individual">Individual</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="dealer">Dealer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Brand */}
            <div>
              <Label>Brand</Label>
              <Input
                name="brand"
                placeholder="e.g. Caterpillar, Bosch"
                value={formData.brand}
                onChange={handleChange}
              />
            </div>

            {/* Model */}
            <div>
              <Label>Model</Label>
              <Input
                name="model"
                placeholder="e.g. X200 Heavy Duty"
                value={formData.model}
                onChange={handleChange}
              />
            </div>

            {/* Description */}
            <div>
              <Label>Description</Label>
              <Textarea
                name="description"
                placeholder="Provide details about the equipment/supplies"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            {/* Contact Info */}
            <div>
              <Label>Contact Name</Label>
              <Input
                name="contactName"
                placeholder="Enter contact person"
                value={formData.contactName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label>Contact Phone</Label>
              <Input
                name="contactPhone"
                type="tel"
                placeholder="Enter phone number"
                value={formData.contactPhone}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label>Contact Email</Label>
              <Input
                name="contactEmail"
                type="email"
                placeholder="Enter email address"
                value={formData.contactEmail}
                onChange={handleChange}
              />
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full">
              Submit Listing
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
