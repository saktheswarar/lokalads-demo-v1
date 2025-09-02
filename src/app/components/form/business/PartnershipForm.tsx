"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function PartnershipOpportunitiesForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    partnershipType: "",
    businessName: "",
    industry: "",
    location: "",
    contactPerson: "",
    phone: "",
    email: "",
    investment: "",
    collaborationDetails: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
    // API call here
    router.push("/success");
  };

  return (
    <Card className="max-w-2xl mx-auto my-10 shadow-lg rounded-2xl">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-4">Partnership Opportunities</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Partnership Type */}
          <div>
            <Label>Partnership Type</Label>
            <Select onValueChange={(value) => handleSelectChange("partnershipType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="joint-venture">Joint Venture</SelectItem>
                <SelectItem value="strategic-alliance">Strategic Alliance</SelectItem>
                <SelectItem value="distribution">Distribution Partnership</SelectItem>
                <SelectItem value="franchise">Franchise</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Business Name */}
          <div>
            <Label>Business Name</Label>
            <Input name="businessName" value={formData.businessName} onChange={handleChange} required />
          </div>

          {/* Industry */}
          <div>
            <Label>Industry</Label>
            <Input name="industry" value={formData.industry} onChange={handleChange} required />
          </div>

          {/* Location */}
          <div>
            <Label>Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} required />
          </div>

          {/* Contact Person */}
          <div>
            <Label>Contact Person</Label>
            <Input name="contactPerson" value={formData.contactPerson} onChange={handleChange} required />
          </div>

          {/* Phone */}
          <div>
            <Label>Phone</Label>
            <Input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          </div>

          {/* Email */}
          <div>
            <Label>Email</Label>
            <Input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>

          {/* Investment Range */}
          <div>
            <Label>Investment Range (if applicable)</Label>
            <Input name="investment" value={formData.investment} onChange={handleChange} />
          </div>

          {/* Collaboration Details */}
          <div>
            <Label>Collaboration Details</Label>
            <Textarea name="collaborationDetails" value={formData.collaborationDetails} onChange={handleChange} />
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full">
            Submit Partnership Proposal
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
