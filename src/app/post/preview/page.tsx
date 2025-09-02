"use client";

import { useState } from "react";
import { usePostFormStore } from "../store/postFormStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import AppHeader from "@/app/components/AppHeader/appHeader";
import AppFooter from "@/app/components/AppFooter/appFooter";
import { addPost } from "@/app/actions/addPost";

export default function PreviewPage() {
  const router = useRouter();
  const {
    category,
    subcategory,
    name,
    description,
    sellerInfo,
    images,
    location,
    propertyType,
    builtup_area,
    carpet_area,
    suitability,
    facilities,
    salePrice,
    rentPrice,
    leaseTerm,
    reset,
  } = usePostFormStore();

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append("category", category);
    formData.append("subcategory", subcategory);
    formData.append("name", name);
    formData.append("description", description);
    formData.append("seller_info.name", sellerInfo.name);
    formData.append("seller_info.email", sellerInfo.email);
    formData.append("seller_info.phone", sellerInfo.phone);
    formData.append("locationData", JSON.stringify(location));
    formData.append("propertyType", propertyType);
    formData.append("builtup_area", builtup_area);
    formData.append("carpet_area", carpet_area);
    formData.append("suitability", suitability);
    formData.append("facilities", JSON.stringify(facilities));
    formData.append("salePrice", salePrice);
    formData.append("rentPrice", rentPrice);
    formData.append("leaseTerm", leaseTerm);
    images.forEach((file) => formData.append("images", file));

    try {
      await addPost(formData);
      reset();
      router.push("/success"); // ✅ redirect after success
    } catch (err) {
      console.error("❌ Failed to submit post:", err);
      alert("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AppHeader />
      <div className="max-w-xl mx-auto p-4 space-y-4">
        <h2 className="text-xl font-bold">Preview</h2>

        {/* Core Info */}
        <p>
          <b>Category:</b> {category} → {subcategory}
        </p>
        <p>
          <b>Title:</b> {name}
        </p>
        <p>
          <b>Description:</b> {description}
        </p>

        {/* Commercial Fields */}
        <p>
          <b>Property Type:</b> {propertyType}
        </p>
        <p>
          <b>Built-up Area:</b> {builtup_area} sq ft
        </p>
        <p>
          <b>Carpet Area:</b> {carpet_area} sq ft
        </p>
        <p>
          <b>Suitable For:</b> {suitability}
        </p>
        <p>
          <b>Facilities:</b> {facilities?.join(", ") || "None"}
        </p>
        <p>
          <b>Sale Price:</b> {salePrice}
        </p>
        <p>
          <b>Rent Price:</b> {rentPrice}
        </p>
        <p>
          <b>Lease Term:</b> {leaseTerm} years
        </p>

        {/* Seller */}
        <p>
          <b>Seller:</b> {sellerInfo.name} ({sellerInfo.email},{" "}
          {sellerInfo.phone})
        </p>

        {/* Location */}
        <p>
          <b>Location:</b> {location?.address}
        </p>

        {/* Images */}
        <div className="flex gap-2 flex-wrap">
          {images.map((img, i) => (
            <img
              key={i}
              src={URL.createObjectURL(img)}
              className="w-24 h-24 object-cover rounded"
              alt={`preview-${i}`}
            />
          ))}
        </div>

        <Button onClick={handleSubmit} disabled={loading} className="w-full">
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </div>
      <AppFooter />
    </>
  );
}
