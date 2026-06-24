import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 1. Saare clients ki list nikalne ke liye (Dropdown load karega)
export async function GET() {
  try {
    const clients = await prisma.client.findMany({
      orderBy: { id: "desc" }, // Naye clients pehle dikhenge
    });
    return NextResponse.json(clients);
  } catch (error) {
    console.error("PRISMA_FETCH_ERROR:", error);
    return NextResponse.json({ error: "Failed to fetch clients" }, { status: 500 });
  }
}

// 2. Naya upgraded client database me save karne ke liye
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // FIXED: Ab hum wahi exact naye fields destructure kar rahe hain jo schema aur frontend me hain
    const { 
      name, 
      contactPerson, 
      email, 
      phone, 
      address, 
      customerGstin, 
      customerPan, 
      customerState 
    } = body;

    if (!name) {
      return NextResponse.json({ error: "Client Name zaroori hai" }, { status: 400 });
    }

    // FIXED: Schema fields ke sath data ka accurate mapping object
    const newClient = await prisma.client.create({
      data: {
        name,
        contactPerson: contactPerson || "",
        email: email || "",
        phone: phone || "",
        address: address || "",
        customerGstin: customerGstin || "",
        customerPan: customerPan || "",
        customerState: customerState || "Haryana", // Default placeholder validation
      },
    });

    return NextResponse.json(newClient);
  } catch (error: any) {
    console.error("PRISMA_SAVE_ERROR:", error);
    return NextResponse.json(
      { error: "Database save failed: " + (error.message || "Unknown issue") },
      { status: 500 }
    );
  }
}