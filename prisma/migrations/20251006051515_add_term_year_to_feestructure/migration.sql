-- AlterTable
ALTER TABLE "public"."FeeStructure" ADD COLUMN     "term" TEXT,
ADD COLUMN     "year" TEXT;

-- AlterTable
ALTER TABLE "public"."Student" ADD COLUMN     "residenceType" TEXT;

-- CreateTable
CREATE TABLE "public"."Staff" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "email" TEXT,
    "role" TEXT,
    "dateOfBirth" TEXT,
    "village" TEXT,
    "nextOfKin" TEXT,
    "nextOfKinPhone" TEXT,
    "nationalId" TEXT,
    "medicalIssues" TEXT,
    "contractDurationMonths" INTEGER,
    "amountToPay" DOUBLE PRECISION DEFAULT 0,
    "hrNotes" TEXT,
    "bankAccountName" TEXT,
    "bankAccountNumber" TEXT,
    "bankName" TEXT,
    "bankBranch" TEXT,
    "mobileMoneyNumber" TEXT,
    "mobileMoneyProvider" TEXT,
    "cvFileName" TEXT,
    "cvFilePath" TEXT,
    "passportPhotoFileName" TEXT,
    "passportPhotoFilePath" TEXT,
    "attachments" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Staff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."StaffRole" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "StaffRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PhotoAsset" (
    "id" SERIAL NOT NULL,
    "ownerType" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "mimeType" TEXT NOT NULL,
    "width" INTEGER,
    "height" INTEGER,
    "checksum" TEXT,
    "isOrphaned" BOOLEAN NOT NULL DEFAULT false,
    "uploadedBy" TEXT NOT NULL,
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PhotoAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."UserPhoto" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "assetId" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserPhoto_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PhotoCleanupLog" (
    "id" SERIAL NOT NULL,
    "action" TEXT NOT NULL,
    "details" TEXT,
    "affectedIds" TEXT,
    "count" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PhotoCleanupLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "StaffRole_name_key" ON "public"."StaffRole"("name");

-- CreateIndex
CREATE UNIQUE INDEX "PhotoAsset_checksum_key" ON "public"."PhotoAsset"("checksum");

-- CreateIndex
CREATE INDEX "PhotoAsset_ownerType_ownerId_idx" ON "public"."PhotoAsset"("ownerType", "ownerId");

-- CreateIndex
CREATE INDEX "PhotoAsset_category_idx" ON "public"."PhotoAsset"("category");

-- CreateIndex
CREATE INDEX "PhotoAsset_isOrphaned_idx" ON "public"."PhotoAsset"("isOrphaned");

-- CreateIndex
CREATE UNIQUE INDEX "UserPhoto_assetId_key" ON "public"."UserPhoto"("assetId");

-- CreateIndex
CREATE INDEX "UserPhoto_userId_idx" ON "public"."UserPhoto"("userId");

-- CreateIndex
CREATE INDEX "FeeStructure_term_year_idx" ON "public"."FeeStructure"("term", "year");
