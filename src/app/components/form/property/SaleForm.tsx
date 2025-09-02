'use client';

import React from 'react';

export default function PropertyForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    // You can send `formData` to server or transform it as needed
    console.log(Object.fromEntries(formData));
  };

  return (
<form onSubmit={handleSubmit}>
  <h2 className="text-3xl text-center font-semibold mb-6">Add Property for Sale</h2>

  {/* Property Type */}
  <div className="mb-4">
    <label htmlFor="type" className="block text-gray-700 font-bold mb-2">Property Type</label>
    <select id="type" name="type" className="border rounded w-full py-2 px-3" required>
      <option value="Apartment">Apartment</option>
      <option value="IndependentHouse">Independent House</option>
      <option value="Villa">Villa</option>
      <option value="Plot">Plot / Land</option>
      <option value="Commercial">Commercial</option>
      <option value="Other">Other</option>
    </select>
  </div>

  {/* Listing Title */}
  <div className="mb-4">
    <label className="block text-gray-700 font-bold mb-2">Listing Title</label>
    <input
      type="text"
      id="title"
      name="title"
      className="border rounded w-full py-2 px-3 mb-2"
      placeholder="e.g. 3BHK Apartment in Anna Nagar"
      required
    />
  </div>

  {/* Description */}
  <div className="mb-4">
    <label htmlFor="description" className="block text-gray-700 font-bold mb-2">Description</label>
    <textarea
      id="description"
      name="description"
      className="border rounded w-full py-2 px-3"
      rows={4}
      placeholder="Describe the property, highlights, and nearby amenities"
    />
  </div>

  {/* Location */}
  <div className="mb-4 bg-blue-50 p-4">
    <label className="block text-gray-700 font-bold mb-2">Location</label>
    <input type="text" id="street" name="location.street" className="border rounded w-full py-2 px-3 mb-2" placeholder="Street" />
    <input type="text" id="city" name="location.city" className="border rounded w-full py-2 px-3 mb-2" placeholder="City" required />
    <input type="text" id="state" name="location.state" className="border rounded w-full py-2 px-3 mb-2" placeholder="State" required />
    <input type="text" id="zipcode" name="location.zipcode" className="border rounded w-full py-2 px-3 mb-2" placeholder="Zipcode" />
  </div>

  {/* Pricing */}
  <div className="mb-4">
    <label htmlFor="price" className="block text-gray-700 font-bold mb-2">Expected Price (₹)</label>
    <input type="number" id="price" name="price" className="border rounded w-full py-2 px-3" required />
  </div>
  <div className="mb-4">
    <label htmlFor="negotiable" className="block text-gray-700 font-bold mb-2">Price Negotiable</label>
    <select id="negotiable" name="negotiable" className="border rounded w-full py-2 px-3">
      <option value="Yes">Yes</option>
      <option value="No">No</option>
    </select>
  </div>

  {/* Property Size */}
  <div className="mb-4 flex flex-wrap">
    <div className="w-full sm:w-1/3 pr-2">
      <label className="block text-gray-700 font-bold mb-2">Built-up Area (sq.ft.)</label>
      <input type="number" id="builtup_area" name="builtup_area" className="border rounded w-full py-2 px-3" />
    </div>
    <div className="w-full sm:w-1/3 px-2">
      <label className="block text-gray-700 font-bold mb-2">Carpet Area (sq.ft.)</label>
      <input type="number" id="carpet_area" name="carpet_area" className="border rounded w-full py-2 px-3" />
    </div>
    <div className="w-full sm:w-1/3 pl-2">
      <label className="block text-gray-700 font-bold mb-2">Plot Area (for Land)</label>
      <input type="number" id="plot_area" name="plot_area" className="border rounded w-full py-2 px-3" />
    </div>
  </div>

  {/* Property Details */}
  <div className="mb-4 flex flex-wrap">
    <div className="w-1/2 pr-2">
      <label className="block text-gray-700 font-bold mb-2">Bedrooms</label>
      <input type="number" id="bedrooms" name="bedrooms" className="border rounded w-full py-2 px-3" />
    </div>
    <div className="w-1/2 pl-2">
      <label className="block text-gray-700 font-bold mb-2">Bathrooms</label>
      <input type="number" id="bathrooms" name="bathrooms" className="border rounded w-full py-2 px-3" />
    </div>
  </div>

  {/* Ownership & Age */}
  <div className="mb-4">
    <label className="block text-gray-700 font-bold mb-2">Ownership Type</label>
    <select id="ownership" name="ownership" className="border rounded w-full py-2 px-3">
      <option value="Freehold">Freehold</option>
      <option value="Leasehold">Leasehold</option>
      <option value="Co-operative Society">Co-operative Society</option>
      <option value="Power of Attorney">Power of Attorney</option>
    </select>
  </div>
  <div className="mb-4">
    <label className="block text-gray-700 font-bold mb-2">Age of Property</label>
    <select id="age" name="age" className="border rounded w-full py-2 px-3">
      <option value="New">New</option>
      <option value="Under Construction">Under Construction</option>
      <option value="0-1 years">0-1 years</option>
      <option value="1-5 years">1-5 years</option>
      <option value="5-10 years">5-10 years</option>
      <option value="10+ years">10+ years</option>
    </select>
  </div>

  {/* Amenities */}
  <div className="mb-4">
    <label className="block text-gray-700 font-bold mb-2">Amenities</label>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
      {[
        'Parking',
        'Lift',
        'Power Backup',
        'Security',
        'Water Supply',
        'Balcony',
        'Garden',
        'Gym',
        'Swimming Pool',
        'Club House',
      ].map((amenity, idx) => (
        <div key={idx}>
          <input type="checkbox" id={`amenity_${idx}`} name="amenities" value={amenity} className="mr-2" />
          <label htmlFor={`amenity_${idx}`}>{amenity}</label>
        </div>
      ))}
    </div>
  </div>

  {/* Seller Info */}
  <div className="mb-4">
    <label htmlFor="seller_name" className="block text-gray-700 font-bold mb-2">Seller Name</label>
    <input type="text" id="seller_name" name="seller_info.name" className="border rounded w-full py-2 px-3" placeholder="Owner/Agent Name" required />
  </div>
  <div className="mb-4">
    <label htmlFor="seller_email" className="block text-gray-700 font-bold mb-2">Email</label>
    <input type="email" id="seller_email" name="seller_info.email" className="border rounded w-full py-2 px-3" placeholder="Email address" required />
  </div>
  <div className="mb-4">
    <label htmlFor="seller_phone" className="block text-gray-700 font-bold mb-2">Phone</label>
    <input type="tel" id="seller_phone" name="seller_info.phone" className="border rounded w-full py-2 px-3" placeholder="Phone number" required />
  </div>

  {/* Images */}
  <div className="mb-4">
    <label htmlFor="images" className="block text-gray-700 font-bold mb-2">Upload Property Photos (Up to 10)</label>
    <input type="file" id="images" name="images" className="border rounded w-full py-2 px-3" accept="image/*" multiple required />
  </div>

  {/* Submit */}
  <div>
    <button
      type="submit"
      className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline"
    >
      Add Property for Sale
    </button>
  </div>
</form>


  );
}
