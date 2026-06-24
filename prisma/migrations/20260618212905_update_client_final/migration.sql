/*
  Warnings:

  - You are about to drop the column `companyName` on the `Client` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Client" DROP COLUMN "companyName",
ADD COLUMN     "contactPerson" TEXT,
ADD COLUMN     "customerGstin" TEXT,
ADD COLUMN     "customerPan" TEXT,
ADD COLUMN     "customerState" TEXT DEFAULT 'Haryana';
