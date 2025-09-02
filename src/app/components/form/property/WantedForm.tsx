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
  <h2 className="text-3xl text-center font-semibold mb-6">Post Wanted Property</h2>

  {/* Property Type Wanted */}
  <div className="mb-4">
    <label htmlFor="type" className="block text-gray-700 font-bold mb-2">Looking For</label>
    <select id="type" name="type" className="border rounded w-full py-2 px-3" required>
      <option value="Apartment">Apartment</option>
      <option value="IndependentHouse">Independent House</option>
      <option value="Villa">Villa</option>
      <option value="Room/PG">Room / PG</option>
      <option value="Commercial">Commercial</option>
      <option value="Plot">Plot / Land</option>
      <option value="Other">Other</option>
    </select>
  </div>

  {/* Requirement Title */}
  <div className="mb-4">
    <label className="block text-gray-700 font-bold mb-2">Requirement Title</label>
    <input
      type="text"
      id="title"
      name="title"
      className="border rounded w-full py-2 px-3 mb-2"
      placeholder="e.g. 2BHK Flat near IT Park"
      required
    />
  </div>

  {/* Description */}
  <div className="mb-4">
    <label htmlFor="description" className="block text-gray-700 font-bold mb-2">Additional Requirements</label>
    <textarea
      id="description"
      name="description"
      className="border rounded w-full py-2 px-3"
      rows={4}
      placeholder="Mention preferences like facing, pet friendly, near metro, furnished, etc."
    />
  </div>

  {/* Location Preference */}
  <div className="mb-4 bg-blue-50 p-4">
    <label className="block text-gray-700 font-bold mb-2">Preferred Location</label>
    <input type="text" id="city" name="location.city" className="border rounded w-full py-2 px-3 mb-2" placeholder="City" required />
    <input type="text" id="locality" name="location.locality" className="border rounded w-full py-2 px-3 mb-2" placeholder="Preferred Locality / Area" />
    <input type="text" id="state" name="location.state" className="border rounded w-full py-2 px-3 mb-2" placeholder="State" required />
    <input type="text" id="zipcode" name="location.zipcode" className="border rounded w-full py-2 px-3 mb-2" placeholder="Pincode" />
  </div>

  {/* Budget */}
  <div className="mb-4 flex flex-wrap">
    <div className="w-1/2 pr-2">
      <label htmlFor="min_budget" className="block text-gray-700 font-bold mb-2">Min Budget (₹)</label>
      <input type="number" id="min_budget" name="budget.min" className="border rounded w-full py-2 px-3" required />
    </div>
    <div className="w-1/2 pl-2">
      <label htmlFor="max_budget" className="block text-gray-700 font-bold mb-2">Max Budget (₹)</label>
      <input type="number" id="max_budget" name="budget.max" className="border rounded w-full py-2 px-3" required />
    </div>
  </div>

  {/* Property Size & Rooms */}
  <div className="mb-4 flex flex-wrap">
    <div className="w-1/3 pr-2">
      <label className="block text-gray-700 font-bold mb-2">Min Area (sq.ft.)</label>
      <input type="number" id="min_area" name="area.min" className="border rounded w-full py-2 px-3" />
    </div>
    <div className="w-1/3 px-2">
      <label className="block text-gray-700 font-bold mb-2">Bedrooms</label>
      <input type="number" id="bedrooms" name="bedrooms" className="border rounded w-full py-2 px-3" />
    </div>
    <div className="w-1/3 pl-2">
      <label className="block text-gray-700 font-bold mb-2">Bathrooms</label>
      <input type="number" id="bathrooms" name="bathrooms" className="border rounded w-full py-2 px-3" />
    </div>
  </div>

  {/* Amenities Wanted */}
  <div className="mb-4">
    <label className="block text-gray-700 font-bold mb-2">Preferred Amenities</label>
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

  {/* Contact Info */}
  <div className="mb-4">
    <label htmlFor="buyer_name" className="block text-gray-700 font-bold mb-2">Your Name</label>
    <input type="text" id="buyer_name" name="contact.name" className="border rounded w-full py-2 px-3" placeholder="Your Full Name" required />
  </div>
  <div className="mb-4">
    <label htmlFor="buyer_email" className="block text-gray-700 font-bold mb-2">Email</label>
    <input type="email" id="buyer_email" name="contact.email" className="border rounded w-full py-2 px-3" placeholder="Email address" required />
  </div>
  <div className="mb-4">
    <label htmlFor="buyer_phone" className="block text-gray-700 font-bold mb-2">Phone</label>
    <input type="tel" id="buyer_phone" name="contact.phone" className="border rounded w-full py-2 px-3" placeholder="Phone number" required />
  </div>

  {/* Submit */}
  <div>
    <button
      type="submit"
      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline"
    >
      Post Wanted Property
    </button>
  </div>
</form>


  );
}
