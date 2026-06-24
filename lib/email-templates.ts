// lib/email-templates.ts

export const getInvoiceEmailTemplate = (invoice: any) => `
<div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; max-width: 600px; margin: auto;">
  <h2 style="color: #2c3e50;">Tax Invoice: ${invoice.invoiceNo}</h2>
  <p>Dear Customer,</p>
  <p>Please find your official invoice attached for the recent services.</p>
  <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
    <tr style="background-color: #f8f9fa;">
      <th style="border: 1px solid #ccc; padding: 10px;">Description</th>
      <th style="border: 1px solid #ccc; padding: 10px;">Amount</th>
    </tr>
    <tr>
      <td style="border: 1px solid #ccc; padding: 10px;">Service/Item</td>
      <td style="border: 1px solid #ccc; padding: 10px;">₹${invoice.totalAmount}</td>
    </tr>
  </table>
  <h3 style="color: #2c3e50; margin-top: 20px;">Total Due: ₹${invoice.totalAmount}</h3>
  <p>Thank you for your business!</p>
</div>
`;

export const getReminderEmailTemplate = (invoice: any) => `
<div style="font-family: Arial, sans-serif; padding: 30px; background-color: #fff3cd; border-radius: 10px; border: 1px solid #ffeeba;">
  <h1 style="color: #856404;">Payment Due Soon – Invoice #${invoice.invoiceNo}</h1>
  <p>Dear <b>${invoice.customer}</b>,</p>
  <p>This is a friendly reminder that your payment for <b>Invoice #${invoice.invoiceNo}</b> is due.</p>
  <div style="margin: 20px 0; padding: 15px; background: #fff; border: 1px solid #ddd;">
    <p>Balance Due: <b>₹${invoice.balanceDue}</b></p>
  </div>
  <p>Kindly disregard if payment is already made.</p>
  <p>Best regards,<br/><b>SHREE SHYAM ENTERPRISES</b></p>
</div>
`;