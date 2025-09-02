"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export default function ForStudentForm() {
  const amenities = [
    "WiFi",
    "Study Table & Chair",
    "Laundry Service",
    "Housekeeping",
    "Common Kitchen",
    "Meals Included",
    "Gym/Fitness",
    "Common Room",
    "Air Conditioning",
    "Security/CCTV",
    "Power Backup",
    "RO Water",
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-center">Add Student Property</h2>

      {/* Property Type */}
      <div className="space-y-2">
        <Label>Property Type</Label>
        <Select name="type">
          <SelectTrigger>
            <SelectValue placeholder="Select property type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Hostel">Hostel</SelectItem>
            <SelectItem value="PG">PG</SelectItem>
            <SelectItem value="SharedApartment">Shared Apartment</SelectItem>
            <SelectItem value="StudentApartment">Student Apartment</SelectItem>
            <SelectItem value="CoLiving">Co-living Space</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Listing Title */}
      <div className="space-y-2">
        <Label>Listing Title</Label>
        <Input
          type="text"
          name="name"
          placeholder="eg. Boys PG Near XYZ University"
          required
        />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label>Description</Label>
        <Textarea
          name="description"
          rows={4}
          placeholder="Describe the property, facilities, nearby colleges/universities"
        />
      </div>

      {/* Location */}
      <div className="space-y-2 bg-blue-50 p-4 rounded-xl">
        <Label>Location</Label>
        <Input type="text" name="location.street" placeholder="Street" />
        <Input type="text" name="location.city" placeholder="City" required />
        <Input type="text" name="location.state" placeholder="State" required />
        <Input type="text" name="location.zipcode" placeholder="Zipcode" />
      </div>

      {/* Occupancy */}
      <div className="space-y-2">
        <Label>Occupancy Type</Label>
        <Select name="occupancy">
          <SelectTrigger>
            <SelectValue placeholder="Select occupancy" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Single">Single</SelectItem>
            <SelectItem value="Double">Double Sharing</SelectItem>
            <SelectItem value="Triple">Triple Sharing</SelectItem>
            <SelectItem value="Dorm">Dormitory</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Beds & Baths */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Beds</Label>
          <Input type="number" name="beds" required />
        </div>
        <div className="space-y-2">
          <Label>Baths</Label>
          <Input type="number" name="baths" required />
        </div>
      </div>

      {/* Gender Preference */}
      <div className="space-y-2">
        <Label>Gender Preference</Label>
        <Select name="gender">
          <SelectTrigger>
            <SelectValue placeholder="Select preference" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Boys">Boys</SelectItem>
            <SelectItem value="Girls">Girls</SelectItem>
            <SelectItem value="CoEd">Co-ed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Amenities */}
      <div className="space-y-2">
        <Label>Amenities</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {amenities.map((amenity, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <Checkbox id={`amenity_${idx}`} name="amenities" value={amenity} />
              <label htmlFor={`amenity_${idx}`}>{amenity}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="space-y-4 bg-blue-50 p-4 rounded-xl">
        <Label>Pricing</Label>
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-2 sm:space-y-0">
          <Input
            type="number"
            name="price.monthly"
            placeholder="Monthly Rent (per bed)"
            required
          />
          <Input
            type="number"
            name="price.deposit"
            placeholder="Security Deposit"
          />
        </div>
      </div>

      {/* Seller Info */}
      <div className="space-y-2">
        <Label>Contact Name</Label>
        <Input
          type="text"
          name="seller_info.name"
          placeholder="Owner/Manager Name"
        />
      </div>
      <div className="space-y-2">
        <Label>Email</Label>
        <Input
          type="email"
          name="seller_info.email"
          placeholder="Email address"
          required
        />
      </div>
      <div className="space-y-2">
        <Label>Phone</Label>
        <Input
          type="tel"
          name="seller_info.phone"
          placeholder="Phone number"
        />
      </div>

      {/* Images */}
      <div className="space-y-2">
        <Label>Upload Images (Up to 6)</Label>
        <Input type="file" name="images" accept="image/*" multiple required />
      </div>

      {/* Submit button will come from parent form */}
      <Button type="submit" className="w-full">
        Add Student Property
      </Button>
    </div>
  );
}
