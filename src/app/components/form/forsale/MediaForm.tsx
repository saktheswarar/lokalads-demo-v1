"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export default function BooksMusicMediaForm() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    condition: "",
    authorArtist: "",
    genre: "",
    price: "",
    description: "",
    location: "",
    contact: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Books/Music/Media Form Data:", formData);
    // API call to save form data
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Sell Books, Music & Media</h2>

      <div>
        <Label>Title</Label>
        <Input name="title" placeholder="e.g., Harry Potter, Guitar, Music CD" onChange={handleChange} required />
      </div>

      <div>
        <Label>Category</Label>
        <Select onValueChange={(value) => setFormData({ ...formData, category: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="books">Books</SelectItem>
            <SelectItem value="music">Music</SelectItem>
            <SelectItem value="movies">Movies/DVDs</SelectItem>
            <SelectItem value="games">Games</SelectItem>
            <SelectItem value="other">Other Media</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Condition</Label>
        <Select onValueChange={(value) => setFormData({ ...formData, condition: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select Condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="like-new">Like New</SelectItem>
            <SelectItem value="used">Used</SelectItem>
            <SelectItem value="collectible">Collectible</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Author / Artist</Label>
        <Input name="authorArtist" placeholder="e.g., J.K. Rowling, Beatles" onChange={handleChange} />
      </div>

      <div>
        <Label>Genre</Label>
        <Input name="genre" placeholder="e.g., Fiction, Rock, Action" onChange={handleChange} />
      </div>

      <div>
        <Label>Price (₹)</Label>
        <Input type="number" name="price" placeholder="Enter Price" onChange={handleChange} required />
      </div>

      <div>
        <Label>Description</Label>
        <Textarea name="description" placeholder="Add details like edition, year, media type..." onChange={handleChange} />
      </div>

      <div>
        <Label>Location</Label>
        <Input name="location" placeholder="City / Area" onChange={handleChange} required />
      </div>

      <div>
        <Label>Contact Information</Label>
        <Input name="contact" placeholder="Phone / Email" onChange={handleChange} required />
      </div>

      <Button type="submit" className="w-full">Post Ad</Button>
    </form>
  );
}
