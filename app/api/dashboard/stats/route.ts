import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Database se parallel counts aur sum nikalna
    const [clientsCount, quotationsCount, revenueData] = await Promise.all([
      prisma.client.count(),
      prisma.quotation.count(),
      prisma.quotation.aggregate({
        _sum: {
          totalAmount: true, // check karein aapke schema me yahi naam hai na
        },
      }),
    ]);

    return NextResponse.json({
      totalClients: clientsCount,
      totalQuotations: quotationsCount,
      revenue: revenueData._sum.totalAmount || 0,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard stats" },
      { status: 500 }
    );
  }
}