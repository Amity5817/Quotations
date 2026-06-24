-- AlterTable
ALTER TABLE "public"."Quotation" ADD COLUMN     "billingAddress" TEXT,
ADD COLUMN     "cgst" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "contactPerson" TEXT,
ADD COLUMN     "customerGstin" TEXT,
ADD COLUMN     "customerPan" TEXT,
ADD COLUMN     "customerState" TEXT,
ADD COLUMN     "digitallySignedBy" TEXT DEFAULT 'Reena Shokeen',
ADD COLUMN     "dueDate" TEXT,
ADD COLUMN     "invoiceDate" TEXT,
ADD COLUMN     "poNo" TEXT,
ADD COLUMN     "receivedAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "roundOff" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "sgst" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "shippingAddress" TEXT,
ADD COLUMN     "signingDate" TEXT,
ADD COLUMN     "totalAmountInWords" TEXT,
ALTER COLUMN "gst" DROP DEFAULT;

-- AlterTable
ALTER TABLE "public"."QuotationItem" ADD COLUMN     "description" TEXT,
ADD COLUMN     "taxAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "taxRate" DOUBLE PRECISION NOT NULL DEFAULT 18,
ADD COLUMN     "unit" TEXT DEFAULT 'MTR';
