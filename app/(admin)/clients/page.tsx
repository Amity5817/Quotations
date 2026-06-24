"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// 1. FIXED: Interface ab naye database fields ke sath sync mein hai
interface Client {
  id: string;
  name: string;
  companyName?: string;
  phone?: string;
  email?: string;
  customerGstin?: string;
  customerState?: string;
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchClients = async () => {
    try {
      const res = await fetch("/api/clients");
      const data = await res.json();
      if (Array.isArray(data)) {
        setClients(data);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error loading clients:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this client?")) return;
    try {
      const res = await fetch(`/api/clients/${id}`, { method: "DELETE" });
      if (res.ok) {
        setClients(clients.filter((client) => client.id !== id));
      }
    } catch (err) {
      console.error("Delete crash:", err);
    }
  };

  const filteredClients = clients.filter((client) => {
    const term = search.toLowerCase();
    return (
      client.name.toLowerCase().includes(term) ||
      (client.customerGstin && client.customerGstin.toLowerCase().includes(term))
    );
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Clients</h1>
          <p className="text-xs text-gray-500">Total: {clients.length} Registered</p>
        </div>
        <Link href="/clients/add" className="bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-blue-700">
          + Add Client
        </Link>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <input
          type="text"
          placeholder="Search by Name or GSTIN..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-2 mb-4 rounded-lg text-xs bg-gray-50"
        />

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-gray-50 text-gray-400 uppercase">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">GSTIN</th>
                <th className="p-3">State</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={4} className="p-8 text-center text-gray-400">Loading...</td></tr>
              ) : filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50">
                  <td className="p-3 font-semibold text-gray-900">{client.name}</td>
                  <td className="p-3 text-gray-600">{client.customerGstin || "---"}</td>
                  <td className="p-3 text-gray-600">{client.customerState || "Haryana"}</td>
                  <td className="p-3 text-right space-x-2">
                    <Link href={`/clients/edit/${client.id}`} className="text-blue-600 hover:underline">Edit</Link>
                    <button onClick={() => handleDelete(client.id)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}