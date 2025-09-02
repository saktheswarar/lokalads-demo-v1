"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OfficeSuppliesForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    condition: "",
    type: "",
    brand: "",
    model: "",
    quantity: "",
    color: "",
    material: "",
    features: "",
    price: "",
    negotiable: false,
    bulkDiscount: false,
    sellerName: "",
    businessType: "",
    location: "",
    contact: "",
    email: "",
    delivery: false,
    warranty: "",
    returnPolicy: "",
    description: "",
  });

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Office Supplies Form Submitted:", formData);
    // 👉 API call here
    router.push("/success"); 
  };

  return (
    <Card className="max-w-3xl mx-auto my-10 shadow-lg rounded-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">
          Post Office Supplies for Sale
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <Label>Item Title</Label>
            <Input
              placeholder="Ex: Office Chair, Printer, Stationery Set"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
            />
          </div>

          {/* Condition */}
          <div>
            <Label>Condition</Label>
            <Select
              onValueChange={(value) => handleChange("condition", value)}
            >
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

          {/* Type of Supply */}
          <div>
            <Label>Type of Supply</Label>
            <Select onValueChange={(value) => handleChange("type", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="stationery">Stationery</SelectItem>
                <SelectItem value="printer">Printers & Scanners</SelectItem>
                <SelectItem value="furniture">Office Furniture</SelectItem>
                <SelectItem value="storage">Filing & Storage</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Brand & Model */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Brand/Manufacturer</Label>
              <Input
                placeholder="Ex: HP, Canon, IKEA"
                value={formData.brand}
                onChange={(e) => handleChange("brand", e.target.value)}
              />
            </div>
            <div>
              <Label>Model/Series</Label>
              <Input
                placeholder="Ex: LaserJet Pro, MALM Desk"
                value={formData.model}
                onChange={(e) => handleChange("model", e.target.value)}
              />
            </div>
          </div>

          {/* Quantity, Color, Material */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Quantity Available</Label>
              <Input
                type="number"
                value={formData.quantity}
                onChange={(e) => handleChange("quantity", e.target.value)}
              />
            </div>
            <div>
              <Label>Color/Finish</Label>
              <Input
                value={formData.color}
                onChange={(e) => handleChange("color", e.target.value)}
              />
            </div>
            <div>
              <Label>Material</Label>
              <Input
                placeholder="Ex: Wood, Plastic, Metal"
                value={formData.material}
                onChange={(e) => handleChange("material", e.target.value)}
              />
            </div>
          </div>

          {/* Features */}
          <div>
            <Label>Features/Specifications</Label>
            <Textarea
              placeholder="Ex: Adjustable height, Wireless, Ergonomic design"
              value={formData.features}
              onChange={(e) => handleChange("features", e.target.value)}
            />
          </div>

          {/* Pricing */}
          <div>
            <Label>Price (₹)</Label>
            <Input
              type="number"
              value={formData.price}
              onChange={(e) => handleChange("price", e.target.value)}
            />
            <div className="flex gap-4 mt-2">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={formData.negotiable}
                  onCheckedChange={(value) =>
                    handleChange("negotiable", value)
                  }
                />
                <Label>Negotiable</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={formData.bulkDiscount}
                  onCheckedChange={(value) =>
                    handleChange("bulkDiscount", value)
                  }
                />
                <Label>Bulk Discount Available</Label>
              </div>
            </div>
          </div>

          {/* Seller Details */}
          <div>
            <Label>Seller Name</Label>
            <Input
              value={formData.sellerName}
              onChange={(e) => handleChange("sellerName", e.target.value)}
            />
          </div>
          <div>
            <Label>Business / Individual</Label>
            <Input
              placeholder="Ex: Individual, Company"
              value={formData.businessType}
              onChange={(e) => handleChange("businessType", e.target.value)}
            />
          </div>
          <div>
            <Label>Location</Label>
            <Input
              value={formData.location}
              onChange={(e) => handleChange("location", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Contact Number</Label>
              <Input
                type="tel"
                value={formData.contact}
                onChange={(e) => handleChange("contact", e.target.value)}
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>
          </div>

          {/* Extra Options */}
          <div className="flex items-center gap-2">
            <Checkbox
              checked={formData.delivery}
              onCheckedChange={(value) => handleChange("delivery", value)}
            />
            <Label>Delivery Available</Label>
          </div>
          <div>
            <Label>Warranty/Guarantee</Label>
            <Input
              placeholder="Ex: 6 Months, 1 Year"
              value={formData.warranty}
              onChange={(e) => handleChange("warranty", e.target.value)}
            />
          </div>
          <div>
            <Label>Return Policy</Label>
            <Input
              placeholder="Ex: 7 Days Return"
              value={formData.returnPolicy}
              onChange={(e) => handleChange("returnPolicy", e.target.value)}
            />
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              placeholder="Provide detailed description..."
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Post Office Supply
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
