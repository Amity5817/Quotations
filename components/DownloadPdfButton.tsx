"use client";
import { pdf } from "@react-pdf/renderer";
import QuotationPDF from "@/components/QuotationPDF";
import { Buffer } from "buffer";
import { generateBase64Pdf } from "@/utils/pdfGenerator";


// Hum function ko yahan se export karenge
export const generatePdfBuffer = async (quotation: any) => {
  const blob = await pdf(<QuotationPDF quotation={quotation} />).toBlob();
  const arrayBuffer = await blob.arrayBuffer();
  return Buffer.from(arrayBuffer).toString("base64");
};

export default function DownloadPdfButton({ quotation }: any) {
  const handleDownload = async () => {
   const base64 = await generateBase64Pdf(QuotationPDF, quotation);
    const link = document.createElement("a");
    link.href = `data:application/pdf;base64,${base64}`;
    link.download = `quotation-${quotation.quoteNo}.pdf`;
    link.click();
  };

  return (
    <button onClick={handleDownload} className="bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1.5 rounded text-sm">
      Download PDF
    </button>
  );
}