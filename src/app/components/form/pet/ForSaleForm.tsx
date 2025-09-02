"use client";

import { useState } from "react";
import { usePostFormStore } from '../../../../app/post/store/postFormStore';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

export default function PetsForm() {
  const { formData, setFormData } = usePostFormStore();
  const [petType, setPetType] = useState("");

  const handleChange = (field, value) => {
    setFormData("pets", { ...formData.pets, [field]: value });
  };

  return (
    <Card className="max-w-3xl mx-auto mt-6 shadow-lg rounded-2xl">
      <CardContent className="space-y-6">
        <h2 className="text-xl font-bold">🐾 Pets Form</h2>

        {/* Pet Type */}
        <Select onValueChange={(value) => handleChange("petType", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select Pet Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dog">Dog</SelectItem>
            <SelectItem value="cat">Cat</SelectItem>
            <SelectItem value="bird">Bird</SelectItem>
            <SelectItem value="fish">Fish</SelectItem>
            <SelectItem value="others">Others</SelectItem>
          </SelectContent>
        </Select>

        <Input
          placeholder="Breed"
          onChange={(e) => handleChange("breed", e.target.value)}
        />
        <Input
          placeholder="Age (e.g. 2 years)"
          onChange={(e) => handleChange("age", e.target.value)}
        />

        {/* Gender */}
        <Select onValueChange={(value) => handleChange("gender", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select Gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="male">Male</SelectItem>
            <SelectItem value="female">Female</SelectItem>
          </SelectContent>
        </Select>

        <Input
          placeholder="Size (Small, Medium, Large)"
          onChange={(e) => handleChange("size", e.target.value)}
        />

        {/* Vaccination */}
        <Select onValueChange={(value) => handleChange("vaccination", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Vaccination Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="yes">Yes</SelectItem>
            <SelectItem value="no">No</SelectItem>
            <SelectItem value="partial">Partial</SelectItem>
          </SelectContent>
        </Select>

        <Input
          type="number"
          placeholder="Price / Adoption Fee"
          onChange={(e) => handleChange("price", e.target.value)}
        />

        {/* Owner Details */}
        <h3 className="text-lg font-semibold">Owner Details</h3>
        <Input
          placeholder="Name"
          onChange={(e) => handleChange("ownerName", e.target.value)}
        />
        <Input
          placeholder="Contact Number"
          onChange={(e) => handleChange("ownerPhone", e.target.value)}
        />
        <Input
          placeholder="Email"
          onChange={(e) => handleChange("ownerEmail", e.target.value)}
        />
        <Input
          placeholder="Location (City, State, Pincode)"
          onChange={(e) => handleChange("location", e.target.value)}
        />

        {/* Additional */}
        <Textarea
          placeholder="Pet Description / Notes"
          onChange={(e) => handleChange("description", e.target.value)}
        />

        <Input
          type="file"
          multiple
          onChange={(e) => handleChange("photos", e.target.files)}
        />

        <Button className="w-full">Submit</Button>
      </CardContent>
    </Card>
  );
}
