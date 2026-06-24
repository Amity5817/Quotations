import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 1. Single Client ko fetch karne ke liye (Edit Form auto-fill)
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // Params ko Promise define kiya
) {
  try {
    // Next.js App Router ke standard ke mutabik params ko await karna zaroori hai
    const resolvedParams = await params;
    const clientId = parseInt(resolvedParams.id);

    if (isNaN(clientId)) {
      return NextResponse.json({ error: "Invalid Client ID format" }, { status: 400 });
    }

    const client = await prisma.client.findUnique({
      where: { id: clientId },
    });

    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    return NextResponse.json(client);
  } catch (error: any) {
    console.error("GET_SINGLE_CLIENT_ERROR:", error);
    return NextResponse.json(
      { error: "Internal Server Error: " + error.message },
      { status: 500 }
    );
  }
}

// 2. Client data ko UPDATE karne ke liye
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const clientId = parseInt(resolvedParams.id);
    
    if (isNaN(clientId)) {
      return NextResponse.json({ error: "Invalid Client ID format" }, { status: 400 });
    }

    const body = await request.json();
    const { name, companyName, email, phone, address } = body;

    const updatedClient = await prisma.client.update({
      where: { id: clientId },
      data: { name, companyName, email, phone, address },
    });

    return NextResponse.json(updatedClient);
  } catch (error: any) {
    console.error("PUT_CLIENT_ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 3. Client ko DELETE karne ke liye
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const clientId = parseInt(resolvedParams.id);

    if (isNaN(clientId)) {
      return NextResponse.json({ error: "Invalid Client ID format" }, { status: 400 });
    }

    await prisma.client.delete({
      where: { id: clientId },
    });

    return NextResponse.json({ success: true, message: "Client deleted successfully" });
  } catch (error: any) {
    console.error("DELETE_CLIENT_ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}