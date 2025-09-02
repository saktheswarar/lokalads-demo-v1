"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function BusinessSaleLeaseForm() {
  const [formData, setFormData] = useState({
    businessTitle: "",
    businessType: "",
    transactionType: "",
    location: "",
    askingPrice: "",
    annualRevenue: "",
    leaseTerms: "",
    description: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Business Sale/Lease Data:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6 border rounded-lg shadow-md bg-white">
      <h2 className="text-2xl font-bold mb-4">Business Sale / Lease Form</h2>

      {/* Business Title */}
      <div>
        <Label>Business Title</Label>
        <Input
          name="businessTitle"
          value={formData.businessTitle}
          onChange={handleChange}
          placeholder="Enter business title"
        />
      </div>

      {/* Business Type */}
      <div>
        <Label>Business Type</Label>
        <Input
          name="businessType"
          value={formData.businessType}
          onChange={handleChange}
          placeholder="E.g., Restaurant, Retail, IT Services"
        />
      </div>

      {/* Transaction Type */}
      <div>
        <Label>Transaction Type</Label>
        <Select
          onValueChange={(value) => setFormData({ ...formData, transactionType: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Transaction Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sale">For Sale</SelectItem>
            <SelectItem value="lease">For Lease</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Location */}
      <div>
        <Label>Location</Label>
        <Input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Enter business location"
        />
      </div>

      {/* Asking Price */}
      <div>
        <Label>Asking Price (₹ / $)</Label>
        <Input
          type="number"
          name="askingPrice"
          value={formData.askingPrice}
          onChange={handleChange}
          placeholder="Enter asking price"
        />
      </div>

      {/* Annual Revenue */}
      <div>
        <Label>Annual Revenue (Optional)</Label>
        <Input
          type="number"
          name="annualRevenue"
          value={formData.annualRevenue}
          onChange={handleChange}
          placeholder="Enter annual revenue"
        />
      </div>

      {/* Lease Terms */}
      {formData.transactionType === "lease" && (
        <div>
          <Label>Lease Terms</Label>
          <Input
            name="leaseTerms"
            value={formData.leaseTerms}
            onChange={handleChange}
            placeholder="E.g., 5 years, renewable"
          />
        </div>
      )}

      {/* Description */}
      <div>
        <Label>Business Description</Label>
        <Textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Provide details about the business..."
        />
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Contact Name</Label>
          <Input
            name="contactName"
            value={formData.contactName}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>
        <div>
          <Label>Contact Email</Label>
          <Input
            type="email"
            name="contactEmail"
            value={formData.contactEmail}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>
        <div className="md:col-span-2">
          <Label>Contact Phone</Label>
          <Input
            type="tel"
            name="contactPhone"
            value={formData.contactPhone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
        </div>
      </div>

      {/* Submit */}
      <Button type="submit" className="w-full">Submit</Button>
    </form>
  );
}
