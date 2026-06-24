import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import EditQuotationForm from "./EditQuotationForm"; // Form component ko import kiya

export default async function EditQuotationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // 1. Pehle database se purana quotation data fetch karo
  // Agar aapke schema me id Number hai to Number(id) rakhein, agar String/UUID hai to sirf id rakhein
  const quotation = await prisma.quotation.findUnique({
    where: { id: Number(id) }, 
    include: {
      items: true, // Items ko bhi sath me fetch karna zaroori hai
    },
  });

  // 2. Agar database me is id ka koi quotation nahi mila to 404 page dikhao
  if (!quotation) {
    notFound();
  }

  // 3. Ab fetched data ko client form component ke andar prop banakar bhej do
  return (
    <div className="p-4 max-w-5xl mx-auto bg-gray-50 text-xs md:text-sm">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h1 className="text-xl font-bold text-gray-800">
          Edit Quotation #{quotation.quoteNo}
        </h1>
      </div>
      
      {/* Yeh aapka client form hai jisme saari fields populate ho jayengi */}
      <EditQuotationForm quotation={quotation} />
    </div>
  );
}