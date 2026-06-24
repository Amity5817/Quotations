// utils/pdfGenerator.ts
import { pdf } from "@react-pdf/renderer";
import React from "react";

// Hum quotation component ko yahan dynamic import kar sakte hain ya 
// simply helper function ko export kar sakte hain.
export const generateBase64Pdf = async (QuotationPDF: any, quotation: any) => {
 const element = React.createElement(QuotationPDF as any, { quotation });
const blob = await pdf(element as any).toBlob();
  const arrayBuffer = await blob.arrayBuffer();

  // Base64 conversion
  const bytes = new Uint8Array(arrayBuffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};