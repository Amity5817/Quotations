import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const { email, quotation, pdfBase64 } = await req.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Quotation No: ${quotation.quoteNo}`,
      html: `
        <h3>Hello,</h3>
        <p>Please find attached the quotation <b>${quotation.quoteNo}</b> for your review.</p>
        <p>Regards,<br>Shree Shyam Enterprises</p>
      `,
      attachments: [
        {
          filename: `Quotation_${quotation.quoteNo}.pdf`,
          content: Buffer.from(pdfBase64, 'base64'), // Yahan PDF attach ho rahi hai
          contentType: 'application/pdf'
        }
      ],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}