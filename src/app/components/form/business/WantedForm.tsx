"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function WantedForm() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    budget: "",
    location: "",
    description: "",
    contact: "",
  });

  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (value) => {
    setFormData({ ...formData, category: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Wanted Ad Submitted:", formData);

    // TODO: Send to API
    // await fetch("/post/wanted", { method: "POST", body: JSON.stringify(formData) });

    router.push("/success");
  };

  return (
    <Card className="max-w-2xl mx-auto mt-6 shadow-lg">
      <CardContent className="p-6">
        <h2 className="text-xl font-bold mb-4">Post a Wanted Ad</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <Label>Ad Title</Label>
            <Input
              name="title"
              placeholder="e.g., Looking for a used laptop"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Category</Label>
            <Select onValueChange={handleCategoryChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="furniture">Home & Furniture</SelectItem>
                <SelectItem value="vehicles">Vehicles</SelectItem>
                <SelectItem value="services">Services</SelectItem>
                <SelectItem value="jobs">Jobs</SelectItem>
                <SelectItem value="misc">Miscellaneous</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Budget (Optional)</Label>
            <Input
              name="budget"
              placeholder="e.g., $500"
              value={formData.budget}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label>Preferred Location</Label>
            <Input
              name="location"
              placeholder="e.g., New York, NY"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              placeholder="Describe what you are looking for..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label>Contact Information</Label>
            <Input
              name="contact"
              placeholder="Phone or Email"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Submit Wanted Ad
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
