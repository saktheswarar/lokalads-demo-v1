"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function FinancialServicesForm() {
  const [formData, setFormData] = useState({
    serviceType: "",
    companyName: "",
    licenseNumber: "",
    experience: "",
    location: "",
    contactPerson: "",
    phone: "",
    email: "",
    website: "",
    description: "",
    pricingModel: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelect = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Financial Service Data Submitted:", formData);
  };

  return (
    <Card className="w-full max-w-3xl mx-auto my-6 shadow-lg rounded-2xl">
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Financial Services Form</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Service Type */}
          <div>
            <Label>Service Type</Label>
            <Select onValueChange={(value) => handleSelect("serviceType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Service Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="accounting">Accounting</SelectItem>
                <SelectItem value="tax">Tax Advisory</SelectItem>
                <SelectItem value="investment">Investment Services</SelectItem>
                <SelectItem value="loan">Loan & Credit Services</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Company Name */}
          <div>
            <Label>Company Name</Label>
            <Input name="companyName" value={formData.companyName} onChange={handleChange} placeholder="Enter company name" />
          </div>

          {/* License Number */}
          <div>
            <Label>License/Registration Number</Label>
            <Input name="licenseNumber" value={formData.licenseNumber} onChange={handleChange} placeholder="Enter license/registration number" />
          </div>

          {/* Experience */}
          <div>
            <Label>Years of Experience</Label>
            <Input name="experience" value={formData.experience} onChange={handleChange} placeholder="e.g. 5 years" />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} placeholder="City, State, Country" />
          </div>

          {/* Contact Person */}
          <div>
            <Label>Contact Person</Label>
            <Input name="contactPerson" value={formData.contactPerson} onChange={handleChange} placeholder="Full Name" />
          </div>

          {/* Phone */}
          <div>
            <Label>Phone Number</Label>
            <Input name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
          </div>

          {/* Email */}
          <div>
            <Label>Email Address</Label>
            <Input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="example@email.com" />
          </div>

          {/* Website */}
          <div>
            <Label>Website</Label>
            <Input type="url" name="website" value={formData.website} onChange={handleChange} placeholder="https://yourcompany.com" />
          </div>

          {/* Pricing Model */}
          <div>
            <Label>Pricing Model</Label>
            <Select onValueChange={(value) => handleSelect("pricingModel", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Pricing Model" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fixed">Fixed Fee</SelectItem>
                <SelectItem value="hourly">Hourly Rate</SelectItem>
                <SelectItem value="commission">Commission-based</SelectItem>
                <SelectItem value="custom">Custom Pricing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div>
            <Label>Service Description</Label>
            <Textarea name="description" value={formData.description} onChange={handleChange} placeholder="Describe your financial services in detail..." />
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full">Submit Financial Service</Button>
        </form>
      </CardContent>
    </Card>
  );
}
