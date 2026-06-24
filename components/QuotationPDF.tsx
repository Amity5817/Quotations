import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontFamily: "Helvetica",
    fontSize: 9,
    lineHeight: 1.3,
    color: "#111827", // text-gray-900
    backgroundColor: "#ffffff",
  },
  // Top Action Style Ribbon Header
  topRibbon: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    paddingBottom: 6,
    marginBottom: 10,
  },
  badgeTax: {
    fontSize: 7.5,
    fontWeight: "bold",
    borderWidth: 1,
    borderColor: "#9ca3af", // border-gray-400
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    marginRight: 6,
  },
  badgeOriginal: {
    fontSize: 7.5,
    color: "#9ca3af",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 5,
    paddingVertical: 1.5,
  },
  // Company Profile Section (Fixed Overlapping)
  companyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1d70b8",
    letterSpacing: -0.3,
    lineHeight: 1.1, // Fixed title container height
  },
  companySubText: {
    color: "#374151",
    fontWeight: "medium",
    marginTop: 4, // Title se safe gap maintain karne ke liye
  },
  companyMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 2,
    color: "#4b5563",
  },
  // Blue Highlight Meta Strip Grid Bar
  blueMetaBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#eaf2f8", // Light Blue tint matching preview
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: "#1d70b8",
    marginVertical: 10,
    padding: 5,
    fontWeight: "bold",
    color: "#374151",
  },
  // Address block flex
  addressGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    paddingBottom: 10,
    marginBottom: 8,
  },
  addressCol: {
    width: "48%", // Dono column overlap nahi karenge ab bilkul bhi
  },
  addressTitle: {
    fontSize: 8.5,
    fontWeight: "bold",
    color: "#6b7280", // text-gray-500
    marginBottom: 4,
  },
  customerName: {
    fontWeight: "bold",
    color: "#000000",
    fontSize: 9.5,
    marginBottom: 2,
  },
  addressText: {
    color: "#4b5563",
    fontSize: 8.5,
    lineHeight: 1.4,
  },
  // Table Design Components
  tableHeader: {
    flexDirection: "row",
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: "#9ca3af", // border-gray-400
    color: "#6b7280",
    fontWeight: "bold",
    fontSize: 8.5,
    paddingVertical: 4,
    marginTop: 4,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 6,
  },
  tableFooter: {
    flexDirection: "row",
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: "#9ca3af",
    backgroundColor: "#f9fafb", // bg-gray-50
    fontWeight: "bold",
    paddingVertical: 4,
  },
  // Exact Column Weights Matrix
  colItems: { width: "45%" },
  colQty: { width: "12%", textAlign: "center" },
  colRate: { width: "13%", textAlign: "right" },
  colTax: { width: "15%", textAlign: "right" },
  colAmount: { width: "15%", textAlign: "right", fontWeight: "bold" },

  // Bottom blocks
  bottomSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  bottomLeft: {
    width: "50%",
  },
  bottomRight: {
    width: "45%",
    alignItems: "flex-end",
  },
  innerBlockTitle: {
    fontSize: 8.5,
    fontWeight: "bold",
    borderBottomWidth: 1,
    borderColor: "#111827",
    paddingBottom: 2,
    marginBottom: 4,
  },
  // Summary calculations element matching preview text
  summaryWrapper: {
    width: "100%",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    paddingBottom: 4,
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2.5,
    color: "#4b5563",
  },
  totalAmountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderColor: "#9ca3af",
    paddingTop: 4,
    marginTop: 2,
    fontWeight: "bold",
    fontSize: 10,
    color: "#111827",
  },
  // Red Digital Badge Box
  digitalBadge: {
    borderWidth: 1,
    borderColor: "#fecaca", // border-red-200
    backgroundColor: "#fef2f2", // bg-red-50/40
    padding: 6,
    borderRadius: 4,
    width: 170,
    marginTop: 6,
  },
  badgeSignatory: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#1f2937",
  },
  badgeTextRed: {
    fontSize: 7.5,
    color: "#dc2626", // text-red-600
    fontWeight: "bold",
    marginTop: 1,
  },
  badgeDateText: {
    fontSize: 7.5,
    color: "#6b7280",
  }
});

export default function QuotationPDF({ quotation }: any) {
  // Financial setups
  const totalQty = quotation.items?.reduce((acc: number, item: any) => acc + (item.quantity || 0), 0) || 0;
  const totalItemTax = quotation.items?.reduce((acc: number, item: any) => acc + (item.taxAmount || 0), 0) || 0;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        
        {/* 1. Top Ribbon Badges */}
        <View style={styles.topRibbon}>
          <Text style={styles.badgeTax}>TAX INVOICE</Text>
          <Text style={styles.badgeOriginal}>ORIGINAL FOR RECIPIENT</Text>
        </View>

        {/* 2. Seller Company Metadata Profile */}
        <View>
          <Text style={styles.companyTitle}>SHREE SHYAM ENTERPRISES</Text>
          <Text style={styles.companySubText}>Gali No. 3  Khata No. 326/322 Black-D  Shyam Kunj Maruti kunj Bhondsi Gurugram Haryana 122102</Text>
          <View style={styles.companyMetaRow}>
            <Text style={{ marginRight: 12 }}><Text style={{ fontWeight: "bold" }}>Mobile:</Text> 9650703367</Text>
            <Text style={{ marginRight: 12 }}><Text style={{ fontWeight: "bold" }}>GSTIN:</Text> 06AVQPK9953R1ZB</Text>
            <Text><Text style={{ fontWeight: "bold" }}>PAN:</Text> HCYPS0015L</Text>
          </View>
          <Text style={{ color: "#4b5563", marginTop: 1 }}><Text style={{ fontWeight: "bold" }}>Email:</Text> hstechnicals9@gmail.com</Text>
        </View>

        {/* 3. Blue Highlight Meta Strip Grid Bar */}
        <View style={styles.blueMetaBar}>
          <Text>Invoice No.: <Text style={{ fontWeight: "normal" }}>{quotation.quoteNo}</Text></Text>
          <Text>Invoice Date: <Text style={{ fontWeight: "normal" }}>{quotation.invoiceDate || "05/02/2025"}</Text></Text>
          <Text>Due Date: <Text style={{ fontWeight: "normal" }}>{quotation.dueDate || "07/03/2025"}</Text></Text>
        </View>

        {/* 4. Dynamic Billing & Shipping Address Split */}
        <View style={styles.addressGrid}>
          {/* Left Column: BILL TO */}
          <View style={styles.addressCol}>
            <Text style={styles.addressTitle}>BILL TO</Text>
            <Text style={styles.customerName}>{quotation.customer}</Text>
            <Text style={styles.addressText}>{quotation.billingAddress}</Text>
            
            <View style={{ marginTop: 4, rowGap: 1 }}>
              {quotation.contactPerson && (
                <Text style={{ color: "#374151", fontSize: 8.5 }}>Attn: {quotation.contactPerson} | Phone: {quotation.phone}</Text>
              )}
              {quotation.customerGstin && (
                <Text style={{ fontSize: 8.5 }}><Text style={{ fontWeight: "bold" }}>GSTIN:</Text> {quotation.customerGstin}</Text>
              )}
              {quotation.customerState && (
                <Text style={{ fontSize: 8.5 }}><Text style={{ fontWeight: "bold" }}>State:</Text> {quotation.customerState}</Text>
              )}
            </View>
          </View>

          {/* Right Column: SHIP TO */}
          <View style={styles.addressCol}>
            <Text style={styles.addressTitle}>SHIP TO</Text>
            <Text style={styles.customerName}>{quotation.customer}</Text>
            <Text style={styles.addressText}>
              {quotation.shippingAddress || quotation.billingAddress}
            </Text>
            
            {/* P.O. No Area */}
            {quotation.poNo && (
              <View style={{ marginTop: 5 }}>
                <Text style={{ fontWeight: "bold", color: "#374151", fontSize: 8.5 }}>
                  P.O. No.: <Text style={{ fontWeight: "normal", color: "#111827" }}>{quotation.poNo}</Text>
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* 5. Lined Dynamic Items Data Table Grid */}
        <View>
          <View style={styles.tableHeader}>
            <Text style={styles.colItems}>ITEMS</Text>
            <Text style={styles.colQty}>QTY.</Text>
            <Text style={styles.colRate}>RATE</Text>
            <Text style={styles.colTax}>TAX</Text>
            <Text style={styles.colAmount}>AMOUNT</Text>
          </View>

          {quotation.items?.map((item: any, index: number) => (
            <View key={index} style={styles.tableRow}>
              <View style={styles.colItems}>
                <Text style={{ fontWeight: "bold" }}>{item.itemName || "Service"}</Text>
                {item.description && (
                  <Text style={{ fontSize: 8, color: "#6b7280", marginTop: 1 }}>{item.description}</Text>
                )}
              </View>
              <Text style={styles.colQty}>{item.quantity} {item.unit || "NOS"}</Text>
              <Text style={styles.colRate}>{Number(item.rate).toFixed(2)}</Text>
              <View style={styles.colTax}>
                <Text>{Number(item.taxAmount || 0).toFixed(2)}</Text>
                <Text style={{ fontSize: 7.5, color: "#9ca3af" }}>({item.taxRate || 18}%)</Text>
              </View>
              <Text style={styles.colAmount}>Rs. {Number(item.amount).toFixed(2)}</Text>
            </View>
          ))}

          {/* Subtotal Footer */}
          <View style={styles.tableFooter}>
            <Text style={[styles.colItems, { paddingLeft: 2 }]}>SUBTOTAL</Text>
            <Text style={styles.colQty}>{totalQty}</Text>
            <Text style={styles.colRate}></Text>
            <Text style={styles.colTax}>Rs. {totalItemTax.toFixed(2)}</Text>
            <Text style={styles.colAmount}>Rs. {Number(quotation.subtotal).toFixed(2)}</Text>
          </View>
        </View>

        {/* 6. Lower Summary Grid Details */}
        <View style={styles.bottomSection}>
          <View style={styles.bottomLeft}>
            <View style={{ marginBottom: 10 }}>
              <Text style={styles.innerBlockTitle}>BANK DETAILS</Text>
              <Text><Text style={{ fontWeight: "bold" }}>Name:</Text> HS TECHNICALS</Text>
              <Text><Text style={{ fontWeight: "bold" }}>IFSC Code:</Text> KKBK0004278</Text>
              <Text><Text style={{ fontWeight: "bold" }}>Account No:</Text> 0948637788</Text>
              <Text><Text style={{ fontWeight: "bold" }}>Bank:</Text> Kotak Mahindra Bank</Text>
            </View>
            
            <View>
              <Text style={styles.innerBlockTitle}>TERMS AND CONDITIONS</Text>
              <Text style={{ fontSize: 7.5, color: "#6b7280" }}>1. All disputes are subject to Gurugram jurisdiction only.</Text>
              <Text style={{ fontSize: 7.5, color: "#6b7280", marginTop: 1 }}>2. Please note HS Technicals registered under MSME.</Text>
              <Text style={{ fontSize: 7.5, color: "#6b7280", marginTop: 1 }}>3. This Document is digitally signed hence no physical signature required.</Text>
            </View>
          </View>

          <View style={styles.bottomRight}>
            <View style={styles.summaryWrapper}>
              <View style={styles.summaryRow}>
                <Text>TAXABLE AMOUNT</Text>
                <Text style={{ color: "#111827", fontWeight: "medium" }}>Rs. {Number(quotation.subtotal).toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text>CGST</Text>
                <Text style={{ color: "#111827", fontWeight: "medium" }}>Rs. {Number(quotation.cgst || 0).toFixed(2)}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text>SGST</Text>
                <Text style={{ color: "#111827", fontWeight: "medium" }}>Rs. {Number(quotation.sgst || 0).toFixed(2)}</Text>
              </View>
              {quotation.roundOff !== 0 && (
                <View style={styles.summaryRow}>
                  <Text>Round Off</Text>
                  <Text style={{ color: "#111827", fontWeight: "medium" }}>
                    {quotation.roundOff < 0 ? '-' : '+'} Rs. {Math.abs(quotation.roundOff).toFixed(2)}
                  </Text>
                </View>
              )}
              <View style={styles.totalAmountRow}>
                <Text>TOTAL AMOUNT</Text>
                <Text>Rs. {quotation.totalAmount}</Text>
              </View>
              <View style={[styles.summaryRow, { marginTop: 3, fontSize: 8 }]}>
                <Text>Received Amount</Text>
                <Text>Rs. {quotation.receivedAmount || 0}</Text>
              </View>
            </View>

            {/* Total Amount in Words */}
            {quotation.totalAmountInWords && (
              <View style={{ alignItems: "flex-end", marginBottom: 8 }}>
                <Text style={{ fontSize: 7.5, fontWeight: "bold", color: "#9ca3af" }}>TOTAL AMOUNT (IN WORDS)</Text>
                <Text style={{ fontWeight: "bold", color: "#1f2937", fontSize: 8.5 }}>{quotation.totalAmountInWords}</Text>
              </View>
            )}

            {/* Red Digital Signature Box Match */}
            <View style={styles.digitalBadge}>
              <Text style={styles.badgeSignatory}>{quotation.digitallySignedBy || "Authorized Signatory"}</Text>
              <Text style={styles.badgeTextRed}>Digitally signed by {quotation.digitallySignedBy || "Seller"}</Text>
              <Text style={styles.badgeDateText}>Date: {quotation.signingDate || "2025.02.05"}</Text>
            </View>
          </View>
        </View>

      </Page>
    </Document>
  );
}