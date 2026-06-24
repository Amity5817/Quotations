import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const quotations = await prisma.quotation.findMany({
            include: {
                items: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json(quotations);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch quotations" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const quotation = await prisma.quotation.create({
            data: {
                quoteNo: body.quoteNo,
                invoiceDate: body.invoiceDate,       // Naya Map kiya
                dueDate: body.dueDate,               // Naya Map kiya
                poNo: body.poNo,                     // Naya Map kiya
                customer: body.customer,
                contactPerson: body.contactPerson,   // Naya Map kiya
                email: body.email,
                phone: body.phone,
                billingAddress: body.billingAddress,   // Naya Map kiya
                shippingAddress: body.shippingAddress, // Naya Map kiya
                customerGstin: body.customerGstin,     // Naya Map kiya
                customerPan: body.customerPan,         // Naya Map kiya
                customerState: body.customerState,     // Naya Map kiya

                // Financials (With Fallbacks)
                subtotal: Number(body.subtotal || 0),
                gst: Number(body.gst || 0),
                cgst: Number(body.cgst || 0),         // Naya Map kiya
                sgst: Number(body.sgst || 0),         // Naya Map kiya
                discount: Number(body.discount || 0),
                roundOff: Number(body.roundOff || 0), // Naya Map kiya
                totalAmount: Number(body.totalAmount || 0),
                totalAmountInWords: body.totalAmountInWords, // Naya Map kiya
                receivedAmount: Number(body.receivedAmount || 0), // Naya Map kiya

                // Signature
                digitallySignedBy: body.digitallySignedBy || "Reena Shokeen",
                signingDate: body.signingDate,       // Naya Map kiya

                items: {
                    create:
                        body.items?.map((item: any) => ({
                            itemName: item.itemName || "Service", // Main Heading (Bold text)
                            description: item.description || null, // Sub text (Optional details)
                            quantity: Number(item.quantity || 0),
                            unit: item.unit || "MTR",               // Unit scale (e.g., MTR)
                            rate: Number(item.rate || 0),
                            taxRate: Number(item.taxRate || 18),
                            taxAmount: Number(item.taxAmount || 0),
                            amount: Number(item.amount || 0),
                        })) || [],
                },
            },
            include: {
                items: true,
            },
        });

        return NextResponse.json(quotation);
    } catch (error: any) {
        if (error.code === "P2002") {
            return NextResponse.json(
                {
                    error: "Quotation Number already exists",
                },
                {
                    status: 400,
                }
            );
        }

        console.error(error);

        return NextResponse.json(
            {
                error: "Something went wrong",
            },
            {
                status: 500,
            }
        );
    }
}


// export async function PUT(
//     req: Request,
//     { params }: { params: Promise<{ id: string }> }
//   ) {
//     try {
//         const { id } = await params;
//         const body = await req.json();

//         // 1. Pehle database check karein ki quotation exist karta hai ya nahi
//         const existingQuotation = await prisma.quotation.findUnique({
//             where: { id: Number(id) },
//         });

//         if (!existingQuotation) {
//             return NextResponse.json(
//                 { error: "Quotation not found" },
//                 { status: 404 }
//             );
//         }

//         // 2. Transaction ka use karenge taaki items delete aur update ek sath safe tareeqe se hon
//         const updatedQuotation = await prisma.$transaction(async (tx) => {

//             // Pehle is quotation ke saare purane items ko delete karo
//             await tx.quotationItem.deleteMany({
//                 where: { quotationId: Number(id) },
//             });

//             // Ab quotation data ko update karo aur naye received items ko fresh create karo
//             return await tx.quotation.update({
//                 where: { id: Number(id) },
//                 data: {
//                     invoiceDate: body.invoiceDate,
//                     dueDate: body.dueDate,
//                     poNo: body.poNo,
//                     customer: body.customer,
//                     contactPerson: body.contactPerson,
//                     email: body.email,
//                     phone: body.phone,
//                     billingAddress: body.billingAddress,
//                     shippingAddress: body.shippingAddress,
//                     customerGstin: body.customerGstin,
//                     customerPan: body.customerPan,
//                     customerState: body.customerState,

//                     subtotal: Number(body.subtotal || 0),
//                     gst: Number(body.gst || 0),
//                     cgst: Number(body.cgst || 0),
//                     sgst: Number(body.sgst || 0),
//                     discount: Number(body.discount || 0),
//                     roundOff: Number(body.roundOff || 0),
//                     totalAmount: Number(body.totalAmount || 0),
//                     totalAmountInWords: body.totalAmountInWords,

//                     // Naye items array ko transaction ke andar fresh insert karo
//                     items: {
//                         create: body.items?.map((item: any) => ({
//                             itemName: item.itemName || "Service",
//                             description: item.description || null,
//                             quantity: Number(item.quantity || 0),
//                             unit: item.unit || "MTR",
//                             rate: Number(item.rate || 0),
//                             taxRate: Number(item.taxRate || 18),
//                             taxAmount: Number(item.taxAmount || 0),
//                             amount: Number(item.amount || 0),
//                         })) || [],
//                     },
//                 },
//                 include: {
//                     items: true,
//                 },
//             });
//         });

//         return NextResponse.json(updatedQuotation);
//     } catch (error: any) {
//         console.error("Backend PUT Error:", error);
//         return NextResponse.json(
//             { error: "Something went wrong inside server", details: error.message },
//             { status: 500 }
//         );
//     }
// }