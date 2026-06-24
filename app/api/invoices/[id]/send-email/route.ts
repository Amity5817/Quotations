import { prisma } from "@/lib/prisma";
import { transporter } from "@/lib/nodemailer";
import { NextResponse } from "next/server";
import { generatePdfBuffer } from "@/lib/pdf-generator";
import { getInvoiceEmailTemplate } from "@/lib/email-templates";



export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const { type } = await req.json();

        const invoice = await prisma.invoice.findUnique({ where: { id: Number(id) } });
        if (!invoice) return NextResponse.json({ error: "Not found" }, { status: 404 });

        const isReminder = type === 'REMINDER';
        const htmlContent = getInvoiceEmailTemplate(invoice);
        // TEST: Agar sirf text bhejne se mail jaye, toh attachments mein issue hai
        let attachments: any[] = [];
        if (!isReminder) {
            const pdfBuffer = await generatePdfBuffer(htmlContent); // PDF ban gaya
            attachments = [{
                filename: `Invoice_${invoice.invoiceNo}.pdf`,
                content: pdfBuffer,
                contentType: 'application/pdf',
            }];
        }

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: "customer@example.com",
            subject: isReminder ? `Reminder: ${invoice.invoiceNo}` : `Invoice: ${invoice.invoiceNo}`,
            html: htmlContent,
            attachments: attachments, // Attachment attach ho gaya
        });
        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("--- EMAIL ERROR START ---");
        console.error(error); // <--- YAHAN ASLI ERROR DIKHEGA
        console.error("--- EMAIL ERROR END ---");
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}