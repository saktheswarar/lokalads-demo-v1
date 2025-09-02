'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppHeader from '../components/AppHeader/appHeader';
import AppFooter from '../components/AppFooter/appFooter';

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const categories = [
  {
    id: 'property',
    name: 'Property',
    subcategories: [
      'Buy', 'Rent', 'Room Rental', 'For Student', 'Swap',
      'Commerical', 'Land', 'Holiday/Short Term', 'Luxury', 'Wanted',
    ],
  },
  {
    id: 'jobs',
    name: 'Jobs',
    subcategories: [
      'Full time', 'Internship', 'Part time', 'Freelance / Contract',
      'Temporary / Seasonal', 'Wanted',
    ],
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    subcategories: [
      'Cars', 'Motorcycle', 'Vans', 'Trucks', 'Toys & Hobbies',
      'Parts & Accessories', 'Wanted',
    ],
  },
  {
    id: 'services',
    name: 'Services',
    subcategories: [
      'Home Services', 'Personal Services', 'Professional Services',
      'Event Services', 'Skilled Trades',
    ],
  },
  {
    id: 'for-sale',
    name: 'For Sale',
    subcategories: [
      'Electronics', 'Furniture', 'Clothing & Accessories',
      'Household Items', 'Toys & Hobbies', 'Moving Out Sale', 'Wanted',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    subcategories: [
      'For Sale', 'Business Opportunities', 'Commercial Property',
      'Business Services', 'Equipment & Machinery', 'Wanted',
    ],
  },
  {
    id: 'community & events',
    name: 'Community & Events',
    subcategories: [
      'Local Events', 'Groups & Clubs', 'Volunteering Opportunities',
      'Lost & Found', 'Announcements', 'Wanted',
    ],
  },
  {
    id: 'offers',
    name: 'Offers',
    subcategories: [
      'Local Deals', 'Special Offers', 'Coupons', 'Clearance Sales', 'Wanted',
    ],
  },
  {
    id: 'pets',
    name: 'Pets',
    subcategories: [
      'Pets for Sale', 'Pet Adoption', 'Pet Services', 'Pet Accessories',
    ],
  },
];

export default function PostPage() {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);

  const category = categories.find((c) => c.id === selectedCategory);

  const handleContinue = () => {
    if (selectedCategory && selectedSubCategory) {
      const categorySlug = encodeURIComponent(selectedCategory.toLowerCase());
      const subCategorySlug = encodeURIComponent(
        selectedSubCategory.toLowerCase().replace(/\s+/g, '-')
      );
      const targetUrl = `/post/${categorySlug}/${subCategorySlug}`;
      router.push(targetUrl);
    }
  };

  return (
    <>
      <AppHeader />
      <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 px-4 py-10">
        <Card className="w-full max-w-xl shadow-lg rounded-2xl border border-slate-200">
          <CardContent className="p-6 space-y-8">
            {/* Category Selection */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">Select Main Category</p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between text-left">
                    {category?.name || 'Choose Category'}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="max-h-64 overflow-y-auto w-full">
                  {categories.map((cat) => (
                    <DropdownMenuCheckboxItem
                      key={cat.id}
                      checked={selectedCategory === cat.id}
                      onCheckedChange={() => {
                        setSelectedCategory(cat.id);
                        setSelectedSubCategory(null);
                      }}
                    >
                      {cat.name}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Sub-category Selection */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">Select Sub-category</p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between text-left"
                    disabled={!selectedCategory}
                  >
                    {selectedSubCategory || (!selectedCategory ? 'Select category first' : 'Choose Sub-category')}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="max-h-64 overflow-y-auto w-full">
                  {category?.subcategories.map((sub) => (
                    <DropdownMenuCheckboxItem
                      key={sub}
                      checked={selectedSubCategory === sub}
                      onCheckedChange={() => setSelectedSubCategory(sub)}
                    >
                      {sub}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Continue Section */}
            {selectedCategory && selectedSubCategory && (
              <div className="pt-4 space-y-4 border-t border-slate-200">
                <div className="text-base font-semibold text-slate-800">
                  Posting in: <span className="text-blue-600">{selectedSubCategory}</span>
                </div>
                <Button className="w-full" onClick={handleContinue}>
                  Continue
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <AppFooter />
    </>
  );
}
