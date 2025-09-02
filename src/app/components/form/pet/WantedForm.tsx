"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

export default function PetWantedForm() {
  const [formData, setFormData] = useState({
    wantedPetType: "",
    breedPreference: "",
    agePreference: "",
    genderPreference: "",
    sizePreference: "",
    location: "",
    budget: "",
    additionalInfo: "",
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
    console.log("Pet Wanted Form Submitted:", formData);
  };

  return (
    <Card className="max-w-2xl mx-auto my-8 shadow-lg">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-6">🐾 Pet Wanted Form</h2>
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Pet Type */}
          <div>
            <Label>Type of Pet Wanted</Label>
            <Select onValueChange={(val) => handleSelectChange("wantedPetType", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Pet Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dog">Dog</SelectItem>
                <SelectItem value="cat">Cat</SelectItem>
                <SelectItem value="bird">Bird</SelectItem>
                <SelectItem value="rabbit">Rabbit</SelectItem>
                <SelectItem value="others">Others</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Breed Preference */}
          <div>
            <Label>Breed Preference</Label>
            <Input
              name="breedPreference"
              placeholder="e.g., Labrador, Persian, German Shepherd"
              value={formData.breedPreference}
              onChange={handleChange}
            />
          </div>

          {/* Age Preference */}
          <div>
            <Label>Preferred Age</Label>
            <Input
              name="agePreference"
              placeholder="e.g., Puppy/Kitten, 1-2 years, Senior"
              value={formData.agePreference}
              onChange={handleChange}
            />
          </div>

          {/* Gender Preference */}
          <div>
            <Label>Gender Preference</Label>
            <RadioGroup
              onValueChange={(val) => handleSelectChange("genderPreference", val)}
              className="flex space-x-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female">Female</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="any" id="any" />
                <Label htmlFor="any">Any</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Size Preference */}
          <div>
            <Label>Size Preference</Label>
            <Select onValueChange={(val) => handleSelectChange("sizePreference", val)}>
              <SelectTrigger>
                <SelectValue placeholder="Select Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Small</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
                <SelectItem value="any">Any</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div>
            <Label>Preferred Location</Label>
            <Input
              name="location"
              placeholder="City, State"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          {/* Budget */}
          <div>
            <Label>Budget (if applicable)</Label>
            <Input
              type="number"
              name="budget"
              placeholder="Enter your budget"
              value={formData.budget}
              onChange={handleChange}
            />
          </div>

          {/* Additional Info */}
          <div>
            <Label>Additional Information</Label>
            <Textarea
              name="additionalInfo"
              placeholder="e.g., Looking for a pet suitable for apartment living"
              value={formData.additionalInfo}
              onChange={handleChange}
            />
          </div>

          {/* Contact Info */}
          <div>
            <Label>Your Name</Label>
            <Input
              name="contactName"
              placeholder="Full Name"
              value={formData.contactName}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label>Phone Number</Label>
            <Input
              type="tel"
              name="contactPhone"
              placeholder="e.g., +91 9876543210"
              value={formData.contactPhone}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              type="email"
              name="contactEmail"
              placeholder="example@email.com"
              value={formData.contactEmail}
              onChange={handleChange}
            />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full">
            Submit Pet Wanted Request
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
