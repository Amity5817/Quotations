import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const quotation = await prisma.quotation.findUnique({
      where: { id: Number(id) },
      include: { items: true },
    });

    if (!quotation) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(quotation);
  } catch (error) {
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const existingQuotation = await prisma.quotation.findUnique({
      where: { id: Number(id) },
    });

    if (!existingQuotation) {
      return NextResponse.json(
        { error: "Quotation not found" },
        { status: 404 }
      );
    }

    const updatedQuotation = await prisma.$transaction(async (tx) => {
      // Clean previous cascading line items
      await tx.quotationItem.deleteMany({
        where: { quotationId: Number(id) },
      });

      // Commit update context safely
      return await tx.quotation.update({
        where: { id: Number(id) },
        data: {
          invoiceDate: body.invoiceDate,
          dueDate: body.dueDate,
          poNo: body.poNo,
          customer: body.customer,
          contactPerson: body.contactPerson,
          email: body.email,
          phone: body.phone,
          billingAddress: body.billingAddress,
          shippingAddress: body.shippingAddress,
          customerGstin: body.customerGstin,
          customerPan: body.customerPan,
          customerState: body.customerState,
          
          subtotal: Number(body.subtotal || 0),
          gst: Number(body.gst || 0),
          cgst: Number(body.cgst || 0),
          sgst: Number(body.sgst || 0),
          discount: Number(body.discount || 0),
          roundOff: Number(body.roundOff || 0),
          totalAmount: Number(body.totalAmount || 0),
          totalAmountInWords: body.totalAmountInWords,

          items: {
            create: body.items?.map((item: any) => ({
              itemName: item.itemName || "Service",
              description: item.description || null,
              quantity: Number(item.quantity || 0),
              unit: item.unit || "MTR",
              rate: Number(item.rate || 0),
              taxRate: Number(item.taxRate || 18),
              taxAmount: Number(item.taxAmount || 0),
              amount: Number(item.amount || 0),
            })) || [],
          },
        },
        include: { items: true },
      });
    });

    return NextResponse.json(updatedQuotation);
  } catch (error: any) {
    console.error("Backend PUT Error:", error);
    return NextResponse.json(
      { error: "Something went wrong inside server", details: error.message },
      { status: 500 }
    );
  }
}


export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.quotation.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Quotation Deleted",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Delete failed" },
      { status: 500 }
    );
  }
}