"use client"

import { prisma } from "@/lib/prisma";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import DownloadPdfButton from "@/components/DownloadPdfButton";
import { generatePdfBuffer } from "@/lib/pdfHelper";
import QuotationPDF from "@/components/QuotationPDF";
import { generateBase64Pdf } from "@/utils/pdfGenerator";

export default function QuotationDetails() {
  const { id } = useParams();
  const [quotation, setQuotation] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/quotations/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setQuotation(data);
        setEmail(data.email || "");
      });
  }, [id]);

  const handleSendEmail = async () => {
    setSending(true);
    try {
      const pdfBase64 = await generateBase64Pdf(QuotationPDF, quotation);

      console.log("Sending Request to API..."); // Debug

      const res = await fetch("/api/send-email", {
        method: "POST",
        body: JSON.stringify({ email, quotation, pdfBase64 }),
      });

      const result = await res.json();

      if (!res.ok) {
        console.error("API Error Details:", result); // Yahan error milega
        throw new Error(result.error || "Failed to send");
      }

      alert("Email sent successfully!");
    } catch (e: any) {
      console.error("Full Error:", e);
      alert("Error: " + e.message);
    } finally {
      setSending(false);
    }
  };

  const handleConvertToInvoice = async () => {
  const confirmed = confirm("Are you sure you want to convert this Quotation to an Invoice?");
  if (!confirmed) return;

  try {
    const res = await fetch(`/api/quotations/${id}/convert-to-invoice`, { method: "POST" });
    if (res.ok) {
      alert("Converted to Invoice successfully!");
      // Optional: window.location.href = '/invoices';
    } else {
      alert("Failed to convert.");
    }
  } catch (err) {
    alert("Error occurred.");
  }
};

  if (!quotation) return <div className="text-center py-20">Loading...</div>;

  const totalQty = quotation.items?.reduce((acc: number, item: any) => acc + (item.quantity || 0), 0) || 0;
  const totalItemTax = quotation.items?.reduce((acc: number, item: any) => acc + (item.taxAmount || 0), 0) || 0;
  return (
    <div className="space-y-4 p-4 max-w-4xl mx-auto bg-gray-100 min-h-screen">

      {/* Action Bar */}
      <div className="flex justify-between items-center no-print">
        <h1 className="text-2xl font-bold text-gray-800">Quotation Preview</h1>
        <div className="flex space-x-2">
          <Link href="/quotations" className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1.5 rounded text-sm">
            Back
          </Link>
          <button onClick={() => setShowModal(true)} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded text-sm">Send Mail</button>
          <button
            onClick={handleConvertToInvoice}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm"
          >
            Convert to Invoice
          </button>
          <DownloadPdfButton quotation={quotation} />
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-sm shadow-xl">
            <h3 className="font-bold mb-4">Send Quotation</h3>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border p-2 mb-4 rounded" placeholder="Customer Email" />
            <div className="flex gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
              <button onClick={handleSendEmail} disabled={sending} className="bg-blue-600 text-white px-4 py-2 rounded flex-1">{sending ? "Sending..." : "Send Now"}</button>
            </div>
          </div>
        </div>
      )}


      {/* Invoice Sheet */}
      <div className="bg-white p-6 border border-gray-300 text-[12px] text-gray-900 leading-tight shadow-sm max-w-3xl mx-auto">

        {/* Top Header */}
        <div className="flex justify-between items-start border-b pb-2">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold uppercase border border-gray-400 px-1.5 py-0.5 bg-white">TAX INVOICE</span>
            <span className="text-[10px] text-gray-400 border border-gray-200 px-1.5 py-0.5 uppercase">ORIGINAL FOR RECIPIENT</span>
          </div>
        </div>

        {/* Seller / My Company Profile (Keep this static or fetch from company settings) */}
        <div className="mt-3">
          <h2 className="text-xl font-bold text-[#1d70b8] tracking-tight">SHREE SHYAM ENTERPRISES</h2>
          <p className="text-gray-700 font-medium"> Gali No. 3  Khata No. 326/322 Black-D  Shyam Kunj Maruti kunj Bhondsi Gurugram Haryana 122102</p>
          <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-0.5 text-gray-600">
            <p><span className="font-semibold text-gray-800">Mobile:</span> 9650703367</p>
            <p><span className="font-semibold text-gray-800">GSTIN:</span> 06AVQPK9953R1ZB</p>
            <p><span className="font-semibold text-gray-800">PAN Number:</span> HCYPS0015L</p>
          </div>
          <p className="text-gray-600"><span className="font-semibold text-gray-800">Email:</span> hstechnicals9@gmail.com</p>
        </div>

        {/* Invoice Meta Bar (Dynamic) */}
        <div className="grid grid-cols-3 bg-[#eaf2f8] border-y-2 border-[#1d70b8] my-3 p-1.5 font-bold text-gray-700">
          <div>Invoice No.: <span className="font-normal text-gray-900">{quotation.quoteNo}</span></div>
          <div className="text-center">Invoice Date: <span className="font-normal text-gray-900">{quotation.invoiceDate || "05/02/2025"}</span></div>
          <div className="text-right">Due Date: <span className="font-normal text-gray-900">{quotation.dueDate || "07/03/2025"}</span></div>
        </div>

        {/* Dynamic Billing & Shipping Section */}
        <div className="grid grid-cols-3 gap-4 pb-3 border-b border-gray-200">
          <div>
            <h3 className="font-bold text-gray-500 text-[11px] mb-1">BILL TO</h3>
            <p className="font-bold text-black uppercase">{quotation.customer}</p>
            <p className="text-gray-600 mt-0.5">{quotation.billingAddress}</p>
            {quotation.contactPerson && <p className="text-gray-700 font-medium mt-1">{quotation.contactPerson} Phone {quotation.phone}</p>}
            {quotation.customerGstin && <p className="mt-1"><span className="font-semibold">GSTIN:</span> {quotation.customerGstin}</p>}
            {quotation.customerPan && <p><span className="font-semibold">PAN Number:</span> {quotation.customerPan}</p>}
            {quotation.customerState && <p><span className="font-semibold">State:</span> {quotation.customerState}</p>}
          </div>

          <div>
            <h3 className="font-bold text-gray-500 text-[11px] mb-1">SHIP TO</h3>
            <p className="font-bold text-black uppercase">{quotation.customer}</p>
            <p className="text-gray-600 mt-0.5">{quotation.shippingAddress || quotation.billingAddress}</p>
          </div>

          <div className="text-right font-semibold text-gray-700">
            <p>P.O. No. <span className="font-normal text-gray-900 ml-4">{quotation.poNo || "N/A"}</span></p>
          </div>
        </div>

        {/* Dynamic Table */}
        <div className="mt-3">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-y-2 border-gray-400 text-gray-500 font-bold text-[11px]">
                <th className="py-1 w-1/2">ITEMS</th>
                <th className="py-1 text-center">QTY.</th>
                <th className="py-1 text-right">RATE</th>
                <th className="py-1 text-right">TAX</th>
                <th className="py-1 text-right">AMOUNT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {quotation.items?.map((item: any, index: number) => (
                <tr key={index} className="align-top font-medium text-gray-900">
                  <td className="py-2">
                    <div className="font-bold">{item.itemName || "Service"}</div>
                    {item.description && <div className="text-[11px] text-gray-500 font-normal mt-0.5">{item.description}</div>}
                  </td>
                  <td className="py-2 text-center">{item.quantity} {item.unit || "NOS"}</td>
                  <td className="py-2 text-right">{Number(item.rate).toFixed(2)}</td>
                  <td className="py-2 text-right">
                    <div>{Number(item.taxAmount || 0).toFixed(2)}</div>
                    <div className="text-[10px] text-gray-400 font-normal">({item.taxRate || 18}%)</div>
                  </td>
                  <td className="py-2 text-right font-bold">₹ {Number(item.amount).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-y-2 border-gray-400 font-bold text-gray-900 bg-gray-50">
                <td className="py-1.5 uppercase">SUBTOTAL</td>
                <td className="py-1.5 text-center">{totalQty}</td>
                <td className="py-1.5"></td>
                <td className="py-1.5 text-right">₹ {totalItemTax.toFixed(2)}</td>
                <td className="py-1.5 text-right">₹ {Number(quotation.subtotal).toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-2 gap-6 mt-4 pt-2">
          {/* Static Terms & Bank Data */}
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-gray-900 border-b pb-0.5 mb-1 text-[11px]">BANK DETAILS</h4>
              <div className="grid grid-cols-[70px_1fr] gap-x-2 text-gray-600">
                <span className="font-semibold text-gray-800">Name:</span> <span>HS TECHNICALS</span>
                <span className="font-semibold text-gray-800">IFSC Code:</span> <span>KKBK0004278</span>
                <span className="font-semibold text-gray-800">Account No:</span> <span>0948637788</span>
                <span className="font-semibold text-gray-800">Bank:</span> <span>Kotak Mahindra Bank</span>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 border-b pb-0.5 mb-1 text-[11px]">TERMS AND CONDITIONS</h4>
              <ol className="list-decimal pl-3 space-y-0.5 text-gray-500 text-[10px]">
                <li>All disputes are subject to Gurugram jurisdiction only.</li>
                <li>Please note HS Technicals registered under MSME.</li>
                <li>This Document is digitally signed hence no physical signature required.</li>
              </ol>
            </div>
          </div>

          {/* Dynamic Summary Block */}
          <div className="flex flex-col justify-between items-end text-right">
            <div className="w-full max-w-xs space-y-1 border-b pb-1">
              <div className="flex justify-between text-gray-600">
                <span>TAXABLE AMOUNT</span>
                <span className="font-medium text-gray-900">₹ {Number(quotation.subtotal).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>CGST</span>
                <span className="font-medium text-gray-900">₹ {Number(quotation.cgst || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>SGST</span>
                <span className="font-medium text-gray-900">₹ {Number(quotation.sgst || 0).toFixed(2)}</span>
              </div>
              {quotation.roundOff !== 0 && (
                <div className="flex justify-between text-gray-500">
                  <span>Round Off</span>
                  <span className="font-medium text-gray-900">{quotation.roundOff < 0 ? '-' : '+'} ₹ {Math.abs(quotation.roundOff).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-400 pt-1 font-bold text-sm text-gray-900">
                <span>TOTAL AMOUNT</span>
                <span>₹ {quotation.totalAmount}</span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-500 pt-0.5">
                <span>Received Amount</span>
                <span>₹ {quotation.receivedAmount || 0}</span>
              </div>
            </div>

            {/* In Words & Dynamic Signature */}
            <div className="space-y-3 w-full flex flex-col items-end">
              {quotation.totalAmountInWords && (
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Total Amount (in words)</p>
                  <p className="font-bold text-gray-800 text-[11px]">{quotation.totalAmountInWords}</p>
                </div>
              )}

              <div className="border border-red-200 bg-red-50/40 p-2 rounded text-left w-48 relative">
                <p className="text-md font-serif text-gray-800 font-bold">{quotation.digitallySignedBy || "Authorized Signatory"}</p>
                <div className="text-[9px] text-gray-500 mt-0.5">
                  <p className="text-red-600 font-semibold">Digitally signed by {quotation.digitallySignedBy || "Seller"}</p>
                  <p>Date: {quotation.signingDate || "2025.02.05"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}