'use client';

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { usePostFormStore } from "@/app/post/store/postFormStore";

export default function PropertyForm() {
  const { setField } = usePostFormStore();

  const amenities = [
    "WiFi",
    "Attached Bathroom",
    "Air Conditioning",
    "Kitchen Access",
    "Washing Machine",
    "TV/Smart TV",
    "Balcony",
    "Parking",
    "Housekeeping",
    "Meals Included",
  ];

  const rules = ["Smoking Allowed", "Pets Allowed", "Guests Allowed"];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl text-center font-semibold mb-6">Add Room for Rent</h2>

      {/* Room Type */}
      <div className="space-y-2">
        <Label htmlFor="type">Room Type</Label>
        <Select onValueChange={(val) => setField("type", val)}>
          <SelectTrigger>
            <SelectValue placeholder="Select room type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="SingleRoom">Single Room</SelectItem>
            <SelectItem value="SharedRoom">Shared Room</SelectItem>
            <SelectItem value="PG">PG</SelectItem>
            <SelectItem value="Hostel">Hostel</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Listing Title */}
      <div className="space-y-2">
        <Label htmlFor="name">Listing Title</Label>
        <Input
          id="name"
          placeholder="eg. Furnished Single Room near University"
          onChange={(e) => setField("name", e.target.value)}
          required
        />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          rows={4}
          placeholder="Describe the room, facilities, and nearby amenities"
          onChange={(e) => setField("description", e.target.value)}
        />
      </div>

      {/* Rent & Deposit */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="rent">Monthly Rent (₹)</Label>
          <Input
            id="rent"
            type="number"
            onChange={(e) => setField("rent", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="deposit">Deposit / Advance (₹)</Label>
          <Input
            id="deposit"
            type="number"
            onChange={(e) => setField("deposit", e.target.value)}
          />
        </div>
      </div>

      {/* Available From */}
      <div className="space-y-2">
        <Label htmlFor="available_from">Available From</Label>
        <Input
          id="available_from"
          type="date"
          onChange={(e) => setField("available_from", e.target.value)}
          required
        />
      </div>

      {/* Tenant Preferences */}
      <div className="space-y-2">
        <Label>Tenant Preferences</Label>
        <Select onValueChange={(val) => setField("preferred_tenants", val)}>
          <SelectTrigger>
            <SelectValue placeholder="Select preference" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Any">Any</SelectItem>
            <SelectItem value="Students">Students</SelectItem>
            <SelectItem value="Working Professionals">Working Professionals</SelectItem>
            <SelectItem value="Family">Family</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Gender Preference */}
      <div className="space-y-2">
        <Label>Gender Preference</Label>
        <Select onValueChange={(val) => setField("gender_pref", val)}>
          <SelectTrigger>
            <SelectValue placeholder="Select gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Any">Any</SelectItem>
            <SelectItem value="Male">Male</SelectItem>
            <SelectItem value="Female">Female</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Amenities */}
      <div className="space-y-2">
        <Label>Amenities</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {amenities.map((amenity, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <Checkbox
                id={`amenity_${idx}`}
                onCheckedChange={(checked) =>
                  setField("amenities", { amenity, checked })
                }
              />
              <label htmlFor={`amenity_${idx}`}>{amenity}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Rules */}
      <div className="space-y-2">
        <Label>Rules</Label>
        <div className="grid grid-cols-2 gap-2">
          {rules.map((rule, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <Checkbox
                id={`rule_${idx}`}
                onCheckedChange={(checked) =>
                  setField("rules", { rule, checked })
                }
              />
              <label htmlFor={`rule_${idx}`}>{rule}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Landlord Info */}
      <div className="space-y-2">
        <Label htmlFor="landlord_name">Landlord Name</Label>
        <Input
          id="landlord_name"
          placeholder="Owner Name"
          onChange={(e) =>
            setField("landlord_info", { name: e.target.value })
          }
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="landlord_email">Email</Label>
        <Input
          id="landlord_email"
          type="email"
          placeholder="Email address"
          onChange={(e) =>
            setField("landlord_info", { email: e.target.value })
          }
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="landlord_phone">Phone</Label>
        <Input
          id="landlord_phone"
          type="tel"
          placeholder="Phone number"
          onChange={(e) =>
            setField("landlord_info", { phone: e.target.value })
          }
          required
        />
      </div>
    </div>
  );
}
