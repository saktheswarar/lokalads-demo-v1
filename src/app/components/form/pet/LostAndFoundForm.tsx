"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";

export default function PetLostFoundForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    reportType: "lost", // lost | found
    petType: "",
    breed: "",
    color: "",
    age: "",
    lastSeenLocation: "",
    date: null,
    description: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Pet Lost & Found Form Submitted:", formData);
    // 👉 API call here
    router.push("/success");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="shadow-lg">
        <CardContent className="space-y-6 p-6">
          <h2 className="text-2xl font-semibold">Pet Lost & Found Form</h2>

          {/* Report Type */}
          <div className="space-y-2">
            <Label>Report Type</Label>
            <RadioGroup
              value={formData.reportType}
              onValueChange={(val) => handleChange("reportType", val)}
              className="flex space-x-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="lost" id="lost" />
                <Label htmlFor="lost">Lost</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="found" id="found" />
                <Label htmlFor="found">Found</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Pet Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Pet Type</Label>
              <Input
                placeholder="Dog, Cat, Bird..."
                value={formData.petType}
                onChange={(e) => handleChange("petType", e.target.value)}
              />
            </div>
            <div>
              <Label>Breed</Label>
              <Input
                placeholder="Breed (if known)"
                value={formData.breed}
                onChange={(e) => handleChange("breed", e.target.value)}
              />
            </div>
            <div>
              <Label>Color</Label>
              <Input
                placeholder="Pet color"
                value={formData.color}
                onChange={(e) => handleChange("color", e.target.value)}
              />
            </div>
            <div>
              <Label>Age</Label>
              <Input
                placeholder="Approximate age"
                value={formData.age}
                onChange={(e) => handleChange("age", e.target.value)}
              />
            </div>
          </div>

          {/* Location & Date */}
          <div>
            <Label>Last Seen / Found Location</Label>
            <Input
              placeholder="Enter location"
              value={formData.lastSeenLocation}
              onChange={(e) => handleChange("lastSeenLocation", e.target.value)}
            />
          </div>

          <div>
            <Label>Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-start">
                  {formData.date ? format(formData.date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0">
                <Calendar
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => handleChange("date", date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Description */}
          <div>
            <Label>Description</Label>
            <Textarea
              placeholder="Special markings, collar details, behavior..."
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
          </div>

          {/* Contact Info */}
          <h3 className="text-lg font-medium mt-4">Contact Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Contact Name</Label>
              <Input
                placeholder="Your name"
                value={formData.contactName}
                onChange={(e) => handleChange("contactName", e.target.value)}
              />
            </div>
            <div>
              <Label>Phone Number</Label>
              <Input
                placeholder="Phone number"
                value={formData.contactPhone}
                onChange={(e) => handleChange("contactPhone", e.target.value)}
              />
            </div>
            <div className="col-span-2">
              <Label>Email</Label>
              <Input
                placeholder="Email address"
                value={formData.contactEmail}
                onChange={(e) => handleChange("contactEmail", e.target.value)}
              />
            </div>
          </div>

          {/* Submit */}
          <Button onClick={handleSubmit} className="w-full mt-4">
            Submit Report
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
