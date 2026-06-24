import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // 1. Pehle Quotation dhundo
  const quotation = await prisma.quotation.findUnique({
    where: { id: Number(id) },
    include: { items: true },
  });

  if (!quotation) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // 2. Invoice generate karo
  const newInvoice = await prisma.invoice.create({
    data: {
      invoiceNo: `INV-${quotation.quoteNo}`, // Custom logic
      invoiceDate: new Date(),
      dueDate: new Date(new Date().setDate(new Date().getDate() + 30)), // 30 days due
      customer: quotation.customer,
      billingAddress: quotation.billingAddress ?? "",
      totalAmount: quotation.totalAmount,
      balanceDue: quotation.totalAmount,
      items: {
        create: quotation.items.map((item: any) => ({
          itemName: item.itemName,
          quantity: item.quantity,
          rate: item.rate,
          amount: item.amount,
        })),
      },
    },
  });

  return NextResponse.json(newInvoice);
}