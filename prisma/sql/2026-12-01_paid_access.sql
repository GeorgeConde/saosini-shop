-- Phase 3: paid access (offerings, payments, entitlements). Additive only.
-- Generated with prisma migrate diff (DB -> schema), plus RLS on the new
-- tables. Applied with scripts/apply_sql.js.

BEGIN;

-- CreateEnum
CREATE TYPE "OfferingKind" AS ENUM ('COURSE', 'TOOL', 'MEMBERSHIP');

-- CreateEnum
CREATE TYPE "AccessPaymentMethod" AS ENUM ('YAPE', 'PLIN', 'TRANSFER');

-- CreateEnum
CREATE TYPE "AccessPaymentStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "Offering" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "kind" "OfferingKind" NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "description" TEXT,
    "price" DECIMAL(10,2) NOT NULL,
    "durationDays" INTEGER,
    "coverImage" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Offering_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Entitlement" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "offeringId" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "source" TEXT NOT NULL,
    "paymentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Entitlement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AccessPayment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "offeringId" TEXT NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "method" "AccessPaymentMethod" NOT NULL,
    "operationCode" TEXT NOT NULL,
    "receiptPublicId" TEXT,
    "status" "AccessPaymentStatus" NOT NULL DEFAULT 'PENDING',
    "reviewNote" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "reviewedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AccessPayment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Offering_slug_key" ON "Offering"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Entitlement_paymentId_key" ON "Entitlement"("paymentId");

-- CreateIndex
CREATE INDEX "Entitlement_userId_idx" ON "Entitlement"("userId");

-- CreateIndex
CREATE INDEX "Entitlement_offeringId_idx" ON "Entitlement"("offeringId");

-- CreateIndex
CREATE INDEX "AccessPayment_status_idx" ON "AccessPayment"("status");

-- CreateIndex
CREATE INDEX "AccessPayment_userId_idx" ON "AccessPayment"("userId");

-- AddForeignKey
ALTER TABLE "Entitlement" ADD CONSTRAINT "Entitlement_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Entitlement" ADD CONSTRAINT "Entitlement_offeringId_fkey" FOREIGN KEY ("offeringId") REFERENCES "Offering"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Entitlement" ADD CONSTRAINT "Entitlement_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "AccessPayment"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AccessPayment" ADD CONSTRAINT "AccessPayment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AccessPayment" ADD CONSTRAINT "AccessPayment_offeringId_fkey" FOREIGN KEY ("offeringId") REFERENCES "Offering"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- Not exposed through the Supabase Data API (default privileges are
-- already revoked; RLS on as a second guard).
ALTER TABLE "Offering" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "Entitlement" ENABLE ROW LEVEL SECURITY;

ALTER TABLE "AccessPayment" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON "Offering", "Entitlement", "AccessPayment" FROM anon, authenticated;

COMMIT;
