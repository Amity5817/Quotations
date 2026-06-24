"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditClientPage() {
  const router = useRouter();
  const params = useParams();
  const clientId = params.id;

  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Existing Data fetch karna form loading par
  useEffect(() => {
    if (!clientId) return;

    fetch(`/api/clients/${clientId}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
          setFormData({
            name: data.name || "",
            companyName: data.companyName || "",
            email: data.email || "",
            phone: data.phone || "",
            address: data.address || "",
          });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [clientId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(`/api/clients/${clientId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Client updated successfully!");
        router.push("/clients");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="p-6 text-xs text-gray-500">Loading client profile...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-5 text-gray-800">Edit Client</h1>

      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-gray-500 font-semibold mb-1">Client Name</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-gray-200 p-2.5 rounded-lg focus:outline-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-500 font-semibold mb-1">Company Name</label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full border border-gray-200 p-2.5 rounded-lg focus:outline-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-500 font-semibold mb-1">Email ID</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border border-gray-200 p-2.5 rounded-lg focus:outline-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-500 font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full border border-gray-200 p-2.5 rounded-lg focus:outline-blue-500"
              />
            </div>
          </div>

          <div className="mt-4 text-xs">
            <label className="block text-gray-500 font-semibold mb-1">Address</label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="border border-gray-200 p-2.5 rounded-lg w-full focus:outline-blue-500 resize-none"
              rows={3}
            />
          </div>

          <div className="flex space-x-2 mt-5 text-xs">
            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold"
            >
              {submitting ? "Updating..." : "Update Details"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/clients")}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2.5 rounded-lg font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}