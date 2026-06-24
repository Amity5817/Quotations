"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface ItemRow {
  id?: number;
  itemName: string;
  description: string | null;
  quantity: number;
  unit: string | null;
  rate: number;
  taxRate: number;
  taxAmount: number;
  amount: number;
}

export default function EditQuotationForm({ quotation }: { quotation: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Prefill Form State with Existing Data
  const [formData, setFormData] = useState({
    quoteNo: quotation.quoteNo || "",
    invoiceDate: quotation.invoiceDate || "",
    dueDate: quotation.dueDate || "",
    poNo: quotation.poNo || "",
    customer: quotation.customer || "",
    contactPerson: quotation.contactPerson || "",
    email: quotation.email || "",
    phone: quotation.phone || "",
    billingAddress: quotation.billingAddress || "",
    shippingAddress: quotation.shippingAddress || "",
    customerGstin: quotation.customerGstin || "",
    customerPan: quotation.customerPan || "",
    customerState: quotation.customerState || "Haryana",
  });

  // Prefill Items Array
  const [items, setItems] = useState<ItemRow[]>(
    quotation.items?.map((item: any) => ({
      id: item.id,
      itemName: item.itemName,
      description: item.description,
      quantity: item.quantity,
      unit: item.unit,
      rate: item.rate,
      taxRate: item.taxRate,
      taxAmount: item.taxAmount,
      amount: item.amount,
    })) || []
  );

  const [subtotal, setSubtotal] = useState(quotation.subtotal || 0);
  const [gst, setGst] = useState(quotation.gst || 0);
  const [totalAmount, setTotalAmount] = useState(quotation.totalAmount || 0);

  // Live Auto-Calculation Engine
  useEffect(() => {
    let computedSubtotal = 0;
    let computedGst = 0;

    const updatedItems = items.map((item) => {
      const lineTaxable = item.quantity * item.rate;
      const lineTax = (lineTaxable * item.taxRate) / 100;
      const lineTotal = lineTaxable + lineTax;

      computedSubtotal += lineTaxable;
      computedGst += lineTax;

      return {
        ...item,
        taxAmount: Number(lineTax.toFixed(2)),
        amount: Number(lineTotal.toFixed(2)),
      };
    });

    setSubtotal(Number(computedSubtotal.toFixed(2)));
    setGst(Number(computedGst.toFixed(2)));
    setTotalAmount(Math.round(computedSubtotal + computedGst));
  }, [items]);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleItemChange = (index: number, field: keyof ItemRow, value: any) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setItems(updatedItems);
  };

  const addItemRow = () => {
    setItems([...items, { itemName: "", description: "", quantity: 1, unit: "MTR", rate: 0, taxRate: 18, taxAmount: 0, amount: 0 }]);
  };

  const removeItemRow = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const numberToWords = (num: number): string => {
    return `${num.toLocaleString('en-IN')} Rupees Only`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);

      const payload = {
        ...formData,
        subtotal,
        gst,
        cgst: gst / 2,
        sgst: gst / 2,
        discount: quotation.discount || 0,
        roundOff: totalAmount - (subtotal + gst),
        totalAmount,
        totalAmountInWords: numberToWords(totalAmount),
        items, // Backend isko updates/deletes ke liye process karega
      };

      // Maan lete hain aapka backend route dynamic PUT method accept karta hai `/api/quotations/[id]` par
      const response = await fetch(`/api/quotations/${quotation.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to update quotation");
      }

      alert("Quotation Updated Successfully");
      router.push("/quotations");
      router.refresh();
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      
      {/* Section 1: Core Meta Fields */}
      <div className="bg-white p-3 rounded border border-gray-300 grid grid-cols-2 md:grid-cols-4 gap-3">
        <div>
          <label className="block text-gray-600 font-semibold mb-1">Quotation No *</label>
          <input name="quoteNo" value={formData.quoteNo} onChange={handleFormChange} className="w-full border p-1.5 rounded bg-gray-100 cursor-not-allowed font-medium" disabled />
        </div>
        <div>
          <label className="block text-gray-600 font-semibold mb-1">Invoice Date</label>
          <input type="date" name="invoiceDate" value={formData.invoiceDate} onChange={handleFormChange} className="w-full border p-1.5 rounded focus:outline-[#1d70b8]" />
        </div>
        <div>
          <label className="block text-gray-600 font-semibold mb-1">Due Date</label>
          <input type="date" name="dueDate" value={formData.dueDate} onChange={handleFormChange} className="w-full border p-1.5 rounded focus:outline-[#1d70b8]" />
        </div>
        <div>
          <label className="block text-gray-600 font-semibold mb-1">P.O. Number</label>
          <input name="poNo" value={formData.poNo} onChange={handleFormChange} placeholder="e.g. GE/217/24-25" className="w-full border p-1.5 rounded focus:outline-[#1d70b8]" />
        </div>
      </div>

      {/* Section 2: Customer & Shipping (Compact Layout) */}
      <div className="bg-white p-4 rounded border border-gray-300 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <h3 className="font-bold text-gray-700 border-b pb-1 text-xs uppercase tracking-wide">Billing Details</h3>
          <div className="grid grid-cols-2 gap-2">
            <input name="customer" value={formData.customer} onChange={handleFormChange} placeholder="Customer Name *" className="border p-2 rounded col-span-2" required />
            <input name="contactPerson" value={formData.contactPerson} onChange={handleFormChange} placeholder="Contact Person" className="border p-2 rounded" />
            <input name="phone" value={formData.phone} onChange={handleFormChange} placeholder="Phone" className="border p-2 rounded" />
            <input name="email" value={formData.email} onChange={handleFormChange} placeholder="Email" className="border p-2 rounded" />
            <input name="customerState" value={formData.customerState} onChange={handleFormChange} placeholder="State" className="border p-2 rounded" />
            <input name="customerGstin" value={formData.customerGstin} onChange={handleFormChange} placeholder="GSTIN" className="border p-2 rounded" />
            <input name="customerPan" value={formData.customerPan} onChange={handleFormChange} placeholder="PAN Number" className="border p-2 rounded" />
          </div>
          <textarea name="billingAddress" value={formData.billingAddress} onChange={handleFormChange} placeholder="Billing Address" rows={2} className="w-full border p-2 rounded text-xs" />
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-gray-700 border-b pb-1 text-xs uppercase tracking-wide">Shipping Location</h3>
          <textarea name="shippingAddress" value={formData.shippingAddress} onChange={handleFormChange} placeholder="Shipping Address" rows={5} className="w-full border p-2 rounded text-xs mt-1" />
        </div>
      </div>

      {/* Section 3: Dynamic Item Rows Table */}
      <div className="bg-white p-3 rounded border border-gray-300 overflow-x-auto">
        <h3 className="font-bold text-gray-700 border-b pb-1 mb-2 text-xs uppercase tracking-wide">Line Items</h3>
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-[11px] border-b">
              <th className="p-2 w-1/3">Item Title / Heading</th>
              <th className="p-2 w-1/4">Description Sub-text</th>
              <th className="p-2 text-center w-12">Qty</th>
              <th className="p-2 w-16">Unit</th>
              <th className="p-2 text-right w-24">Rate</th>
              <th className="p-2 text-center w-16">GST %</th>
              <th className="p-2 text-right w-24">Total Amount</th>
              <th className="p-2 text-center w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item, index) => (
              <tr key={index} className="align-middle">
                <td className="p-1">
                  <input value={item.itemName} onChange={(e) => handleItemChange(index, "itemName", e.target.value)} className="w-full border p-1 rounded font-medium" required />
                </td>
                <td className="p-1">
                  <input value={item.description || ""} onChange={(e) => handleItemChange(index, "description", e.target.value)} placeholder="Sub-text details" className="w-full border p-1 rounded text-xs text-gray-500" />
                </td>
                <td className="p-1">
                  <input type="number" value={item.quantity} onChange={(e) => handleItemChange(index, "quantity", Number(e.target.value))} className="w-full border p-1 rounded text-center" min={1} required />
                </td>
                <td className="p-1">
                  <input value={item.unit || ""} onChange={(e) => handleItemChange(index, "unit", e.target.value)} placeholder="MTR" className="w-full border p-1 rounded text-center" />
                </td>
                <td className="p-1">
                  <input type="number" step="0.01" value={item.rate || ""} onChange={(e) => handleItemChange(index, "rate", Number(e.target.value))} className="w-full border p-1 rounded text-right" required />
                </td>
                <td className="p-1">
                  <select value={item.taxRate} onChange={(e) => handleItemChange(index, "taxRate", Number(e.target.value))} className="w-full border p-1 rounded text-center bg-white">
                    <option value={0}>0%</option>
                    <option value={5}>5%</option>
                    <option value={12}>12%</option>
                    <option value={18}>18%</option>
                    <option value={28}>28%</option>
                  </select>
                </td>
                <td className="p-1 text-right font-bold text-gray-800 pr-3">
                  ₹ {item.amount.toFixed(2)}
                </td>
                <td className="p-1 text-center">
                  <button type="button" onClick={() => removeItemRow(index)} className="text-red-500 hover:text-red-700 font-bold px-1 text-base">&times;</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button type="button" onClick={addItemRow} className="mt-2 text-xs font-semibold text-[#1d70b8] hover:underline">+ Add New Item Line</button>
      </div>

      {/* Section 4: Live Tax & Financial Breakdown Summary */}
      <div className="bg-white p-4 rounded border border-gray-300 flex flex-col items-end">
        <div className="w-full max-w-xs space-y-1.5 text-xs">
          <div className="flex justify-between text-gray-600">
            <span>Taxable Subtotal:</span>
            <span className="font-medium text-gray-900">₹ {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>CGST (Split 50%):</span>
            <span className="font-medium text-gray-900">₹ {(gst / 2).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>SGST (Split 50%):</span>
            <span className="font-medium text-gray-900">₹ {(gst / 2).toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t pt-1.5 font-bold text-sm text-gray-900">
            <span>Total Recalculated:</span>
            <span>₹ {totalAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex justify-end space-x-2">
        <button type="button" onClick={() => router.push("/quotations")} className="bg-gray-200 text-gray-700 px-4 py-2 rounded text-xs font-semibold">Cancel</button>
        <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded text-xs font-semibold shadow transition-all">
          {loading ? "Updating..." : "Update Quotation"}
        </button>
      </div>
    </form>
  );
}