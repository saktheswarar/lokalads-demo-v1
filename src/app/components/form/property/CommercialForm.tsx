"use client";

import React from "react";
import { usePostFormStore } from "@/app/post/store/postFormStore";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

// ✅ mapping for this form’s fields
const formMapping = {
  title: "title",
  description: "description",
  price: "price",
  propertyType: "propertyType",
  amenities: "amenities",
};

export default function CommercialForm() {
  // ✅ selective subscription (avoids re-rendering everything)
  const formData = usePostFormStore((state) => state.formData);
  const updateFormData = usePostFormStore((state) => state.updateFormData);

  return (
    <div className="space-y-4">
      {/* Title */}
      <div>
        <Label>Title</Label>
        <Input
          value={formData[formMapping.title] || ""}
          onChange={(e) => updateFormData(formMapping.title, e.target.value)}
          placeholder="Enter property title"
        />
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>
        <Textarea
          value={formData[formMapping.description] || ""}
          onChange={(e) =>
            updateFormData(formMapping.description, e.target.value)
          }
          placeholder="Enter property description"
        />
      </div>

      {/* Price */}
      <div>
        <Label>Price</Label>
        <Input
          type="number"
          value={formData[formMapping.price] || ""}
          onChange={(e) => updateFormData(formMapping.price, e.target.value)}
          placeholder="Enter property price"
        />
      </div>

      {/* Property Type */}
      <div>
        <Label>Property Type</Label>
        <Select
          value={formData[formMapping.propertyType] || ""}
          onValueChange={(value) =>
            updateFormData(formMapping.propertyType, value)
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select property type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="office">Office</SelectItem>
            <SelectItem value="shop">Shop</SelectItem>
            <SelectItem value="warehouse">Warehouse</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Amenities */}
      <div>
        <Label>Amenities</Label>
        <div className="flex flex-col gap-2">
          {["Parking", "Lift", "Power Backup"].map((amenity) => (
            <label
              key={amenity}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <Checkbox
                checked={
                  (formData[formMapping.amenities] || []).includes(amenity)
                }
                onCheckedChange={(checked) => {
                  const current = formData[formMapping.amenities] || [];
                  if (checked) {
                    updateFormData(formMapping.amenities, [
                      ...current,
                      amenity,
                    ]);
                  } else {
                    updateFormData(
                      formMapping.amenities,
                      current.filter((a: string) => a !== amenity)
                    );
                  }
                }}
              />
              <span>{amenity}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
