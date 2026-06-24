"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function InvoiceDetail() {
  const { id } = useParams();
  const [invoice, setInvoice] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/invoices/${id}`).then(res => res.json()).then(setInvoice);
  }, [id]);

  const handleSendEmail = async (type: 'INVOICE' | 'REMINDER') => {
    setLoading(true);
    try {
      const res = await fetch(`/api/invoices/${id}/send-email`, {
        method: "POST",
        body: JSON.stringify({ type }), // Yeh batayega ki email kis type ka hai
      });
      if (res.ok) alert(`${type} sent successfully!`);
      else alert("Failed to send.");
    } catch (e) { alert("Error occurred."); }
    finally { setLoading(false); }
  };

  if (!invoice) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Invoice: {invoice.invoiceNo}</h1>
      <p>Customer: {invoice.customer}</p>
      <p>Balance Due: {invoice.balanceDue.toString()}</p>

      <div className="flex gap-4 mt-6">
        <button 
          onClick={() => handleSendEmail('INVOICE')}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Send Invoice
        </button>
        <button 
          onClick={() => handleSendEmail('REMINDER')}
          className="bg-yellow-600 text-white px-4 py-2 rounded"
        >
          Send Reminder
        </button>
      </div>
    </div>
  );
}