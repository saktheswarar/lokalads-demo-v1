"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export default function CarSaleForm() {
  const [formData, setFormData] = useState({
    // Basic Info
    title: "",
    description: "",
    price: "",

    // Vehicle Details
    make: "",
    model: "",
    year: "",
    mileage: "",
    fuelType: "",
    transmission: "",
    bodyType: "",
    color: "",

    // Ownership
    ownerType: "",
    registrationNumber: "",
    insuranceValidTill: "",
    serviceHistory: "",

    // Seller Info
    sellerName: "",
    sellerPhone: "",
    sellerEmail: "",
    location: "",

    // Media
    images: [],
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === "file" ? files : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Car Sale Form Submitted:", formData);
  };

  return (
    <Card className="max-w-3xl mx-auto p-6 shadow-md rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-semibold mb-4">Car Sale Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Basic Info */}
          <div>
            <Label>Ad Title</Label>
            <Input name="title" value={formData.title} onChange={handleChange} required />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea name="description" value={formData.description} onChange={handleChange} />
          </div>
          <div>
            <Label>Price (₹)</Label>
            <Input type="number" name="price" value={formData.price} onChange={handleChange} required />
          </div>

          {/* Vehicle Details */}
          <h3 className="text-lg font-semibold mt-6">Vehicle Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Make</Label>
              <Input name="make" value={formData.make} onChange={handleChange} required />
            </div>
            <div>
              <Label>Model</Label>
              <Input name="model" value={formData.model} onChange={handleChange} required />
            </div>
            <div>
              <Label>Year</Label>
              <Input type="number" name="year" value={formData.year} onChange={handleChange} required />
            </div>
            <div>
              <Label>Mileage (km)</Label>
              <Input type="number" name="mileage" value={formData.mileage} onChange={handleChange} />
            </div>
            <div>
              <Label>Fuel Type</Label>
              <Input name="fuelType" value={formData.fuelType} onChange={handleChange} placeholder="Petrol, Diesel, Electric..." />
            </div>
            <div>
              <Label>Transmission</Label>
              <Input name="transmission" value={formData.transmission} onChange={handleChange} placeholder="Manual / Automatic" />
            </div>
            <div>
              <Label>Body Type</Label>
              <Input name="bodyType" value={formData.bodyType} onChange={handleChange} placeholder="SUV, Sedan, Hatchback..." />
            </div>
            <div>
              <Label>Color</Label>
              <Input name="color" value={formData.color} onChange={handleChange} />
            </div>
          </div>

          {/* Ownership */}
          <h3 className="text-lg font-semibold mt-6">Ownership</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Owner Type</Label>
              <Input name="ownerType" value={formData.ownerType} onChange={handleChange} placeholder="First Owner / Second Owner" />
            </div>
            <div>
              <Label>Registration Number</Label>
              <Input name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} />
            </div>
            <div>
              <Label>Insurance Valid Till</Label>
              <Input type="date" name="insuranceValidTill" value={formData.insuranceValidTill} onChange={handleChange} />
            </div>
            <div>
              <Label>Service History</Label>
              <Input name="serviceHistory" value={formData.serviceHistory} onChange={handleChange} placeholder="Full / Partial / None" />
            </div>
          </div>

          {/* Seller Info */}
          <h3 className="text-lg font-semibold mt-6">Seller Information</h3>
          <div>
            <Label>Name</Label>
            <Input name="sellerName" value={formData.sellerName} onChange={handleChange} required />
          </div>
          <div>
            <Label>Phone</Label>
            <Input type="tel" name="sellerPhone" value={formData.sellerPhone} onChange={handleChange} required />
          </div>
          <div>
            <Label>Email</Label>
            <Input type="email" name="sellerEmail" value={formData.sellerEmail} onChange={handleChange} />
          </div>
          <div>
            <Label>Location</Label>
            <Input name="location" value={formData.location} onChange={handleChange} />
          </div>

          {/* Images */}
          <div>
            <Label>Upload Car Images</Label>
            <Input type="file" name="images" multiple onChange={handleChange} />
          </div>

          <Button type="submit" className="w-full mt-4">
            Submit Car Ad
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
