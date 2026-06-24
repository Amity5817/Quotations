"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
// page.tsx mein:
import DownloadPdfButton, { generatePdfBuffer } from "@/components/DownloadPdfButton";

interface Quotation {
    id: number;
    quoteNo: string;
    customer: string;
    email: string | null;
    phone: string | null;
    totalAmount: number;
    status: string;
}

export default function QuotationsPage() {
    const [quotations, setQuotations] = useState<Quotation[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchQuotations();
    }, []);

    const fetchQuotations = async () => {
        try {
            const res = await fetch("/api/quotations");
            const data = await res.json();
            setQuotations(data);
        } catch (err) {
            console.error("Error fetching quotations:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure? Yeh quotation hamesha ke liye delete ho jayegi!")) return;

        try {
            const res = await fetch(`/api/quotations/${id}`, { method: "DELETE" });
            if (res.ok) {
                setQuotations(quotations.filter((q) => q.id !== id));
            } else {
                alert("Delete karne mein error aaya.");
            }
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Quotations</h1>
                <Link
                    href="/quotations/add"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition"
                >
                    + Add Quotation
                </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b text-left text-gray-500 uppercase text-xs">
                            <th className="py-3 px-2">Quote No</th>
                            <th className="py-3 px-2">Customer</th>
                            <th className="py-3 px-2">Email</th>
                            <th className="py-3 px-2">Amount</th>
                            <th className="py-3 px-2">Status</th>
                            <th className="py-3 px-2 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6} className="text-center py-10">Loading...</td></tr>
                        ) : quotations.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">No Quotations Found</td></tr>
                        ) : (
                            quotations.map((quote) => (
                                <tr key={quote.id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-2 font-medium">{quote.quoteNo}</td>
                                    <td className="py-3 px-2">{quote.customer}</td>
                                    <td className="py-3 px-2 text-gray-600">{quote.email || "---"}</td>
                                    <td className="py-3 px-2 font-semibold">₹ {quote.totalAmount.toLocaleString()}</td>
                                    <td className="py-3 px-2">
                                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                                            {quote.status || "Draft"}
                                        </span>
                                    </td>
                                    <td className="py-3 px-2 flex gap-2 justify-end">
                                        <Link href={`/quotations/${quote.id}`} className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-xs font-semibold hover:bg-blue-200">
                                            View
                                        </Link>
                                        <Link href={`/quotations/edit/${quote.id}`} className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-xs font-semibold hover:bg-yellow-200">
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(quote.id)}
                                            className="bg-red-100 text-red-600 px-3 py-1 rounded text-xs font-semibold hover:bg-red-200"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}