"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddClientPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  // 1. Naye structural fields state mein map kiye
  const [formData, setFormData] = useState({
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    customerGstin: "",
    customerPan: "",
    customerState: "Haryana", // Default state select block support
    address: "",
  });

  // 2. Generic Change Handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Form submission function
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return alert("Client Name zaroori hai!");

    setLoading(true);

    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Client successfully add!");
        router.push("/clients"); 
        router.refresh();
      } else {
        alert("Not Save.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-gray-800 tracking-tight">Add Client</h1>

      <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-3">
          
          {/* Main Form Fields Matrix Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            
            <div>
              <label className="block text-gray-500 font-semibold mb-1">Company / Customer Name *</label>
              <input
                required
                name="name"
                placeholder="e.g. M-WORTH FACILITY SERVICES"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-2.5 rounded focus:outline-blue-500 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-gray-500 font-semibold mb-1">Contact Person Name</label>
              <input
                name="contactPerson"
                placeholder="e.g. Mr. Abdullah"
                value={formData.contactPerson}
                onChange={handleChange}
                className="w-full border p-2.5 rounded focus:outline-blue-500 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-gray-500 font-semibold mb-1">Email ID</label>
              <input
                type="email"
                name="email"
                placeholder="client@company.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-2.5 rounded focus:outline-blue-500 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-gray-500 font-semibold mb-1">Phone Number</label>
              <input
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border p-2.5 rounded focus:outline-blue-500 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-gray-500 font-semibold mb-1">GSTIN Number</label>
              <input
                name="customerGstin"
                placeholder="06AAX..."
                value={formData.customerGstin}
                onChange={handleChange}
                className="w-full border p-2.5 rounded focus:outline-blue-500 bg-gray-50/50 uppercase"
              />
            </div>

            <div>
              <label className="block text-gray-500 font-semibold mb-1">PAN Number</label>
              <input
                name="customerPan"
                placeholder="PAN Number"
                value={formData.customerPan}
                onChange={handleChange}
                className="w-full border p-2.5 rounded focus:outline-blue-500 bg-gray-50/50 uppercase"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-500 font-semibold mb-1">State Location</label>
              <input
                name="customerState"
                placeholder="Haryana"
                value={formData.customerState}
                onChange={handleChange}
                className="w-full border p-2.5 rounded focus:outline-blue-500 bg-gray-50/50"
              />
            </div>

          </div>

          <div className="text-xs">
            <label className="block text-gray-500 font-semibold mb-1">Billing Address Details</label>
            <textarea
              name="address"
              placeholder="Full Billing Address"
              value={formData.address}
              onChange={handleChange}
              className="border p-2.5 rounded w-full focus:outline-blue-500 bg-gray-50/50 resize-none"
              rows={3}
            />
          </div>

          <div className="flex space-x-2 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded text-xs transition-all shadow-sm"
            >
              {loading ? "Saving Client..." : "Save Client Profile"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/clients")}
              className="bg-gray-200 text-gray-700 font-semibold px-4 py-2.5 rounded text-xs"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}