"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

export default function StartupSupportForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/post/business/startup-support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/success");
      } else {
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error(error);
      alert("Error submitting form!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 shadow-lg rounded-2xl">
      <CardContent>
        <h2 className="text-2xl font-bold mb-4">Start-up Support Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Startup / Business Name */}
          <div>
            <Label>Startup / Business Name</Label>
            <Input name="startupName" placeholder="Enter startup name" required />
          </div>

          {/* Founder Name */}
          <div>
            <Label>Founder Name</Label>
            <Input name="founderName" placeholder="Enter founder's name" required />
          </div>

          {/* Email */}
          <div>
            <Label>Email</Label>
            <Input type="email" name="email" placeholder="Enter email" required />
          </div>

          {/* Phone */}
          <div>
            <Label>Phone</Label>
            <Input type="tel" name="phone" placeholder="+91 9876543210" required />
          </div>

          {/* Type of Support Needed */}
          <div>
            <Label>Type of Support Needed</Label>
            <Select name="supportType">
              <SelectTrigger>
                <SelectValue placeholder="Select support type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="funding">Funding / Investment</SelectItem>
                <SelectItem value="mentorship">Mentorship</SelectItem>
                <SelectItem value="incubation">Incubation / Accelerator Program</SelectItem>
                <SelectItem value="advisory">Business Advisory</SelectItem>
                <SelectItem value="networking">Networking & Partnerships</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Business Stage */}
          <div>
            <Label>Business Stage</Label>
            <Select name="businessStage">
              <SelectTrigger>
                <SelectValue placeholder="Select stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="idea">Idea Stage</SelectItem>
                <SelectItem value="early">Early Stage</SelectItem>
                <SelectItem value="growth">Growth Stage</SelectItem>
                <SelectItem value="scaling">Scaling Stage</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Industry */}
          <div>
            <Label>Industry</Label>
            <Input name="industry" placeholder="e.g. Fintech, Healthtech, Edtech" />
          </div>

          {/* Description */}
          <div>
            <Label>Business Description</Label>
            <Textarea name="description" placeholder="Briefly describe your startup" required />
          </div>

          {/* Additional Notes */}
          <div>
            <Label>Additional Notes</Label>
            <Textarea name="notes" placeholder="Any additional details or requirements" />
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Submitting..." : "Submit Startup Support Request"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
