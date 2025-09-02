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
  <h2 className='text-3xl text-center font-semibold mb-6'>Add Holiday Property</h2>

  {/* Property Type */}
  <div className='mb-4'>
    <label htmlFor='type' className='block text-gray-700 font-bold mb-2'>Holiday Property Type</label>
    <select id='type' name='type' className='border rounded w-full py-2 px-3' required>
      <option value='Villa'>Villa</option>
      <option value='BeachHouse'>Beach House</option>
      <option value='Cottage'>Cottage</option>
      <option value='Resort'>Resort</option>
      <option value='GuestHouse'>Guest House</option>
      <option value='FarmStay'>Farm Stay</option>
      <option value='Treehouse'>Treehouse</option>
      <option value='Other'>Other</option>
    </select>
  </div>

  {/* Listing Title */}
  <div className='mb-4'>
    <label className='block text-gray-700 font-bold mb-2'>Listing Title</label>
    <input type='text' id='name' name='name'
      className='border rounded w-full py-2 px-3 mb-2'
      placeholder='eg. Beachfront Villa in Goa'
      required
    />
  </div>

  {/* Description */}
  <div className='mb-4'>
    <label htmlFor='description' className='block text-gray-700 font-bold mb-2'>Description</label>
    <textarea id='description' name='description'
      className='border rounded w-full py-2 px-3'
      rows={4}
      placeholder='Describe the holiday property, highlights, and experiences offered'
    />
  </div>

  {/* Location */}
  <div className='mb-4 bg-blue-50 p-4'>
    <label className='block text-gray-700 font-bold mb-2'>Location</label>
    <input type='text' id='street' name='location.street' className='border rounded w-full py-2 px-3 mb-2' placeholder='Street' />
    <input type='text' id='city' name='location.city' className='border rounded w-full py-2 px-3 mb-2' placeholder='City' required />
    <input type='text' id='state' name='location.state' className='border rounded w-full py-2 px-3 mb-2' placeholder='State' required />
    <input type='text' id='zipcode' name='location.zipcode' className='border rounded w-full py-2 px-3 mb-2' placeholder='Zipcode' />
  </div>

  {/* Capacity */}
  <div className='mb-4 flex flex-wrap'>
    <div className='w-full sm:w-1/3 pr-2'>
      <label htmlFor='guests' className='block text-gray-700 font-bold mb-2'>Guests</label>
      <input type='number' id='guests' name='guests' className='border rounded w-full py-2 px-3' required />
    </div>
    <div className='w-full sm:w-1/3 px-2'>
      <label htmlFor='beds' className='block text-gray-700 font-bold mb-2'>Bedrooms</label>
      <input type='number' id='beds' name='beds' className='border rounded w-full py-2 px-3' required />
    </div>
    <div className='w-full sm:w-1/3 pl-2'>
      <label htmlFor='baths' className='block text-gray-700 font-bold mb-2'>Bathrooms</label>
      <input type='number' id='baths' name='baths' className='border rounded w-full py-2 px-3' required />
    </div>
  </div>

  {/* Amenities */}
  <div className='mb-4'>
    <label className='block text-gray-700 font-bold mb-2'>Amenities</label>
    <div className='grid grid-cols-2 md:grid-cols-3 gap-2'>
      {[
        'WiFi',
        'Swimming Pool',
        'Air Conditioning',
        'Free Parking',
        'BBQ Grill',
        'Outdoor Dining Area',
        'Private Beach Access',
        'Kitchen',
        'Washing Machine',
        'TV/Smart TV',
        'Garden/Patio',
        'Fireplace',
        'Pet Friendly',
      ].map((amenity, idx) => (
        <div key={idx}>
          <input type='checkbox' id={`amenity_${idx}`} name='amenities' value={amenity} className='mr-2' />
          <label htmlFor={`amenity_${idx}`}>{amenity}</label>
        </div>
      ))}
    </div>
  </div>

  {/* House Rules */}
  <div className='mb-4'>
    <label className='block text-gray-700 font-bold mb-2'>House Rules</label>
    <div className='grid grid-cols-2 gap-2'>
      {['Smoking Allowed', 'Pets Allowed', 'Parties Allowed', 'Children Friendly'].map((rule, idx) => (
        <div key={idx}>
          <input type='checkbox' id={`rule_${idx}`} name='house_rules' value={rule} className='mr-2' />
          <label htmlFor={`rule_${idx}`}>{rule}</label>
        </div>
      ))}
    </div>
  </div>

  {/* Rates */}
  <div className='mb-4 bg-blue-50 p-4'>
    <label className='block text-gray-700 font-bold mb-2'>Rates</label>
    <div className='flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4'>
      <div className='flex items-center'>
        <label htmlFor='nightly_rate' className='mr-2'>Nightly</label>
        <input type='number' id='nightly_rate' name='rates.nightly' className='border rounded w-full py-2 px-3' required />
      </div>
      <div className='flex items-center'>
        <label htmlFor='weekly_rate' className='mr-2'>Weekly</label>
        <input type='number' id='weekly_rate' name='rates.weekly' className='border rounded w-full py-2 px-3' />
      </div>
      <div className='flex items-center'>
        <label htmlFor='monthly_rate' className='mr-2'>Monthly</label>
        <input type='number' id='monthly_rate' name='rates.monthly' className='border rounded w-full py-2 px-3' />
      </div>
    </div>
  </div>

  {/* Seller Info */}
  <div className='mb-4'>
    <label htmlFor='seller_name' className='block text-gray-700 font-bold mb-2'>Host Name</label>
    <input type='text' id='seller_name' name='seller_info.name' className='border rounded w-full py-2 px-3' placeholder='Host/Owner Name' />
  </div>
  <div className='mb-4'>
    <label htmlFor='seller_email' className='block text-gray-700 font-bold mb-2'>Email</label>
    <input type='email' id='seller_email' name='seller_info.email' className='border rounded w-full py-2 px-3' placeholder='Email address' required />
  </div>
  <div className='mb-4'>
    <label htmlFor='seller_phone' className='block text-gray-700 font-bold mb-2'>Phone</label>
    <input type='tel' id='seller_phone' name='seller_info.phone' className='border rounded w-full py-2 px-3' placeholder='Phone number' />
  </div>

  {/* Images */}
  <div className='mb-4'>
    <label htmlFor='images' className='block text-gray-700 font-bold mb-2'>Upload Images (Up to 8)</label>
    <input type='file' id='images' name='images' className='border rounded w-full py-2 px-3' accept='image/*' multiple required />
  </div>

  {/* Submit */}
  <div>
    <button type='submit'
      className='bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline'>
      Add Holiday Property
    </button>
  </div>
</form>
  );
}
