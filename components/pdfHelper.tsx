// lib/pdfHelper.tsx (Make sure this is .tsx)
import { pdf } from "@react-pdf/renderer";
import QuotationPDF from "@/components/QuotationPDF";

export const generatePdfBuffer = async (quotation: any) => {

  const blob = await pdf(<QuotationPDF quotation={quotation} />).toBlob();
  const arrayBuffer = await blob.arrayBuffer();
  
  const bytes = new Uint8Array(arrayBuffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};